import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CollectionsService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const collections = await this.prisma.collections.findMany({
      orderBy: { created_at: 'desc' },
      select: {
        id: true,
        title: true,
        handle: true,
        description: true,
        status: true,
        created_at: true,
        _count: { select: { collection_products: true } },
      },
    });
    return collections.map((c) => ({
      id: c.id,
      title: c.title,
      handle: c.handle,
      description: c.description,
      status: c.status,
      productCount: c._count.collection_products,
      createdAt: c.created_at,
    }));
  }

  async findByHandle(handle: string) {
    const collection = await this.prisma.collections.findUnique({
      where: { handle },
      include: {
        collection_products: {
          orderBy: { sort_order: 'asc' },
          include: {
            products: {
              select: {
                id: true, title: true, handle: true, sku: true, status: true,
                price_inr_minor: true,
                product_images: {
                  select: { public_url: true, alt_text: true, is_primary: true },
                  orderBy: { sort_order: 'asc' },
                  take: 1,
                },
                inventory_items: {
                  select: { stock_total: true, stock_reserved: true },
                },
              },
            },
          },
        },
      },
    });
    if (!collection) throw new NotFoundException(`Collection "${handle}" not found`);
    return collection;
  }

  async create(data: { title: string; handle: string; description?: string }) {
    const existing = await this.prisma.collections.findUnique({
      where: { handle: data.handle },
    });
    if (existing) throw new ConflictException(`Handle "${data.handle}" already exists`);

    return this.prisma.collections.create({ data: { ...data, updated_at: new Date() } as any });
  }

  async addProduct(collectionId: string, productId: string, sortOrder = 0) {
    return this.prisma.collection_products.upsert({
      where: { collection_id_product_id: { collection_id: collectionId, product_id: productId } },
      create: {
        collection_id: collectionId,
        product_id: productId,
        sort_order: sortOrder,
        updated_at: new Date(),
      } as any,
      update: { sort_order: sortOrder, updated_at: new Date() },
    });
  }

  async removeProduct(collectionId: string, productId: string) {
    await this.prisma.collection_products.deleteMany({
      where: { collection_id: collectionId, product_id: productId },
    });
    return { success: true };
  }
}
