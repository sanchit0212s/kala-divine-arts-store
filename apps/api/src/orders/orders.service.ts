import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const ORDER_SELECT = {
  id: true,
  order_number: true,
  status: true,
  email: true,
  full_name: true,
  phone: true,
  address_line1: true,
  address_line2: true,
  city: true,
  state: true,
  postal_code: true,
  country_code: true,
  currency_code: true,
  subtotal_minor: true,
  shipping_minor: true,
  tax_minor: true,
  discount_minor: true,
  total_minor: true,
  customer_notes: true,
  internal_notes: true,
  created_at: true,
  updated_at: true,
  order_items: {
    select: {
      id: true,
      title_snapshot: true,
      sku_snapshot: true,
      quantity: true,
      unit_price_minor: true,
      line_subtotal_minor: true,
    },
  },
  shipments: {
    select: {
      id: true,
      carrier: true,
      tracking_number: true,
      tracking_url: true,
      status: true,
      shipped_at: true,
      delivered_at: true,
    },
  },
};

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async list(params: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
  }) {
    const page = params.page ?? 1;
    const limit = params.limit ?? 20;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (params.status) where.status = params.status;
    if (params.search) {
      where.OR = [
        { order_number: { contains: params.search, mode: 'insensitive' } },
        { email: { contains: params.search, mode: 'insensitive' } },
        { full_name: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.orders.count({ where }),
      this.prisma.orders.findMany({
        where,
        select: ORDER_SELECT,
        skip,
        take: limit,
        orderBy: { created_at: 'desc' },
      }),
    ]);

    return {
      items: items.map(this.mapOrder),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async findById(id: string) {
    const order = await this.prisma.orders.findUnique({
      where: { id },
      select: ORDER_SELECT,
    });
    if (!order) throw new NotFoundException('Order not found');
    return this.mapOrder(order);
  }

  async findByOrderNumber(orderNumber: string) {
    const order = await this.prisma.orders.findUnique({
      where: { order_number: orderNumber },
      select: ORDER_SELECT,
    });
    if (!order) throw new NotFoundException('Order not found');
    return this.mapOrder(order);
  }

  async updateStatus(id: string, status: string, notes?: string) {
    await this.findById(id);
    const statusTimestamps: Record<string, object> = {
      PAID: { paid_at: new Date() },
      PACKED: { packed_at: new Date() },
      SHIPPED: { shipped_at: new Date() },
      DELIVERED: { delivered_at: new Date() },
      CANCELLED: { cancelled_at: new Date() },
      REFUNDED: { refunded_at: new Date() },
    };
    const order = await this.prisma.orders.update({
      where: { id },
      data: {
        status: status as any,
        ...(statusTimestamps[status] ?? {}),
        ...(notes && { internal_notes: notes }),
      },
      select: ORDER_SELECT,
    });
    return this.mapOrder(order);
  }

  async addShipment(
    id: string,
    data: { carrier: string; trackingNumber: string; trackingUrl?: string },
  ) {
    await this.findById(id);
    const shipment = await this.prisma.shipments.upsert({
      where: { order_id: id },
      create: {
        order_id: id,
        carrier: data.carrier,
        tracking_number: data.trackingNumber,
        tracking_url: data.trackingUrl,
        status: 'SHIPPED',
        shipped_at: new Date(),
        updated_at: new Date(),
      } as any,
      update: {
        carrier: data.carrier,
        tracking_number: data.trackingNumber,
        tracking_url: data.trackingUrl,
        status: 'SHIPPED',
        shipped_at: new Date(),
        updated_at: new Date(),
      },
    });

    await this.prisma.orders.update({
      where: { id },
      data: { status: 'SHIPPED', shipped_at: new Date() },
    });

    await this.prisma.shipment_events.create({
      data: {
        shipment_id: shipment.id,
        status: 'SHIPPED',
        description: `Shipped via ${data.carrier}. Tracking: ${data.trackingNumber}`,
        event_time: new Date(),
        updated_at: new Date(),
      } as any,
    });

    return shipment;
  }

  async createFromPayment(checkoutSessionId: string, paymentAttemptId: string) {
    // Idempotency — check if order already exists
    const existing = await this.prisma.orders.findFirst({
      where: { checkout_session_id: checkoutSessionId },
    });
    if (existing) return existing;

    const session = await this.prisma.checkout_sessions.findUnique({
      where: { id: checkoutSessionId },
      include: {
        checkout_session_items: true,
        checkout_session_tax_lines: true,
      },
    });
    if (!session) throw new NotFoundException('Checkout session not found');

    // Generate sequential order number
    const count = await this.prisma.orders.count();
    const orderNumber = `KLA-${String(count + 1001).padStart(5, '0')}`;

    const order = await this.prisma.orders.create({
      data: ({
        order_number: orderNumber,
        checkout_session_id: checkoutSessionId,
        payment_attempt_id: paymentAttemptId,
        status: 'PAID',
        paid_at: new Date(),
        email: session.email,
        full_name: session.full_name,
        phone: session.phone,
        address_line1: session.address_line1,
        address_line2: session.address_line2,
        city: session.city,
        state: session.state,
        postal_code: session.postal_code,
        country_code: session.country_code,
        region: session.region,
        currency_code: session.currency_code,
        subtotal_minor: session.subtotal_minor,
        shipping_minor: session.shipping_minor,
        tax_minor: session.tax_minor,
        discount_minor: session.discount_minor,
        total_minor: session.total_minor,
        order_items: {
          create: session.checkout_session_items.map((item) => ({
            product_id: item.product_id,
            title_snapshot: item.title_snapshot,
            sku_snapshot: item.sku_snapshot,
            product_type_snapshot: 'PHYSICAL',
            quantity: item.quantity,
            unit_price_minor: item.unit_price_minor,
            line_subtotal_minor: item.line_subtotal_minor,
            updated_at: new Date(),
          })) as any,
        },
        order_tax_lines: {
          create: session.checkout_session_tax_lines.map((tl) => ({
            label: tl.label,
            rate_bps: tl.rate_bps,
            amount_minor: tl.amount_minor,
            jurisdiction: tl.jurisdiction,
            updated_at: new Date(),
          })) as any,
        },
        updated_at: new Date(),
      }) as any,
    });

    // Mark session completed
    await this.prisma.checkout_sessions.update({
      where: { id: checkoutSessionId },
      data: { status: 'COMPLETED', completed_at: new Date() },
    });

    // Commit stock reservations → deduct inventory
    const reservations = await this.prisma.stock_reservations.findMany({
      where: { checkout_session_id: checkoutSessionId, status: 'ACTIVE' },
    });

    await Promise.all(
      reservations.map(async (r) => {
        const inv = await this.prisma.inventory_items.findUnique({
          where: { product_id: r.product_id },
        });
        const stockAfter = (inv?.stock_total ?? 0) - r.quantity;
        const reservedAfter = Math.max(0, (inv?.stock_reserved ?? 0) - r.quantity);

        await this.prisma.inventory_ledger.create({
          data: {
            product_id: r.product_id,
            ledger_type: 'STOCK_DEDUCT',
            quantity_delta: -r.quantity,
            stock_total_after: stockAfter,
            stock_reserved_after: reservedAfter,
            note: `Order ${orderNumber}`,
            updated_at: new Date(),
          } as any,
        });

        await this.prisma.inventory_items.update({
          where: { product_id: r.product_id },
          data: {
            stock_total: { decrement: r.quantity },
            stock_reserved: { decrement: r.quantity },
          },
        });

        await this.prisma.stock_reservations.update({
          where: { id: r.id },
          data: { status: 'CONVERTED', converted_at: new Date() },
        });
      }),
    );

    return order;
  }

  private mapOrder(o: any) {
    return {
      id: o.id,
      orderNumber: o.order_number,
      status: o.status,
      email: o.email,
      fullName: o.full_name,
      phone: o.phone,
      address: {
        line1: o.address_line1,
        line2: o.address_line2,
        city: o.city,
        state: o.state,
        postalCode: o.postal_code,
        country: o.country_code,
      },
      currency: o.currency_code,
      subtotalINR: Math.round(o.subtotal_minor / 100),
      shippingINR: Math.round(o.shipping_minor / 100),
      taxINR: Math.round(o.tax_minor / 100),
      discountINR: Math.round(o.discount_minor / 100),
      totalINR: Math.round(o.total_minor / 100),
      customerNotes: o.customer_notes,
      internalNotes: o.internal_notes,
      items: o.order_items?.map((i: any) => ({
        id: i.id,
        title: i.title_snapshot,
        sku: i.sku_snapshot,
        quantity: i.quantity,
        unitPriceINR: Math.round(i.unit_price_minor / 100),
        subtotalINR: Math.round(i.line_subtotal_minor / 100),
      })) ?? [],
      shipment: o.shipments ?? null,
      createdAt: o.created_at,
      updatedAt: o.updated_at,
    };
  }
}
