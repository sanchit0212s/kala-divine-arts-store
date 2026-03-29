import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { IsInt, IsOptional, IsString, IsUUID, Min } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CollectionsService } from './collections.service';

class CreateCollectionDto {
  @IsString() title: string;
  @IsString() handle: string;
  @IsOptional() @IsString() description?: string;
}

class AddProductDto {
  @IsUUID() productId: string;
  @IsOptional() @IsInt() @Min(0) sortOrder?: number;
}

@UseGuards(JwtAuthGuard)
@Controller('admin/collections')
export class CollectionsAdminController {
  constructor(private readonly collections: CollectionsService) {}

  @Get()
  list() {
    return this.collections.list();
  }

  @Get(':handle')
  findOne(@Param('handle') handle: string) {
    return this.collections.findByHandle(handle);
  }

  @Post()
  create(@Body() dto: CreateCollectionDto) {
    return this.collections.create(dto);
  }

  @Post(':id/products')
  addProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AddProductDto,
  ) {
    return this.collections.addProduct(id, dto.productId, dto.sortOrder);
  }

  @Delete(':id/products/:productId')
  removeProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('productId', ParseUUIDPipe) productId: string,
  ) {
    return this.collections.removeProduct(id, productId);
  }
}
