import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProductsService } from './products.service';
import { SupabaseStorageService } from './supabase-storage.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ListProductsDto } from './dto/list-products.dto';
import { PrismaService } from '../prisma/prisma.service';

@UseGuards(JwtAuthGuard)
@Controller('admin/products')
export class ProductsAdminController {
  constructor(
    private readonly products: ProductsService,
    private readonly storage: SupabaseStorageService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  list(@Query() dto: ListProductsDto) {
    return this.products.list(dto);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.products.findById(id);
  }

  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.products.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.products.update(id, dto);
  }

  @Delete(':id')
  archive(@Param('id', ParseUUIDPipe) id: string) {
    return this.products.archive(id);
  }

  // Image upload
  @Post(':id/images')
  @UseInterceptors(FileInterceptor('file'))
  async uploadImage(
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    await this.products.findById(id); // ensure exists
    const { publicUrl, storageKey } = await this.storage.uploadProductImage(
      file.buffer,
      file.mimetype,
      file.originalname,
    );
    const image = await this.prisma.product_images.create({
      data: {
        product_id: id,
        public_url: publicUrl,
        storage_key: storageKey,
        alt_text: file.originalname,
        updated_at: new Date(),
      } as any,
    });
    return { id: image.id, url: image.public_url };
  }

  @Delete(':id/images/:imageId')
  async deleteImage(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('imageId', ParseUUIDPipe) imageId: string,
  ) {
    const image = await this.prisma.product_images.findFirst({
      where: { id: imageId, product_id: id },
    });
    if (!image) return { success: false };
    await this.storage.deleteProductImage(image.storage_key);
    await this.prisma.product_images.delete({ where: { id: imageId } });
    return { success: true };
  }
}
