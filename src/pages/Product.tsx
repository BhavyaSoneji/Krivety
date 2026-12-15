import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import { ProductCard } from '@/components/ui/ProductCard';
import SplitText from '@/components/ui/SplitText';
import {
  catalogImages,
  formatPrice,
  getCategory,
  getProductBySlug,
  priceRange,
  primaryImage,
  productsInBranch,
  productsInCategory,
  renditionUrl,
  variantImage,
  variantLabel,
  type Product as ProductType,
  type Variant,
} from '@/data/catalog';

type GalleryImage = { url: string; thumb: string; alt: string; role: string };

function mergeGallery(list: GalleryImage[]) {
  const seen = new Set<string>();
  return list.filter((image) => {
    if (seen.has(image.url)) return false;
    seen.add(image.url);
    return true;
  });
}

function ProductDetail({ product }: { product: ProductType }) {
  const [selection, setSelection] = useState<Record<string, string>>({});
  const [pinnedSku, setPinnedSku] = useState<string | null>(null);
  const [mainImage, setMainImage] = useState<string | null>(null);

  const options = product.options ?? [];
  const variants = product.variants ?? [];
  const category = getCategory(product.category_id);
  const parent = category?.parent_id ? getCategory(category.parent_id) : undefined;

  const matching = variants.filter((variant) =>
    Object.entries(selection).every(([key, value]) => String(variant.attributes?.[key]) === value),
  );
  const pinnedVariant = pinnedSku ? variants.find((variant) => variant.sku === pinnedSku) : undefined;
  const selectedVariant =
    pinnedVariant ?? (Object.keys(selection).length > 0 && matching.length === 1 ? matching[0] : undefined);

  const baseGallery = useMemo<GalleryImage[]>(() => catalogImages(product), [product]);
  const variantGallery = useMemo<GalleryImage[]>(() => {
    if (!selectedVariant) return [];
    return selectedVariant.images.map((image) => ({
      url: renditionUrl(image, 'large'),
      thumb: renditionUrl(image, 'thumb'),
      alt: image.alt || product.name,
      role: image.role,
    }));
  }, [product.name, selectedVariant]);
  const gallery = useMemo(() => mergeGallery([...variantGallery, ...baseGallery]), [variantGallery, baseGallery]);

  const fallbackMain = variantImage(selectedVariant, 'large') ?? primaryImage(product, 'large');
  const mainSrc = mainImage ?? fallbackMain;
  const mainEntry = gallery.find((image) => image.url === mainSrc);
  const mainIsLifestyle = mainEntry?.role === 'lifestyle';

  const range = priceRange(product);
  const displayPrice = selectedVariant
    ? formatPrice(selectedVariant.price?.mrp ?? null)
    : range
      ? range.min === range.max
        ? formatPrice(range.min)
        : `${formatPrice(range.min)} – ${formatPrice(range.max)}`
      : '—';

  const enquirySku = selectedVariant?.sku ?? product.sku;

  const related = useMemo(() => {
    const pool = productsInCategory(product.category_id).filter((item) => item.id !== product.id);
    if (pool.length >= 4) return pool.slice(0, 4);
    const branch = productsInBranch(parent?.id ?? product.category_id).filter(
      (item) => item.id !== product.id && !pool.some((existing) => existing.id === item.id),
    );
    return [...pool, ...branch].slice(0, 4);
  }, [parent?.id, product.category_id, product.id]);

  const chooseOption = (name: string, value: string) => {
    setPinnedSku(null);
    setMainImage(null);
    setSelection((previous) => ({ ...previous, [name]: value }));
  };

  const chooseVariant = (variant: Variant) => {
    const next: Record<string, string> = {};
    for (const option of options) {
      const value = variant.attributes?.[option.name];
      if (typeof value === 'string') next[option.name] = value;
    }
    setSelection(next);
    setPinnedSku(variant.sku);
    setMainImage(null);
  };

  return (
    <div>
      <div className="wrap pt-8 md:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-ink/50 uppercase">
            <li>
              <Link to="/" className="transition-colors hover:text-blue">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/collections" className="transition-colors hover:text-blue">
                Catalogue
              </Link>
            </li>
            {parent && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to={`/collections/${parent.id}`} className="transition-colors hover:text-blue">
                    {parent.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li>
              <Link to={`/collections/${product.category_id}`} className="transition-colors hover:text-blue">
                {category?.name ?? product.category_path}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="max-w-[220px] truncate text-ink/75 normal-case tracking-normal">
              {product.name}
            </li>
          </ol>
        </nav>
      </div>

      <div className="wrap pt-8 pb-16 md:pt-10 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* GALLERY */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="specimen-frame relative aspect-square overflow-hidden">
              <img
                key={mainSrc}
                src={mainSrc}
                alt={`${product.name}${selectedVariant ? ` — ${variantLabel(selectedVariant)}` : ''}`}
                className={
                  mainIsLifestyle
                    ? 'h-full w-full object-cover'
                    : 'h-full w-full object-contain p-8 md:p-14'
                }
              />
              <span className="code absolute top-4 left-4 bg-chalk/92 px-2.5 py-1.5 text-[10px] tracking-[0.12em] text-ink/75 uppercase">
                {enquirySku}
              </span>
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-2.5" role="group" aria-label="Product images">
                {gallery.map((image, index) => {
                  const active = image.url === mainSrc;
                  return (
                    <button
                      key={image.url}
                      type="button"
                      onClick={() => setMainImage(image.url)}
                      aria-label={`Show image ${index + 1} of ${gallery.length}`}
                      aria-pressed={active}
                      className={`specimen-frame relative h-20 w-20 overflow-hidden transition-all ${
                        active
                          ? 'outline-2 outline-blue outline-offset-2'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={image.thumb}
                        alt=""
                        className={
                          image.role === 'lifestyle'
                            ? 'h-full w-full object-cover'
                            : 'h-full w-full object-contain p-2'
                        }
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* DETAILS */}
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Eyebrow>{product.series ?? product.product_type}</Eyebrow>
              <span className="code text-[10px] tracking-[0.14em] text-ink/45 uppercase">{product.sku}</span>
            </div>

            <SplitText
              text={product.name}
              tag="h1"
              className="display mt-4 text-5xl md:text-6xl"
              splitType="words"
              textAlign="left"
            />

            <p className="mt-4 text-sm text-ink/55">
              {product.product_type}
              {category && (
                <>
                  {' · '}
                  <Link
                    to={`/collections/${category.id}`}
                    className="underline decoration-ink/20 underline-offset-4 transition-colors hover:text-blue"
                  >
                    {category.name}
                  </Link>
                </>
              )}
            </p>

            <div className="mt-8 border-y border-ink/10 py-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="eyebrow-text">MRP in INR</p>
                  <p className="display mt-2 text-4xl tabular-nums md:text-5xl">{displayPrice}</p>
                </div>
                <p className="code text-[10px] tracking-[0.12em] text-ink/50 uppercase">
                  {selectedVariant
                    ? selectedVariant.sku
                    : range && range.min !== range.max
                      ? 'Select options for exact MRP'
                      : product.sku}
                </p>
              </div>
            </div>

            {options.length > 0 && (
              <div className="mt-7 space-y-6">
                {options.map((option) => (
                  <fieldset key={option.name}>
                    <legend className="eyebrow-text">
                      {option.name} <span className="text-ink/35 normal-case">({option.values.length})</span>
                    </legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {option.values.map((value) => {
                        const active = selection[option.name] === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => chooseOption(option.name, value)}
                            aria-pressed={active}
                            className={`inline-flex min-h-11 items-center rounded-full border px-4 text-xs font-medium transition-colors ${
                              active
                                ? 'border-ink bg-ink text-chalk'
                                : 'border-ink/18 text-ink/70 hover:border-ink/45 hover:text-ink'
                            }`}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button to={`/contact?product=${encodeURIComponent(enquirySku)}`} variant="solid">
                Enquire about {enquirySku}
              </Button>
              <a
                href="tel:+918000145004"
                className="inline-flex min-h-11 items-center text-xs font-medium text-ink/65 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
              >
                or call +91 80001 45004
              </a>
            </div>

            {category?.set_offer && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-blue/25 bg-porcelain px-4 py-4">
                <div>
                  <p className="eyebrow-text text-blue">Boxed set in this series</p>
                  <p className="mt-1.5 font-display text-xl">{category.set_offer.name}</p>
                </div>
                <div className="flex items-center gap-5">
                  <p className="text-sm font-semibold tabular-nums">{formatPrice(category.set_offer.price)}</p>
                  <Link
                    to={`/contact?set=${encodeURIComponent(category.id)}`}
                    className="inline-flex min-h-10 items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-blue uppercase underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
                  >
                    Enquire
                    <IconArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            )}

            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/10 pt-6 text-sm">
              <div>
                <dt className="eyebrow-text">Product code</dt>
                <dd className="code mt-1.5 text-[12px]">{selectedVariant?.sku ?? product.sku}</dd>
              </div>
              <div>
                <dt className="eyebrow-text">Series</dt>
                <dd className="mt-1.5">{product.series ?? product.product_type}</dd>
              </div>
              <div>
                <dt className="eyebrow-text">Category</dt>
                <dd className="mt-1.5">{product.category_path}</dd>
              </div>
              {options.length > 0 && (
                <div>
                  <dt className="eyebrow-text">Options</dt>
                  <dd className="mt-1.5">
                    {options.map((option) => `${option.name}: ${option.values.join(', ')}`).join(' · ')}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        {variants.length > 1 && (
          <section className="mt-16 border-t border-ink/10 pt-10 md:mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>All variants</Eyebrow>
                <h2 className="display mt-3 text-3xl md:text-4xl">Codes, options and MRP.</h2>
              </div>
              <p className="text-[11px] text-ink/50">
                {variants.length} variants · select a code to update the price
              </p>
            </div>

            <div className="mt-7 overflow-x-auto border-y border-ink/10">
              <table className="w-full min-w-[300px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Variants of {product.name} with SKU, options and MRP in INR
                </caption>
                <thead>
                  <tr className="border-b border-ink/10">
                    <th scope="col" className="py-3 pr-4 text-[9px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                      SKU
                    </th>
                    <th scope="col" className="py-3 pr-4 text-[9px] font-semibold tracking-[0.18em] text-ink/50 uppercase">
                      Options
                    </th>
                    <th
                      scope="col"
                      className="py-3 text-right text-[9px] font-semibold tracking-[0.18em] text-ink/50 uppercase"
                    >
                      MRP (INR)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {variants.map((variant) => {
                    const active = selectedVariant?.sku === variant.sku;
                    return (
                      <tr
                        key={variant.sku}
                        className={`border-b border-ink/10 last:border-b-0 ${active ? 'bg-porcelain' : ''}`}
                      >
                        <td className="py-3 pr-4">
                          <button
                            type="button"
                            onClick={() => chooseVariant(variant)}
                            aria-pressed={active}
                            className={`code text-left text-[11px] underline decoration-1 underline-offset-4 transition-colors ${
                              active
                                ? 'text-ink decoration-ink'
                                : 'text-blue decoration-blue/30 hover:decoration-blue'
                            }`}
                          >
                            {variant.sku}
                          </button>
                        </td>
                        <td className="py-3 pr-4 text-ink/65">{variantLabel(variant) || product.product_type}</td>
                        <td className="py-3 text-right font-medium tabular-nums">
                          {formatPrice(variant.price?.mrp ?? null)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-16 border-t border-ink/10 pt-10 md:mt-20 md:pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>More from this category</Eyebrow>
                <h2 className="display mt-3 text-3xl md:text-4xl">Related pieces.</h2>
              </div>
              <Link
                to={`/collections/${product.category_id}`}
                className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                View all
                <IconArrowUpRight size={14} />
              </Link>
            </div>
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item, index) => (
                <ProductCard key={item.id} product={item} delay={index * 0.05} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export function Product() {
  const { slug = '' } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="wrap py-24 md:py-32">
        <p className="eyebrow-text">404</p>
        <h1 className="display mt-4 text-4xl md:text-5xl">Product not found.</h1>
        <Link
          to="/collections"
          className="mt-7 inline-flex min-h-11 items-center text-sm text-blue underline underline-offset-4"
        >
          Back to the catalogue
        </Link>
      </div>
    );
  }

  return <ProductDetail key={product.id} product={product} />;
}
