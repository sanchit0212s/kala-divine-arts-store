import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersAdminController } from './orders-admin.controller';

@Module({
  providers: [OrdersService],
  controllers: [OrdersAdminController],
  exports: [OrdersService],
})
export class OrdersModule {}
