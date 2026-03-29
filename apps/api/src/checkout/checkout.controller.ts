import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  RawBodyRequest,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { CheckoutService } from './checkout.service';
import { CreateCheckoutDto } from './dto/create-checkout.dto';

@Controller('checkout')
export class CheckoutController {
  constructor(private readonly checkout: CheckoutService) {}

  @Post()
  createSession(@Body() dto: CreateCheckoutDto) {
    return this.checkout.createSession(dto);
  }

  // PayU posts to this endpoint as application/x-www-form-urlencoded
  @Post('webhook/payu')
  handleWebhook(@Body() body: Record<string, string>) {
    return this.checkout.handleWebhook(body);
  }
}
