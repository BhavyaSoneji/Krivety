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

export function rootCategoryId(categoryId: string): string {
  let current = getCategory(categoryId);
  const seen = new Set<string>();
  while (current?.parent_id && !seen.has(current.id)) {
    seen.add(current.id);
    const parent = getCategory(current.parent_id);
    if (!parent) break;
    current = parent;
  }
  return current?.id ?? categoryId;
}

export function ancestorCategories(categoryId: string): Category[] {
  const trail: Category[] = [];
  let current = getCategory(categoryId);
  const seen = new Set<string>();
  while (current && !seen.has(current.id)) {
    seen.add(current.id);
    trail.unshift(current);
    current = current.parent_id ? getCategory(current.parent_id) : undefined;
  }
  return trail;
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
  const needle = id.toLowerCase();
  return catalog.products.find(
    (product) =>
      product.sku.toLowerCase() === needle ||
      product.id.toLowerCase() === needle ||
      product.variants.some((variant) => variant.sku.toLowerCase() === needle),
  );
}

export function productPrice(product: Product): number | null {
  if (product.price?.mrp != null) return product.price.mrp;
  const prices = product.variants
    .map((variant) => variant.price?.mrp)
    .filter((value): value is number => typeof value === 'number');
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

export function priceLabel(product: Product): string {
  const range = priceRange(product);
  if (!range) return '';
  return range.min === range.max
    ? formatPrice(range.min)
    : `From ${formatPrice(range.min)}`;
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

export function renditionPath(url: string, rendition: Rendition): string {
  return url.replace(/_(large|medium|thumb)(\.[a-z0-9]+)$/i, `_${rendition}$2`);
}

export function imageAtRendition(url: string | null | undefined, rendition: Rendition): string {
  if (!url) return `${import.meta.env.BASE_URL}logo-mark.png`;
  return imageUrl(renditionPath(url, rendition));
}

export function renditionUrl(image: ProductImage, rendition: Rendition): string {
  const path = image.renditions?.[rendition]?.path ?? renditionPath(image.url, rendition);
  return imageUrl(path);
}

export function primaryImage(product: Product, rendition: Rendition = 'medium'): string {
  if (product.primary_image) return imageAtRendition(product.primary_image, rendition);
  const first = product.images?.[0];
  return first ? renditionUrl(first, rendition) : `${import.meta.env.BASE_URL}logo-mark.png`;
}

export function variantImage(variant: Variant | undefined, rendition: Rendition = 'medium'): string | null {
  const first = variant?.images?.[0];
  if (first) return renditionUrl(first, rendition);
  return null;
}

export function variantLabel(variant: Variant): string {
  return Object.values(variant.attributes ?? {})
    .filter((value): value is string => typeof value === 'string')
    .join(' / ');
}

export function productFinishes(product: Product): string[] {
  return product.options?.find((option) => option.name === 'finish')?.values ?? [];
}

export function productSizes(product: Product): string[] {
  return product.options?.find((option) => option.name === 'size')?.values ?? [];
}

export function catalogImages(product: Product): { url: string; thumb: string; alt: string; role: string }[] {
  const seen = new Set<string>();
  const list: { url: string; thumb: string; alt: string; role: string }[] = [];
  for (const image of product.images ?? []) {
    if (seen.has(image.url)) continue;
    seen.add(image.url);
    list.push({
      url: renditionUrl(image, 'large'),
      thumb: renditionUrl(image, 'thumb'),
      alt: image.alt || product.name,
      role: image.role,
    });
  }
  return list;
}

export const setsByCategory = catalog.categories.filter((category) => category.set_offer);

export function setOffers() {
  return setsByCategory.map((category) => ({
    category,
    offer: category.set_offer!,
  }));
}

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

export function finishSwatches(): { finish: string; image: string }[] {
  const images = new Map<string, string>();
  for (const product of catalog.products) {
    for (const variant of product.variants ?? []) {
      const finish = variant.attributes?.finish;
      if (typeof finish !== 'string' || images.has(finish)) continue;
      const first = variant.images?.[0];
      const source = first?.url ?? product.primary_image;
      if (source) images.set(finish, imageAtRendition(source, 'medium'));
    }
    for (const finish of productFinishes(product)) {
      if (!images.has(finish) && product.primary_image) {
        images.set(finish, imageAtRendition(product.primary_image, 'medium'));
      }
    }
  }
  return finishValues().map((finish) => ({
    finish,
    image: images.get(finish) ?? `${import.meta.env.BASE_URL}logo-mark.png`,
  }));
}

export function categoryImage(category: Category, rendition: Rendition = 'large'): string {
  const product = productsInBranch(category.id).find((item) => item.primary_image);
  return product ? primaryImage(product, rendition) : `${import.meta.env.BASE_URL}logo-mark.png`;
}

export function categoryBanner(category: Category): string {
  if (category.id === 'bathroom-accessories') {
    return imageUrl('images/categories/luxe-304-series/banner-01_large.webp');
  }
  return categoryImage(category, 'large');
}

export function categoryFinishes(categoryId: string): string[] {
  const values = new Set<string>();
  for (const product of productsInBranch(categoryId)) {
    for (const finish of productFinishes(product)) values.add(finish);
  }
  return Array.from(values);
}

export function categorySizes(categoryId: string): string[] {
  const values = new Set<string>();
  for (const product of productsInBranch(categoryId)) {
    for (const size of productSizes(product)) values.add(size);
  }
  return Array.from(values);
}
