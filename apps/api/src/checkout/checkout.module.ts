import { Module } from '@nestjs/common';
import { CheckoutService } from './checkout.service';
import { CheckoutController } from './checkout.controller';
import { PayuService } from './payu.service';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [OrdersModule],
  providers: [CheckoutService, PayuService],
  controllers: [CheckoutController],
})
export class CheckoutModule {}
