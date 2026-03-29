import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseStorageService {
  private readonly supabase: SupabaseClient;
  private readonly productsBucket: string;

  constructor(private readonly config: ConfigService) {
    this.supabase = createClient(
      config.getOrThrow('SUPABASE_URL'),
      config.getOrThrow('SUPABASE_SERVICE_ROLE_KEY'),
    );
    this.productsBucket = config.get('SUPABASE_STORAGE_BUCKET_PRODUCTS', 'product-images');
  }

  async uploadProductImage(
    buffer: Buffer,
    mimeType: string,
    fileName: string,
  ): Promise<{ publicUrl: string; storageKey: string }> {
    const storageKey = `products/${Date.now()}-${fileName}`;
    const { error } = await this.supabase.storage
      .from(this.productsBucket)
      .upload(storageKey, buffer, { contentType: mimeType, upsert: false });

    if (error) throw new Error(`Storage upload failed: ${error.message}`);

    const { data } = this.supabase.storage
      .from(this.productsBucket)
      .getPublicUrl(storageKey);

    return { publicUrl: data.publicUrl, storageKey };
  }

  async deleteProductImage(storageKey: string): Promise<void> {
    await this.supabase.storage.from(this.productsBucket).remove([storageKey]);
  }
}
