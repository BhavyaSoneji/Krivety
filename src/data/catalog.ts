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

export type FinishOption = {
  finish: string;
  /** Large/medium/thumb rendition of the finish image, or the product fallback image. */
  image: string;
  medium: string;
  thumb: string;
  /** True only when this finish has its own, non-shared catalogue photograph. */
  imageAvailable: boolean;
  role: string;
  alt: string;
  variantSku: string | null;
  variant: Variant | undefined;
};

export function productFinishOptions(product: Product): FinishOption[] {
  const finishes = productFinishes(product);
  if (!finishes.length) return [];
  const variants = product.variants ?? [];

  const entries = finishes.map((finish) => {
    const finishVariants = variants.filter((variant) => String(variant.attributes?.finish) === finish);
    let image: ProductImage | undefined;
    let matchedVariant: Variant | undefined = finishVariants[0];
    let variantSku: string | null = finishVariants[0]?.sku ?? null;
    for (const variant of finishVariants) {
      if (variant.images?.length) {
        image = variant.images[0];
        matchedVariant = variant;
        variantSku = variant.sku;
        break;
      }
    }
    return { finish, image, variant: matchedVariant, variantSku };
  });

  // A photograph reused across several finishes cannot honestly represent one colour.
  const urlCounts = new Map<string, number>();
  for (const entry of entries) {
    if (!entry.image?.url) continue;
    urlCounts.set(entry.image.url, (urlCounts.get(entry.image.url) ?? 0) + 1);
  }

  const primaryEntry =
    product.images?.find((image) => image.url === product.primary_image) ?? product.images?.[0];

  return entries.map((entry) => {
    const imageAvailable = Boolean(entry.image?.url && (urlCounts.get(entry.image.url) ?? 0) === 1);
    if (imageAvailable && entry.image) {
      return {
        finish: entry.finish,
        image: renditionUrl(entry.image, 'large'),
        medium: renditionUrl(entry.image, 'medium'),
        thumb: renditionUrl(entry.image, 'thumb'),
        imageAvailable: true,
        role: entry.image.role,
        alt: entry.image.alt || `${product.name} — ${entry.finish}`,
        variantSku: entry.variantSku,
        variant: entry.variant,
      };
    }
    return {
      finish: entry.finish,
      image: primaryImage(product, 'large'),
      medium: primaryImage(product, 'medium'),
      thumb: primaryImage(product, 'thumb'),
      imageAvailable: false,
      role: primaryEntry?.role ?? 'product',
      alt: primaryEntry?.alt || product.name,
      variantSku: entry.variantSku,
      variant: entry.variant,
    };
  });
}

/** The finish that matches the product's primary image, or the first listed finish. */
export function defaultFinishOption(product: Product): FinishOption | undefined {
  const options = productFinishOptions(product);
  if (!options.length) return undefined;
  for (const finish of ['Chrome', 'Silver', 'Metal', 'Metallic', 'Standard']) {
    const preferred = options.find((option) => option.finish.toLowerCase() === finish.toLowerCase());
    if (preferred) return preferred;
  }
  const primary = primaryImage(product, 'large');
  return options.find((option) => option.image === primary) ?? options[0];
}

export type CategoryVisual = { src: string; role: string; alt: string };

/** Curated single image used where a category or series needs a catalogue card photo. */
export const curatedCategoryImages: Record<string, string> = {
  'eco-series': 'eco-series-editorial.webp',
  'kia-series': 'kia-series-editorial.webp',
  'shelf-light-series': 'images/shelf-light-series/slk-007/slk-007-all-05_large.webp',
  'shelf-plate-series': 'images/shelf-plate-series/spk-003/spk-003-all-02_large.webp',
  'shelf-titan-series': 'images/shelf-titan-series/stk-017/stk-017-all-03_large.webp',
  'cabinet-handles': 'images/cabinet-handles/k-1003/k-1003-all-01_large.webp',
  'concealed-handles': 'images/concealed-handles/k-3002/k-3002-all-01_large.webp',
  'main-door-handles': 'images/main-door-handles/k-4005/k-4005-all-01_large.webp',
  knobs: 'images/knobs/k-5002/k-5002-all-01_large.webp',
};

/** Specific image choices for the homepage, catalogue index and scroll stack. */
export const collectionPlacementImages = {
  catalogue: {
    'bathroom-accessories': 'images/categories/nexo-series/cover-01_large.webp',
    'bathroom-shelves': 'images/shelf-plate-series/spk-004/spk-004-soap-01_thumb.webp',
    'door-hardware': 'images/cabinet-handles/k-1007/k-1007-all-01_large.webp',
  },
  home: {
    'bathroom-accessories': 'catalogue-page-2.webp',
    'bathroom-shelves': 'images/shelf-light-series/slk-008/slk-008-disp-04_large.webp',
    'door-hardware': 'images/concealed-handles/k-3001/k-3001-all-01_large.webp',
  },
  stack: {
    'bathroom-accessories': 'images/categories/flux-series/cover-01_large.webp',
    'bathroom-shelves': 'images/shelf-plate-series/spk-001/spk-001-all-05_large.webp',
    'door-hardware': 'images/knobs/k-5001/k-5001-all-01_large.webp',
  },
} as const;

