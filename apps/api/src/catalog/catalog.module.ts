import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsAdminController } from './products-admin.controller';
import { ProductsPublicController } from './products-public.controller';
import { CollectionsService } from './collections.service';
import { CollectionsAdminController } from './collections-admin.controller';
import { SupabaseStorageService } from './supabase-storage.service';

@Module({
  providers: [ProductsService, CollectionsService, SupabaseStorageService],
  controllers: [
    ProductsAdminController,
    ProductsPublicController,
    CollectionsAdminController,
  ],
  exports: [ProductsService],
})
export class CatalogModule {}
