export interface OrderListItem {
  id: string;
  displayId: number;
  status: "PENDING" | "CONFIRMED" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "REFUNDED";
  customerName: string;
  customerEmail: string;
  totalINR: number;
  createdAt: string;
}

export interface CreateCheckoutDto {
  lineItems: { variantId: string; quantity: number }[];
  couponCode?: string;
}

export interface CheckoutSessionDto {
  id: string;
  subtotalINR: number;
  discountINR: number;
  shippingINR: number;
  taxINR: number;
  totalINR: number;
  payuPayload: Record<string, string>;
}
