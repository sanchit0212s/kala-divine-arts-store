import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OrdersService } from './orders.service';

class ListOrdersQuery {
  @IsOptional() page?: number;
  @IsOptional() limit?: number;
  @IsOptional() status?: string;
  @IsOptional() search?: string;
}

class UpdateStatusDto {
  @IsEnum(['CREATED', 'PAID', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'])
  status: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

class AddShipmentDto {
  @IsString() carrier: string;
  @IsString() trackingNumber: string;
  @IsOptional() @IsString() trackingUrl?: string;
}

@UseGuards(JwtAuthGuard)
@Controller('admin/orders')
export class OrdersAdminController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  list(@Query() query: ListOrdersQuery) {
    return this.orders.list(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.orders.findById(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.orders.updateStatus(id, dto.status, dto.notes);
  }

  @Post(':id/shipment')
  addShipment(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AddShipmentDto,
  ) {
    return this.orders.addShipment(id, dto);
  }
}
