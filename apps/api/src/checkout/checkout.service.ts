import {
  Injectable,
  BadRequestException,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../prisma/prisma.service';
import { PayuService } from './payu.service';
import { OrdersService } from '../orders/orders.service';
import { CreateCheckoutDto } from './dto/create-checkout.dto';

const GST_RATE_BPS = 1800; // 18% GST
const FREE_SHIPPING_THRESHOLD_INR = 1500;
const SHIPPING_INR = 150;
const SESSION_TTL_MINUTES = 30;

@Injectable()
export class CheckoutService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly payu: PayuService,
    private readonly orders: OrdersService,
    private readonly config: ConfigService,
  ) {}

  async createSession(dto: CreateCheckoutDto) {
    // 1. Resolve products
    const productIds = dto.lineItems.map((l) => l.productId);
    const products = await this.prisma.products.findMany({
      where: { id: { in: productIds } },
      include: { inventory_items: true },
    });

    if (products.length !== productIds.length) {
      throw new BadRequestException('One or more products not found');
    }

    for (const p of products) {
      if (p.status !== 'PUBLISHED') {
        throw new UnprocessableEntityException(
          `Product "${p.title}" is not available`,
        );
      }
    }

    // 2. Check stock
    for (const p of products) {
      const lineItem = dto.lineItems.find((l) => l.productId === p.id)!;
      const inv = p.inventory_items;
      const available = inv ? inv.stock_total - inv.stock_reserved : 0;
      if (p.is_stock_managed && available < lineItem.quantity) {
        throw new UnprocessableEntityException(
          `Insufficient stock for "${p.title}"`,
        );
      }
    }

    // 3. Resolve coupon
    let couponDiscount = 0;
    let couponId: string | undefined;
    if (dto.couponCode) {
      const coupon = await this.prisma.coupons.findFirst({
        where: {
          code: dto.couponCode.toUpperCase(),
          is_active: true,
          OR: [
            { ends_at: null },
            { ends_at: { gt: new Date() } },
          ],
        },
      });
      if (!coupon) throw new BadRequestException('Invalid or expired coupon code');
      couponId = coupon.id;
      // Apply discount later after subtotal is known
    }

    // 4. Calculate totals (all in minor units = paise)
    const subtotalMinor = dto.lineItems.reduce((sum, li) => {
      const p = products.find((p) => p.id === li.productId)!;
      return sum + p.price_inr_minor * li.quantity;
    }, 0);

    const subtotalRupees = subtotalMinor / 100;
    const shippingMinor =
      subtotalRupees >= FREE_SHIPPING_THRESHOLD_INR ? 0 : SHIPPING_INR * 100;

    // Apply coupon
    if (couponId) {
      const coupon = await this.prisma.coupons.findUnique({ where: { id: couponId } });
      if (coupon?.discount_type === 'PERCENT' && coupon.percent_off_bps) {
        couponDiscount = Math.round((subtotalMinor * coupon.percent_off_bps) / 10000);
      } else if (coupon?.discount_type === 'FIXED' && coupon.fixed_inr_minor) {
        couponDiscount = coupon.fixed_inr_minor;
      }
      couponDiscount = Math.min(couponDiscount, subtotalMinor);
    }

    const taxableMinor = subtotalMinor - couponDiscount;
    const taxMinor = Math.round((taxableMinor * GST_RATE_BPS) / 10000);
    const totalMinor = taxableMinor + shippingMinor + taxMinor;

    // 5. Create session
    const expiresAt = new Date(Date.now() + SESSION_TTL_MINUTES * 60 * 1000);
    const publicToken = uuidv4();

    const session = await this.prisma.checkout_sessions.create({
      data: {
        public_token: publicToken,
        email: dto.email,
        full_name: dto.fullName,
        phone: dto.phone,
        address_line1: dto.addressLine1,
        address_line2: dto.addressLine2,
        city: dto.city,
        state: dto.state,
        postal_code: dto.postalCode,
        country_code: dto.countryCode ?? 'IN',
        region: 'IN',
        currency_code: 'INR',
        coupon_id: couponId ?? null,
        subtotal_minor: subtotalMinor,
        shipping_minor: shippingMinor,
        tax_minor: taxMinor,
        discount_minor: couponDiscount,
        total_minor: totalMinor,
        expires_at: expiresAt,
        updated_at: new Date(),
        checkout_session_items: {
          create: dto.lineItems.map((li) => {
            const p = products.find((p) => p.id === li.productId)!;
            return {
              product_id: p.id,
              quantity: li.quantity,
              unit_price_minor: p.price_inr_minor,
              line_subtotal_minor: p.price_inr_minor * li.quantity,
              sku_snapshot: p.sku,
              title_snapshot: p.title,
              is_addon: false,
              updated_at: new Date(),
            };
          }) as any,
        },
        checkout_session_tax_lines: {
          create: [
            {
              label: 'GST 18%',
              rate_bps: GST_RATE_BPS,
              amount_minor: taxMinor,
              jurisdiction: 'IN',
              updated_at: new Date(),
            },
          ] as any,
        },
      },
    });

    // 6. Create stock reservations + bump inventory_items.stock_reserved
    await Promise.all(
      dto.lineItems.map(async (li) => {
        const p = products.find((p) => p.id === li.productId)!;
        await this.prisma.stock_reservations.create({
          data: {
            checkout_session_id: session.id,
            product_id: p.id,
            quantity: li.quantity,
            expires_at: expiresAt,
            status: 'ACTIVE',
            updated_at: new Date(),
          } as any,
        });
        if (p.is_stock_managed) {
          await this.prisma.inventory_items.update({
            where: { product_id: p.id },
            data: { stock_reserved: { increment: li.quantity } },
          });
        }
      }),
    );

    // 7. Build PayU payload
    const txnid = `KALA-${Date.now()}-${session.id.slice(0, 8).toUpperCase()}`;
    const storefrontUrl = this.config.get('STOREFRONT_URL', 'http://localhost:3000');
    const apiUrl = `http://localhost:${this.config.get('API_PORT', 4000)}`;

    const { actionUrl, payload } = this.payu.buildPayload({
      txnid,
      amountRupees: totalMinor / 100,
      productinfo: `Kala Store Order — ${dto.lineItems.length} item(s)`,
      firstname: dto.fullName.split(' ')[0],
      email: dto.email,
      phone: dto.phone ?? '',
      successUrl: `${storefrontUrl}/checkout/success?token=${publicToken}`,
      failureUrl: `${storefrontUrl}/checkout/failure?token=${publicToken}`,
      checkoutSessionId: session.id,
    });

    // 8. Record payment attempt
    await this.prisma.payment_attempts.create({
      data: {
        checkout_session_id: session.id,
        gateway: 'PAYU',
        status: 'PENDING',
        currency_code: 'INR',
        amount_minor: totalMinor,
        idempotency_key: txnid,
        merchant_txn_id: txnid,
        request_payload_json: payload as any,
        updated_at: new Date(),
      } as any,
    });

    return {
      sessionId: session.id,
      publicToken,
      subtotalINR: subtotalMinor / 100,
      discountINR: couponDiscount / 100,
      shippingINR: shippingMinor / 100,
      taxINR: taxMinor / 100,
      totalINR: totalMinor / 100,
      payuActionUrl: actionUrl,
      payuPayload: payload,
    };
  }

  async handleWebhook(body: Record<string, string>) {
    const valid = this.payu.verifyWebhookSignature(body);
    if (!valid) throw new BadRequestException('Invalid signature');

    const { txnid, status, mihpayid } = body;

    const attempt = await this.prisma.payment_attempts.findFirst({
      where: { merchant_txn_id: txnid },
      include: { checkout_sessions: true },
    });

    if (!attempt) return { received: true };

    if (status === 'success' && attempt.status !== 'CAPTURED') {
      await this.prisma.payment_attempts.update({
        where: { id: attempt.id },
        data: {
          status: 'CAPTURED',
          gateway_payment_id: mihpayid,
          signature_verified: true,
          response_payload_json: body as any,
          completed_at: new Date(),
        },
      });

      // Create the order
      await this.orders.createFromPayment(attempt.checkout_session_id, attempt.id);
    } else if (status === 'failure') {
      await this.prisma.payment_attempts.update({
        where: { id: attempt.id },
        data: {
          status: 'FAILED',
          gateway_payment_id: mihpayid,
          response_payload_json: body as any,
          completed_at: new Date(),
        },
      });

      // Release reservations
      await this.prisma.stock_reservations.updateMany({
        where: { checkout_session_id: attempt.checkout_session_id, status: 'ACTIVE' },
        data: { status: 'RELEASED' },
      });
    }

    return { received: true };
  }
}
