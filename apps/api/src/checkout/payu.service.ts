import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

export interface PayuPayload {
  key: string;
  txnid: string;
  amount: string;
  productinfo: string;
  firstname: string;
  email: string;
  phone: string;
  surl: string;
  furl: string;
  hash: string;
  udf1?: string;
  udf2?: string;
}

@Injectable()
export class PayuService {
  private readonly key: string;
  private readonly salt: string;
  private readonly baseUrl: string;

  constructor(private readonly config: ConfigService) {
    this.key = config.getOrThrow('PAYU_MERCHANT_KEY');
    this.salt = config.getOrThrow('PAYU_MERCHANT_SALT');
    this.baseUrl = config.get('PAYU_BASE_URL', 'https://test.payu.in');
  }

  buildPayload(params: {
    txnid: string;
    amountRupees: number;
    productinfo: string;
    firstname: string;
    email: string;
    phone: string;
    successUrl: string;
    failureUrl: string;
    checkoutSessionId: string;
  }): { actionUrl: string; payload: PayuPayload } {
    const amount = params.amountRupees.toFixed(2);
    const hash = this.generateHash(
      params.txnid,
      amount,
      params.productinfo,
      params.firstname,
      params.email,
    );

    const payload: PayuPayload = {
      key: this.key,
      txnid: params.txnid,
      amount,
      productinfo: params.productinfo,
      firstname: params.firstname,
      email: params.email,
      phone: params.phone,
      surl: params.successUrl,
      furl: params.failureUrl,
      hash,
      udf1: params.checkoutSessionId,
    };

    return { actionUrl: `${this.baseUrl}/_payment`, payload };
  }

  verifyWebhookSignature(body: Record<string, string>): boolean {
    const {
      status,
      firstname,
      amount,
      txnid,
      mihpayid,
      email,
      productinfo,
      udf1 = '',
      udf2 = '',
      udf3 = '',
      udf4 = '',
      udf5 = '',
      hash: receivedHash,
    } = body;

    // PayU reverse hash: salt|status||||||udf5|udf4|udf3|udf2|udf1|email|firstname|productinfo|amount|txnid|key
    const hashString = [
      this.salt,
      status,
      udf5, udf4, udf3, udf2, udf1,
      email,
      firstname,
      productinfo,
      amount,
      txnid,
      this.key,
    ].join('|');

    const expectedHash = crypto
      .createHash('sha512')
      .update(hashString)
      .digest('hex');

    return expectedHash === receivedHash;
  }

  private generateHash(
    txnid: string,
    amount: string,
    productinfo: string,
    firstname: string,
    email: string,
  ): string {
    // PayU hash: key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5||||||salt
    const hashString = [
      this.key, txnid, amount, productinfo, firstname, email,
      '', '', '', '', '', '', '', '', '', '',
      this.salt,
    ].join('|');

    return crypto.createHash('sha512').update(hashString).digest('hex');
  }
}
