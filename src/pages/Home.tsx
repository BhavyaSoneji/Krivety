import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { HeroCarousel } from '@/components/sections/HeroCarousel';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import { ProductCard } from '@/components/ui/ProductCard';
import SplitText from '@/components/ui/SplitText';
import {
  catalog,
  categoryHeroVisual,
  categoryVisual,
  childCategories,
  finishValues,
  formatPrice,
  productsInBranch,
  rootCategories,
  setOffers,
  type Category,
} from '@/data/catalog';
import { cn } from '@/lib/cn';

function CollectionTile({
  category,
  index,
  className,
}: {
  category: Category;
  index: number;
  className?: string;
}) {
  const children = childCategories(category.id);
  const count = productsInBranch(category.id).length;

  return (
    <Link
      to={`/collections/${category.id}`}
      className={cn(
        'group relative isolate block overflow-hidden rounded-3xl bg-ink text-chalk focus-visible:outline-offset-[-4px]',
        className,
      )}
    >
      <img
        src={categoryHeroVisual(category, 'large').src}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.035]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,26,38,0.86)_0%,rgba(11,26,38,0.28)_48%,rgba(11,26,38,0.1)_100%)]"
      />
      <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="code text-[10px] tracking-[0.16em] text-chalk/70">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-[10px] font-semibold tracking-[0.18em] text-chalk/75 uppercase">
            {count} products
          </span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="display text-3xl leading-none md:text-5xl">{category.name}</h3>
            <p className="mt-3 text-[10px] font-semibold tracking-[0.18em] text-chalk/70 uppercase">
              {children.length} {children.length === 1 ? 'range' : 'ranges'}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-chalk/40 transition-colors duration-300 group-hover:border-chalk group-hover:bg-chalk group-hover:text-ink"
          >
            <IconArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function Home() {
  const roots = rootCategories();
  const rangeCount = catalog.categories.filter((category) => category.parent_id).length;
  const offers = setOffers();
  const featuredIds = ['LUX-101', 'LUX-102', 'LUX-103'];
  const featured = catalog.products.filter((product) => featuredIds.includes(product.sku));

  const figures: [string, string][] = [
    [String(roots.length).padStart(2, '0'), 'Collections'],
    [String(rangeCount).padStart(2, '0'), 'Series & ranges'],
    [String(catalog.products.length), 'Products'],
    [String(finishValues().length), 'Finishes'],
  ];

  return (
    <>
      <HeroCarousel />

      {/* STATEMENT */}
      <section className="border-t border-ink/10 py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <Reveal>
            <Eyebrow>The house</Eyebrow>
            <SplitText
              text="A considered line for the rooms you use most."
              tag="h2"
              className="display mt-5 max-w-3xl text-4xl md:text-6xl"
              splitType="words"
              textAlign="left"
            />
          </Reveal>
          <Reveal delay={0.08} className="self-end">
            <p className="max-w-md text-sm leading-relaxed text-ink/65">
              KRIVETY is a bath accessories and hardware brand from Rajkot, Gujarat — with every piece listed by
              code, finish and MRP in INR.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Button to="/collections">Explore the catalogue</Button>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
              >
                Talk to us
                <IconArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="wrap mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/10 pt-8 md:mt-16 md:grid-cols-4">
          {figures.map(([value, label], index) => (
            <Reveal key={label} delay={index * 0.05}>
              <p className="display text-4xl tabular-nums md:text-5xl">{value}</p>
              <p className="eyebrow-text mt-2.5">{label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COLLECTION INDEX */}
      <section className="wrap pb-16 md:pb-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Collections</Eyebrow>
            <h2 className="display mt-4 text-4xl md:text-5xl">Start with a collection.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/60">
            Bath accessories, bathroom shelves and door hardware.
          </p>
        </Reveal>

        <div className="mt-9 grid gap-4 md:gap-5 lg:grid-cols-12 lg:grid-rows-2">
          {roots.map((category, index) => (
            <Reveal
              key={category.id}
              delay={index * 0.06}
              className={cn('h-full', index === 0 ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5')}
            >
              <CollectionTile
                category={category}
                index={index}
                className={cn(
                  'h-full w-full',
                  index === 0
                    ? 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[620px]'
                    : 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[300px]',
                )}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* BOXED SETS */}
      <section data-surface="dark" className="bg-ink py-16 text-chalk md:py-24">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="text-chalk/55">Boxed sets</Eyebrow>
              <h2 className="display mt-4 max-w-xl text-4xl text-chalk md:text-5xl">
                Sets, priced alongside the series.
              </h2>
            </div>
            <p className="text-[11px] text-chalk/45">All prices are MRP in INR.</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5">
            {offers.map(({ category, offer }, index) => {
              const visual = categoryVisual(category, 'medium');
              return (
                <Reveal key={category.id} delay={Math.min(index * 0.03, 0.2)} className="h-full">
                  <Link to={`/collections/${category.id}`} className="group flex h-full flex-col">
                    <div className="relative aspect-[31/40] overflow-hidden rounded-2xl border border-chalk/10 bg-porcelain">
                      <img
                        src={visual.src}
                        alt={visual.alt}
                        loading="lazy"
                        className={cn(
                          'h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.03]',
                          visual.role === 'cover' || visual.role === 'lifestyle'
                            ? 'object-cover'
                            : 'object-contain p-5',
                        )}
                      />
                    </div>
                    <div className="mt-3 flex flex-1 flex-col">
                      <h3 className="font-display text-base leading-tight text-chalk sm:text-lg">{offer.name}</h3>
                      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pt-2 text-[11px]">
                        <span className="font-semibold tracking-[0.1em] text-chalk/45 uppercase">{category.name}</span>
                        <span className="font-semibold tabular-nums text-chalk">{formatPrice(offer.price)}</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED PIECES */}
      <section className="border-t border-ink/10 bg-porcelain py-16 md:py-24">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Selected pieces</Eyebrow>
              <h2 className="display mt-4 text-4xl md:text-5xl">From Luxe 304.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Three pieces from the nine-piece Chrome series.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, index) => (
              <ProductCard key={product.id} product={product} delay={index * 0.06} />
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-6 text-[11px] text-ink/60">
            <span>All prices are MRP in INR.</span>
            <Link
              to="/collections"
              className="inline-flex min-h-11 items-center gap-2 font-semibold tracking-[0.14em] text-ink uppercase underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
            >
              View all products
              <IconArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
