import { z } from 'zod';

const priceSchema = z
  .object({
    mrp: z.number(),
    currency: z.string(),
  })
  .passthrough();

const priceRangeSchema = z
  .object({
    min: z.number(),
    max: z.number(),
    currency: z.string(),
  })
  .passthrough();

const renditionSchema = z
  .object({
    path: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    bytes: z.number().optional(),
  })
  .passthrough();

const imageSchema = z
  .object({
    url: z.string(),
    role: z.string(),
    alt: z.string(),
    renditions: z.record(z.string(), renditionSchema).optional(),
    source_file: z.string().nullable().optional(),
  })
  .passthrough();

const optionSchema = z
  .object({
    name: z.string(),
    values: z.array(z.string()),
  })
  .passthrough();

const variantSchema = z
  .object({
    sku: z.string(),
    attributes: z.record(z.string(), z.unknown()),
    price: priceSchema,
    images: z.array(imageSchema),
    in_stock: z.boolean().optional(),
    generated_preview: z.boolean().optional(),
    price_unverified: z.boolean().optional(),
  })
  .passthrough();

const productSchema = z
  .object({
    id: z.string(),
    sku: z.string(),
    name: z.string(),
    slug: z.string(),
    category_id: z.string(),
    category_path: z.string(),
    series: z.string().nullable().optional(),
    product_type: z.string(),
    brand: z.string().optional(),
    currency: z.string().optional(),
    price_type: z.string().optional(),
    source: z.string().nullable().optional(),
    price: priceSchema.nullable().optional(),
    price_range: priceRangeSchema,
    options: z.array(optionSchema),
    primary_image: z.string().nullable().optional(),
    images: z.array(imageSchema),
    variants: z.array(variantSchema),
    status: z.string().optional(),
  })
  .passthrough();

const categorySchema = z
  .object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    parent_id: z.string().nullable().optional(),
    product_count: z.number().optional(),
    code_prefix: z.string().optional(),
    source: z.string().optional(),
    set_offer: z
      .object({
        name: z.string(),
        price: z.number(),
        currency: z.string(),
      })
      .passthrough()
      .optional(),
  })
  .passthrough();

const setOfferSchema = z
  .object({
    name: z.string(),
    price: z.number(),
    currency: z.string(),
    includes: z.array(z.string()).optional(),
  })
  .passthrough();

export const catalogSchema = z
  .object({
    catalog: z
      .object({
        brand: z.string(),
        currency: z.string(),
        price_type: z.string().optional(),
        generated: z.string().optional(),
        image_base_path: z.string().optional(),
        image_renditions: z.record(z.string(), z.unknown()).optional(),
        sources: z.array(z.string()).optional(),
        counts: z.record(z.string(), z.number()).optional(),
      })
      .passthrough(),
    categories: z.array(categorySchema),
    products: z.array(productSchema),
    bundles: z.array(setOfferSchema).optional(),
  })
  .passthrough();

export type Catalog = z.infer<typeof catalogSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Product = z.infer<typeof productSchema>;
export type Variant = z.infer<typeof variantSchema>;
export type ProductImage = z.infer<typeof imageSchema>;
