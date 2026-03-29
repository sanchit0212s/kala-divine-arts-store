import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  handle?: string;

  @IsOptional()
  @IsString()
  sku?: string;

  @IsOptional()
  @IsString()
  descriptionShort?: string;

  @IsOptional()
  @IsString()
  descriptionLong?: string;

  @IsOptional()
  @IsString()
  deityName?: string;

  @IsOptional()
  @IsEnum(['PHYSICAL', 'SERVICE'])
  productType?: string;

  @IsOptional()
  @IsEnum(['DRAFT', 'PUBLISHED'])
  status?: string;

  @IsOptional()
  @IsString()
  chakra?: string;

  @IsOptional()
  @IsString()
  element?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  priceInrMinor?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  priceUsdMinor?: number;

  @IsOptional()
  @IsString()
  hsn_code?: string;

  @IsOptional()
  @IsInt()
  gstRateBps?: number;

  @IsOptional()
  @IsString()
  seoTitle?: string;

  @IsOptional()
  @IsString()
  seoDescription?: string;
}
