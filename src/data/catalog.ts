import rawCatalog from '../../ecommerce_catalog/products.json';
import {
  catalogSchema,
  type Catalog,
  type Category,
  type Product,
  type ProductImage,
  type Variant,
} from './schema';

export type { Category, Product, ProductImage, Variant } from './schema';

export const catalog: Catalog = catalogSchema.parse(rawCatalog);

export type Rendition = 'large' | 'medium' | 'thumb';

export function getCategory(id: string): Category | undefined {
  return catalog.categories.find((category) => category.id === id);
}

export function rootCategories(): Category[] {
  return catalog.categories.filter((category) => !category.parent_id);
}

export function childCategories(parentId: string): Category[] {
  return catalog.categories.filter((category) => category.parent_id === parentId);
}

export function descendantCategoryIds(id: string): string[] {
  const ids = [id];
  for (const child of childCategories(id)) {
    ids.push(...descendantCategoryIds(child.id));
  }
  return ids;
}

export function productsInBranch(categoryId: string): Product[] {
  const ids = new Set(descendantCategoryIds(categoryId));
  return catalog.products.filter((product) => ids.has(product.category_id));
}

export function productsInCategory(categoryId: string): Product[] {
  return catalog.products.filter((product) => product.category_id === categoryId);
}

export function getProductBySlug(slug: string): Product | undefined {
  return catalog.products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return catalog.products.find((product) => product.id === id || product.sku === id);
}

export function productPrice(product: Product): number | null {
  if (product.price?.mrp != null) return product.price.mrp;
  const prices = product.variants.map((variant) => variant.price?.mrp).filter((value): value is number => typeof value === 'number');
  if (!prices.length) return null;
  return Math.min(...prices);
}

export function priceRange(product: Product): { min: number; max: number } | null {
  const range = product.price_range;
  if (range && typeof range.min === 'number' && typeof range.max === 'number') {
    return { min: range.min, max: range.max };
  }
  const price = productPrice(product);
  return price == null ? null : { min: price, max: price };
}

export function formatPrice(amount: number | null, currency = catalog.catalog.currency): string {
  if (amount == null) return '';
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString('en-IN')}`;
  }
}

export function imageUrl(path: string | null | undefined): string {
  if (!path) return `${import.meta.env.BASE_URL}logo-mark.png`;
  const clean = path.replace(/^\/+/, '').replace(/^images\//, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export function renditionUrl(image: ProductImage, rendition: Rendition): string {
  return imageUrl(image.renditions?.[rendition]?.path ?? image.url);
}

export function primaryImage(product: Product, rendition: Rendition = 'medium'): string {
  if (product.primary_image) {
    const source = product.primary_image.replace(/_(large|medium|thumb)(\.webp)$/, `_${rendition}$2`);
    return imageUrl(source);
  }
  const first = product.images?.[0];
  return first ? renditionUrl(first, rendition) : `${import.meta.env.BASE_URL}logo-mark.png`;
}

export function variantLabel(variant: Variant): string {
  return Object.values(variant.attributes ?? {})
    .filter((value): value is string => typeof value === 'string')
    .join(' / ');
}

export const setsByCategory = catalog.categories.filter((category) => category.set_offer);

export function seriesCategories() {
  return catalog.categories.filter((category) => category.set_offer);
}

export function finishValues(): string[] {
  const values = new Set<string>();
  for (const product of catalog.products) {
    for (const option of product.options ?? []) {
      if (option.name === 'finish') {
        for (const value of option.values ?? []) values.add(value);
      }
    }
  }
  return Array.from(values);
}

export function categoryImage(category: Category, rendition: Rendition = 'large'): string {
  const product = productsInBranch(category.id).find((item) => item.primary_image);
  return product ? primaryImage(product, rendition) : `${import.meta.env.BASE_URL}logo-mark.png`;
}
