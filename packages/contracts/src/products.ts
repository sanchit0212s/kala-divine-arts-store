export interface ProductListItem {
  id: string;
  title: string;
  handle: string;
  status: "ACTIVE" | "DRAFT" | "ARCHIVED";
  priceINR: number;
  totalStock: number;
  createdAt: string;
}

export interface ProductVariantDto {
  id: string;
  title: string;
  priceINR: number;
  comparePriceINR: number | null;
  sku: string | null;
  weightGrams: number | null;
}
