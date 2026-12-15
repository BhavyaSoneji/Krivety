import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { HeroCarousel } from '@/components/sections/HeroCarousel';
import { ScrollStory } from '@/components/sections/ScrollStory';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import { ProductCard } from '@/components/ui/ProductCard';
import SplitText from '@/components/ui/SplitText';
import {
  catalog,
  categoryBanner,
  childCategories,
  finishSwatches,
  formatPrice,
  imageUrl,
  productsInBranch,
  rootCategories,
  setOffers,
  type Category,
} from '@/data/catalog';
import { cn } from '@/lib/cn';

const HARDWARE_IMAGE = imageUrl('images/cabinet-handles/k-1001/k-1001-all-01_large.webp');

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
        'group relative isolate block overflow-hidden bg-ink text-chalk focus-visible:outline-offset-[-4px]',
        className,
      )}
    >
      <img
        src={categoryBanner(category)}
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
  const finishes = finishSwatches();
  const offers = setOffers();
  const featuredIds = ['LUX-101', 'LUX-102', 'LUX-103'];
  const featured = catalog.products.filter((product) => featuredIds.includes(product.sku));
  const hardwareRanges = childCategories('door-hardware');

  const figures: [string, string][] = [
    [String(roots.length).padStart(2, '0'), 'Collections'],
    [String(rangeCount).padStart(2, '0'), 'Series & ranges'],
    [String(catalog.products.length), 'Products'],
    [String(finishes.length).padStart(2, '0'), 'Finishes'],
  ];

  return (
    <>
      <HeroCarousel />

      {/* STATEMENT */}
      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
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
              KRIVETY is a bath accessories and hardware brand from Rajkot, Gujarat. The range runs from soap dishes,
              dispensers and towel racks to shelves, cabinet handles and main door hardware.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65">
              Every piece is listed with its code, finish and MRP in INR.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button to="/collections">Explore the catalogue</Button>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 border-b border-ink/25 pb-1 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-ink"
              >
                Talk to us
                <IconArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="wrap mt-16 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-ink/10 pt-8 md:mt-20 md:grid-cols-4">
          {figures.map(([value, label], index) => (
            <Reveal key={label} delay={index * 0.05}>
              <p className="display text-4xl tabular-nums md:text-5xl">{value}</p>
              <p className="eyebrow-text mt-2.5">{label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COLLECTION INDEX */}
      <section className="wrap pb-20 md:pb-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Collections</Eyebrow>
            <h2 className="display mt-4 text-4xl md:text-5xl">Start with a collection.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/60">
            Bath accessories, bathroom shelves and door hardware — each opens into its series, finishes and products.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:gap-5 lg:grid-cols-12 lg:grid-rows-2">
          {roots.map((category, index) => (
            <Reveal
              key={category.id}
              delay={index * 0.06}
              className={cn(
                'h-full',
                index === 0 ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5',
              )}
            >
              <CollectionTile
                category={category}
                index={index}
                className={cn(
                  'h-full w-full',
                  index === 0
                    ? 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[640px]'
                    : 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[310px]',
                )}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* BOXED SETS */}
      <section data-surface="dark" className="bg-ink py-20 text-chalk md:py-28">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <Reveal>
              <Eyebrow className="text-chalk/55">Boxed sets</Eyebrow>
              <h2 className="display mt-4 max-w-xl text-4xl text-chalk md:text-6xl">
                Sets, priced alongside the series.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-md text-sm leading-relaxed text-chalk/65">
                Set offers supplied with {offers.length} series, each carrying its own name and MRP. Open a set to see
                the series it belongs to.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 border-t border-chalk/15">
            {offers.map(({ category, offer }, index) => (
              <Reveal key={category.id} delay={Math.min(index * 0.025, 0.2)}>
                <Link
                  to={`/collections/${category.id}`}
                  className="group grid grid-cols-[32px_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-chalk/15 py-4 transition-colors hover:text-sky md:grid-cols-[48px_1.05fr_0.9fr_auto_28px] md:py-5"
                >
                  <span className="code text-[10px] text-chalk/40">{String(index + 1).padStart(2, '0')}</span>
                  <span className="font-display text-xl leading-tight md:text-2xl">{offer.name}</span>
                  <span className="col-start-2 text-[10px] font-semibold tracking-[0.16em] text-chalk/45 uppercase md:col-start-3">
                    {category.name}
                  </span>
                  <span className="col-start-3 row-start-1 text-sm font-semibold tabular-nums md:col-start-4 md:row-start-auto">
                    {formatPrice(offer.price)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden justify-end opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:flex"
                  >
                    <IconArrowUpRight size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-[11px] text-chalk/45">All prices are MRP in INR.</p>
        </div>
      </section>

      {/* HOW TO BROWSE */}
      <ScrollStory />

      {/* SELECTED PIECES */}
      <section className="border-t border-ink/10 bg-porcelain py-20 md:py-28">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Selected pieces</Eyebrow>
              <h2 className="display mt-4 text-4xl md:text-5xl">From Luxe 304.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Three pieces from the nine-piece Chrome series, with code, finish and MRP shown as catalogued.
            </p>
          </Reveal>

          <div className="mt-11 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* HARDWARE BAND */}
      <section data-surface="dark" className="grid bg-ink text-chalk md:grid-cols-2">
        <div className="relative min-h-[320px] md:min-h-[620px]">
          <img
            src={HARDWARE_IMAGE}
            alt="KRIVETY cabinet handles on a warm stone surface"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 md:px-14 md:py-16 lg:px-20">
          <Eyebrow className="text-chalk/55">Door Hardware</Eyebrow>
          <h2 className="display mt-5 max-w-md text-4xl text-chalk md:text-5xl">
            Handles, knobs and the details between.
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-chalk/65">
            Cabinet handles, concealed handles, main door handles and knobs — with sizes, finishes and open MRP prices.
          </p>

          <ul className="mt-8 max-w-md border-t border-chalk/15">
            {hardwareRanges.map((range) => (
              <li key={range.id}>
                <Link
                  to={`/collections/${range.id}`}
                  className="flex items-baseline justify-between gap-4 border-b border-chalk/15 py-3 text-sm text-chalk/75 transition-colors hover:text-chalk"
                >
                  <span>{range.name}</span>
                  <span className="code text-[10px] tracking-[0.1em] text-chalk/45 uppercase">
                    {range.product_count ?? 0} products
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Button to="/collections/door-hardware" variant="light" className="mt-8 w-fit">
            Browse Door Hardware
          </Button>
        </div>
      </section>

      {/* FINISHES */}
      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>The palette</Eyebrow>
              <h2 className="display mt-4 max-w-xl text-4xl md:text-5xl">Twelve finishes, as catalogued.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Finish names follow the catalogue exactly. Availability and images vary by product.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {finishes.map(({ finish, image }, index) => (
              <Reveal key={finish} delay={Math.min(index * 0.03, 0.2)} className="text-center">
                <div className="specimen-frame mx-auto aspect-square w-full max-w-[132px] overflow-hidden rounded-full">
                  <img
                    src={image}
                    alt={`${finish} finish`}
                    loading="lazy"
                    className="h-full w-full scale-[1.65] object-cover"
                  />
                </div>
                <p className="mt-3.5 text-[10px] leading-tight font-semibold tracking-[0.14em] uppercase">{finish}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
