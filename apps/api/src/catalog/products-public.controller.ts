import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ListProductsDto } from './dto/list-products.dto';

@Controller('products')
export class ProductsPublicController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  list(@Query() dto: ListProductsDto) {
    // Public endpoint — only ACTIVE products
    return this.products.list({ ...dto, status: 'ACTIVE' });
  }

  @Get(':handle')
  findOne(@Param('handle') handle: string) {
    return this.products.findByHandle(handle);
  }
}