/**
 * All-products series cover, taken from the designated catalogue image or
 * composed from the catalogue's own range photography (see
 * ecommerce_catalog/scripts/build_series_covers.py).
 */
const SERIES_COVER_ALT: Record<string, string> = {
  'luxe-304-series': 'Luxe 304 Series bath accessories arranged on dark stone',
  'nova-series': 'Nova Series bath accessories arranged on green',
  'elite-series': 'Elite Series bath accessories in a dark blue bathroom',
  'matrix-series': 'Matrix Series bath accessories in a graphite bathroom',
  'flux-series': 'Flux Series rose-gold bath accessories on dark stone',
  'imperia-series': 'Imperia Series copper bath accessories on dark stone',
  'aura-series': 'Aura Series chrome bath accessories on green',
  'lyra-series': 'Lyra Series chrome bath accessories on olive',
  'nexo-series': 'Nexo Series chrome bath accessories on charcoal',
  'vertex-series': 'Vertex Series black bath accessories on a grey wall',
  'kia-series': 'Kia Series bath accessories shown together',
  'eco-series': 'ECO Series bath accessories shown together',
  'shelf-plate-series': 'Shelf Plate Series shelves shown together',
  'shelf-light-series': 'Shelf Light Series shelves shown together',
  'shelf-titan-series': 'Shelf Titan Series shelves shown together',
  'cabinet-handles': 'Cabinet Handles range shown together',
  'concealed-handles': 'Concealed Handles range shown together',
  'main-door-handles': 'Main Door Handles range shown together',
  knobs: 'Knobs range shown together',
};

export function seriesCover(categoryId: string, rendition: Rendition = 'large'): CategoryVisual | null {
  const alt = SERIES_COVER_ALT[categoryId];
  if (!alt) return null;
  return {
    src: imageUrl(`images/categories/${categoryId}/cover-01_${rendition}.webp`),
    role: 'cover',
    alt,
  };
}

export function categoryVisual(category: Category, rendition: Rendition = 'large'): CategoryVisual {
  const cover = seriesCover(category.id, rendition);
  if (cover) return cover;

  const products = productsInBranch(category.id);
  for (const product of products) {
    const lifestyle = product.images?.find((image) => image.role === 'lifestyle');
    if (lifestyle) {
      return {
        src: renditionUrl(lifestyle, rendition),
        role: 'lifestyle',
        alt: lifestyle.alt || product.name,
      };
    }
  }
  for (const product of products) {
    const primary =
      product.images?.find((image) => image.url === product.primary_image) ?? product.images?.[0];
    if (primary) {
      return {
        src: renditionUrl(primary, rendition),
        role: primary.role,
        alt: primary.alt || product.name,
      };
    }
  }
  return { src: `${import.meta.env.BASE_URL}logo-mark.png`, role: 'product', alt: category.name };
}

export function categoryImage(category: Category, rendition: Rendition = 'large'): string {
  return categoryVisual(category, rendition).src;
}

export function categoryHeroVisual(category: Category, rendition: Rendition = 'large'): CategoryVisual {
  if (category.id === 'kia-series' || category.id === 'eco-series') {
    return {
      src: imageUrl(curatedCategoryImages[category.id]),
      role: 'cover',
      alt: `${category.name} products shown together`,
    };
  }
  if (category.id === 'bathroom-accessories') {
    return {
      src: imageUrl(`images/categories/vertex-series/cover-01_${rendition}.webp`),
      role: 'lifestyle',
      alt: 'Vertex bathroom accessories',
    };
  }
  if (category.id === 'bathroom-shelves') {
    return {
      src: imageUrl(`images/categories/shelf-titan-series/cover-01_${rendition}.webp`),
      role: 'lifestyle',
      alt: 'KRIVETY Titan bathroom shelf against a blue wall',
    };
  }
  if (category.id === 'door-hardware') {
    return {
      src: imageUrl(`images/categories/main-door-handles/cover-01_${rendition}.webp`),
      role: 'lifestyle',
      alt: 'KRIVETY main door handles in several finishes',
    };
  }
  return categoryVisual(category, rendition);
}

export function categoryBanner(category: Category, rendition: Rendition = 'large'): string {
  return categoryHeroVisual(category, rendition).src;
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
