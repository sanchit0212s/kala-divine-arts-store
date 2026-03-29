import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ListProductsDto } from './dto/list-products.dto';

const PRODUCT_SELECT = {
  id: true,
  title: true,
  handle: true,
  sku: true,
  description_short: true,
  description_long: true,
  deity_name: true,
  product_type: true,
  status: true,
  chakra: true,
  element: true,
  price_inr_minor: true,
  price_usd_minor: true,
  weight: true,
  weight_unit: true,
  search_keywords: true,
  hsn_code: true,
  gst_rate_bps: true,
  is_stock_managed: true,
  seo_title: true,
  seo_description: true,
  created_at: true,
  updated_at: true,
  product_images: {
    select: {
      id: true,
      public_url: true,
      alt_text: true,
      sort_order: true,
      is_primary: true,
    },
    orderBy: { sort_order: 'asc' as const },
  },
  inventory_items: {
    select: {
      id: true,
      stock_total: true,
      stock_reserved: true,
    },
  },
};

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(dto: ListProductsDto) {
    const page = dto.page ?? 1;
    const limit = dto.limit ?? 24;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (dto.status) where.status = dto.status;
    else where.status = 'PUBLISHED';

    if (dto.search) {
      where.OR = [
        { title: { contains: dto.search, mode: 'insensitive' } },
        { handle: { contains: dto.search, mode: 'insensitive' } },
        { sku: { contains: dto.search, mode: 'insensitive' } },
      ];
    }
    if (dto.keyword) {
      where.search_keywords = { has: dto.keyword };
    }
    if (dto.collectionHandle) {
      where.collection_products = {
        some: { collections: { handle: dto.collectionHandle } },
      };
    }

    const [total, items] = await Promise.all([
      this.prisma.products.count({ where }),
      this.prisma.products.findMany({
        where,
        select: PRODUCT_SELECT,
        skip,
        take: limit,
        orderBy: { created_at: 'desc' },
      }),
    ]);

    return {
      items: items.map(this.mapProduct),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async findByHandle(handle: string) {
    const product = await this.prisma.products.findUnique({
      where: { handle },
      select: PRODUCT_SELECT,
    });
    if (!product) throw new NotFoundException(`Product "${handle}" not found`);
    return this.mapProduct(product);
  }

  async findById(id: string) {
    const product = await this.prisma.products.findUnique({
      where: { id },
      select: PRODUCT_SELECT,
    });
    if (!product) throw new NotFoundException('Product not found');
    return this.mapProduct(product);
  }

  async create(dto: CreateProductDto) {
    const existingHandle = await this.prisma.products.findUnique({
      where: { handle: dto.handle },
    });
    if (existingHandle) throw new ConflictException(`Handle "${dto.handle}" already exists`);

    const existingSku = await this.prisma.products.findUnique({
      where: { sku: dto.sku },
    });
    if (existingSku) throw new ConflictException(`SKU "${dto.sku}" already exists`);

    const initialStock = dto.initialStock ?? 0;

    const product = await this.prisma.products.create({
      data: ({
        title: dto.title,
        handle: dto.handle,
        sku: dto.sku,
        description_short: dto.descriptionShort ?? '',
        description_long: dto.descriptionLong,
        deity_name: dto.deityName,
        product_type: (dto.productType as any) ?? 'PHYSICAL',
        status: (dto.status as any) ?? 'DRAFT',
        chakra: dto.chakra as any,
        element: dto.element as any,
        price_inr_minor: dto.priceInrMinor ?? 0,
        price_usd_minor: dto.priceUsdMinor ?? 0,
        hsn_code: dto.hsn_code,
        gst_rate_bps: dto.gstRateBps,
        seo_title: dto.seoTitle,
        seo_description: dto.seoDescription,
        inventory_items: {
          create: {
            stock_total: initialStock,
            stock_reserved: 0,
            updated_at: new Date(),
          } as any,
        },
        ...(initialStock > 0
          ? {
              inventory_ledger: {
                create: {
                  ledger_type: 'STOCK_ADD',
                  quantity_delta: initialStock,
                  stock_total_after: initialStock,
                  stock_reserved_after: 0,
                  note: 'Initial stock',
                  updated_at: new Date(),
                } as any,
              },
            }
          : {}),
        updated_at: new Date(),
      }) as any,
      select: PRODUCT_SELECT,
    });

    return this.mapProduct(product);
  }

  async update(id: string, dto: UpdateProductDto) {
    await this.findById(id);

    if (dto.handle) {
      const conflict = await this.prisma.products.findFirst({
        where: { handle: dto.handle, id: { not: id } },
      });
      if (conflict) throw new ConflictException(`Handle "${dto.handle}" already exists`);
    }

    if (dto.sku) {
      const conflict = await this.prisma.products.findFirst({
        where: { sku: dto.sku, id: { not: id } },
      });
      if (conflict) throw new ConflictException(`SKU "${dto.sku}" already exists`);
    }

    const product = await this.prisma.products.update({
      where: { id },
      data: {
        ...(dto.title && { title: dto.title }),
        ...(dto.handle && { handle: dto.handle }),
        ...(dto.sku && { sku: dto.sku }),
        ...(dto.descriptionShort !== undefined && { description_short: dto.descriptionShort }),
        ...(dto.descriptionLong !== undefined && { description_long: dto.descriptionLong }),
        ...(dto.deityName !== undefined && { deity_name: dto.deityName }),
        ...(dto.productType && { product_type: dto.productType as any }),
        ...(dto.status && { status: dto.status as any }),
        ...(dto.chakra !== undefined && { chakra: dto.chakra as any }),
        ...(dto.element !== undefined && { element: dto.element as any }),
        ...(dto.priceInrMinor !== undefined && { price_inr_minor: dto.priceInrMinor }),
        ...(dto.priceUsdMinor !== undefined && { price_usd_minor: dto.priceUsdMinor }),
        ...(dto.hsn_code !== undefined && { hsn_code: dto.hsn_code }),
        ...(dto.gstRateBps !== undefined && { gst_rate_bps: dto.gstRateBps }),
        ...(dto.seoTitle !== undefined && { seo_title: dto.seoTitle }),
        ...(dto.seoDescription !== undefined && { seo_description: dto.seoDescription }),
      },
      select: PRODUCT_SELECT,
    });

    return this.mapProduct(product);
  }

  async archive(id: string) {
    await this.findById(id);
    await this.prisma.products.update({
      where: { id },
      data: { status: 'DRAFT' },
    });
    return { success: true };
  }

  private mapProduct(p: any) {
    const inv = p.inventory_items;
    return {
      id: p.id,
      title: p.title,
      handle: p.handle,
      sku: p.sku,
      descriptionShort: p.description_short,
      descriptionLong: p.description_long,
      deityName: p.deity_name,
      productType: p.product_type,
      status: p.status,
      chakra: p.chakra,
      element: p.element,
      priceINR: Math.round((p.price_inr_minor ?? 0) / 100),
      priceUSD: p.price_usd_minor ? Math.round(p.price_usd_minor / 100) : null,
      weight: p.weight ? Number(p.weight) : null,
      weightUnit: p.weight_unit,
      searchKeywords: p.search_keywords ?? [],
      hsnCode: p.hsn_code,
      gstRateBps: p.gst_rate_bps,
      isStockManaged: p.is_stock_managed,
      seoTitle: p.seo_title,
      seoDescription: p.seo_description,
      images: p.product_images?.map((img: any) => ({
        id: img.id,
        url: img.public_url,
        altText: img.alt_text,
        sortOrder: img.sort_order,
        isPrimary: img.is_primary,
      })) ?? [],
      stock: inv
        ? { total: inv.stock_total, reserved: inv.stock_reserved, available: inv.stock_total - inv.stock_reserved }
        : null,
      createdAt: p.created_at,
      updatedAt: p.updated_at,
    };
  }
}
