import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import { ProductCard } from '@/components/ui/ProductCard';
import { SeriesCard } from '@/components/ui/SeriesCard';
import {
  ancestorCategories,
  categoryFinishes,
  categoryHeroVisual,
  categorySizes,
  childCategories,
  formatPrice,
  getCategory,
  productsInBranch,
} from '@/data/catalog';
import { cn } from '@/lib/cn';

export function Category() {
  const { categoryId = '' } = useParams();
  const [seriesFinish, setSeriesFinish] = useState<string | null>(null);
  const category = getCategory(categoryId);

  if (!category) {
    return (
      <div className="wrap py-24 md:py-32">
        <p className="eyebrow-text">404</p>
        <h1 className="display mt-4 text-4xl md:text-5xl">Collection not found.</h1>
        <Link
          to="/collections"
          className="mt-7 inline-flex min-h-11 items-center text-sm text-blue underline underline-offset-4"
        >
          Back to the catalogue
        </Link>
      </div>
    );
  }

  const isRoot = !category.parent_id;
  const parent = category.parent_id ? getCategory(category.parent_id) : undefined;
  const products = productsInBranch(category.id);
  const children = childCategories(category.id);
  const siblings = parent ? childCategories(parent.id).filter((item) => item.id !== category.id) : [];
  const trail = ancestorCategories(category.id);
  const finishes = categoryFinishes(category.id);
  const preferredSeriesFinish = ['Chrome', 'Silver', 'Metal', 'Metallic', 'Standard'].find((finish) => finishes.some((item) => item.toLowerCase() === finish.toLowerCase())) ?? finishes[0];
  const activeSeriesFinish = seriesFinish && finishes.includes(seriesFinish) ? seriesFinish : preferredSeriesFinish;
  const sizes = categorySizes(category.id);
  const visual = categoryHeroVisual(category, 'large');
  const isSeriesCover = visual.role === 'cover';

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
            {trail.flatMap((item) => [
              <li key={`${item.id}-sep`} aria-hidden="true">
                /
              </li>,
              <li key={item.id}>
                {item.id === category.id ? (
                  <span aria-current="page" className="text-ink/75">
                    {item.name}
                  </span>
                ) : (
                  <Link to={`/collections/${item.id}`} className="transition-colors hover:text-blue">
                    {item.name}
                  </Link>
                )}
              </li>,
            ])}
          </ol>
        </nav>

        <div className="mt-6 grid gap-8 pb-12 md:pb-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
          <div>
            <Eyebrow>{isRoot ? 'Collection' : category.code_prefix ? `${category.code_prefix} series` : 'Series'}</Eyebrow>
            <h1 className="mt-4 text-5xl font-medium tracking-[-.055em] md:text-7xl">{category.name}</h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65">
              {isRoot
                ? `${children.length} ${children.length === 1 ? 'series' : 'series and ranges'}, ${products.length} products in all.`
                : `${products.length} ${products.length === 1 ? 'product' : 'products'} in this series.`}
            </p>

            <dl className="mt-6 flex flex-wrap gap-2 text-sm">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/12 bg-porcelain px-4 py-2">
                <dt className="eyebrow-text text-[9px]">Products</dt>
                <dd className="font-medium tabular-nums">{products.length}</dd>
              </div>
              {finishes.length > 0 && (
                <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/12 bg-porcelain px-4 py-2">
                  <dt className="eyebrow-text text-[9px]">Finishes</dt>
                  <dd>{isRoot ? finishes.length : finishes.join(' · ')}</dd>
                </div>
              )}
              {!isRoot && sizes.length > 0 && (
                <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/12 bg-porcelain px-4 py-2">
                  <dt className="eyebrow-text text-[9px]">Sizes</dt>
                  <dd>{sizes.join(' · ')}</dd>
                </div>
              )}
            </dl>
          </div>

          <Reveal className={cn(isSeriesCover && 'lg:flex lg:justify-end')}>
            <div
              className={cn(
                'relative overflow-hidden rounded-xl bg-porcelain',
                isSeriesCover
                  ? 'mx-auto aspect-[31/40] w-full max-w-[420px] lg:mx-0 lg:max-w-[460px]'
                  : 'aspect-[4/3] md:aspect-[16/11]',
              )}
            >
              <img
                src={visual.src}
                alt={visual.alt}
                className={cn(
                  'h-full w-full',
                  isSeriesCover || visual.role === 'lifestyle'
                    ? 'object-cover'
                    : 'object-contain p-8 md:p-14',
                )}
              />
            </div>
          </Reveal>
        </div>

        {category.set_offer && (
          <Reveal className="mb-12 md:mb-16">
            <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-blue/20 bg-porcelain px-5 py-4 md:px-6">
              <div>
                <p className="eyebrow-text text-blue">Boxed set</p>
                <h2 className="display mt-1.5 text-2xl md:text-3xl">{category.set_offer.name}</h2>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <div className="text-right">
                  <p className="eyebrow-text">Set MRP</p>
                  <p className="mt-1 text-base font-semibold tabular-nums">{formatPrice(category.set_offer.price)}</p>
                </div>
                <Button to={`/contact?set=${encodeURIComponent(category.id)}`} variant="solid">
                  Enquire about this set
                </Button>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {isRoot && children.length > 0 && (
        <section className="wrap border-t border-ink/10 pt-12 pb-2 md:pt-16">
          <Reveal>
            <Eyebrow>Series &amp; ranges</Eyebrow>
            <h2 className="display mt-3 text-3xl md:text-4xl">Inside {category.name.toLowerCase()}.</h2>
          </Reveal>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {children.map((child, index) => (
              <SeriesCard key={child.id} category={child} delay={Math.min(index * 0.03, 0.15)} />
            ))}
          </div>
        </section>
      )}

      <section className="wrap py-14 md:py-20">
        {isRoot ? (
          <CatalogExplorer products={products} />
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-4">
              <h2 className="display text-3xl md:text-4xl">Products in this series</h2>
              <p className="eyebrow-text">
                {products.length} {products.length === 1 ? 'product' : 'products'}
              </p>
            </div>
            {finishes.length > 1 && (
              <div className="mt-6">
                <p className="mb-3 text-sm font-medium text-ink/65">View this series in</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Series finish">
                  {finishes.map((finish) => (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => setSeriesFinish(finish)}
                      aria-pressed={activeSeriesFinish === finish}
                      className={cn('min-h-11 rounded-full border px-4 text-sm transition-colors', activeSeriesFinish === finish ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white text-ink hover:border-ink/50')}
                    >
                      {finish}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-ink/55">Products without the selected finish show their available metallic finish.</p>
              </div>
            )}
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} preferredFinish={activeSeriesFinish} delay={(index % 4) * 0.04} />
              ))}
            </div>

            {parent && siblings.length > 0 && (
              <div className="mt-16 border-t border-ink/10 pt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <p className="eyebrow-text">More in {parent.name}</p>
                  <Link
                    to={`/collections/${parent.id}`}
                    className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                  >
                    View collection
                    <IconArrowUpRight size={14} />
                  </Link>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {siblings.map((sibling) => (
                    <Link
                      key={sibling.id}
                      to={`/collections/${sibling.id}`}
                      className="inline-flex min-h-10 items-center rounded-full border border-ink/15 px-4 text-xs text-ink/70 transition-colors hover:border-ink hover:text-ink"
                    >
                      {sibling.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
