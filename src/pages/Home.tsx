import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { ScrollStory } from '@/components/sections/ScrollStory';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ProductCard } from '@/components/ui/ProductCard';
import SplitText from '@/components/ui/SplitText';
import {
  catalog,
  finishValues,
  formatPrice,
  getCategory,
  imageUrl,
  rootCategories,
  seriesCategories,
} from '@/data/catalog';

const HERO_IMAGE = imageUrl('images/categories/luxe-304-series/banner-01_large.webp');
const HARDWARE_IMAGE = imageUrl('images/cabinet-handles/k-1001/k-1001-all-01_large.webp');

const swatches: Record<string, string> = {
  Chrome: 'linear-gradient(145deg,#f3f4f5,#c8ced3 24%,#f7f8f9 42%,#aeb6bc 62%,#e6e9ec 82%,#b8c0c6)',
  Black: 'linear-gradient(145deg,#41464a,#1b1f23 38%,#2e3337 60%,#101316 84%,#262b2f)',
  Gold: 'linear-gradient(145deg,#eeddaf,#cfae6c 30%,#f6e8c2 52%,#b1904f 78%,#e3ca92)',
  'Rose Gold': 'linear-gradient(145deg,#f0d4c5,#cf9f88 32%,#f7e2d6 54%,#b37f69 80%,#e4bfab)',
  'Antique Brass Gold': 'linear-gradient(145deg,#c2ac86,#8a7a62 40%,#d6c2a1 68%,#7a6b54)',
  Silver: 'linear-gradient(145deg,#f4f5f6,#d3d8dc 30%,#f7f8f9 55%,#aeb6bc)',
  Green: 'linear-gradient(145deg,#9aa79a,#667767 40%,#b8c4b7 65%,#556355)',
  'Alloy Green': 'linear-gradient(145deg,#9aa79a,#667767 40%,#b8c4b7 65%,#556355)',
  PVD: 'linear-gradient(145deg,#d8c9b2,#a08f77 45%,#e7dccb 70%,#8d7d68)',
  'PVD Black': 'linear-gradient(145deg,#3a3f43,#15181b 55%,#2c3135)',
  Standard: 'linear-gradient(145deg,#e8e9ea,#b9bfc4 50%,#f0f1f2)',
  Silk: 'linear-gradient(145deg,#eee7dd,#cbb9a4 50%,#f6efe6)',
};

export function Home() {
  const counts = catalog.catalog.counts;
  const featuredIds = ['LUX-101', 'LUX-102', 'LUX-103'];
  const featured = catalog.products.filter((product) => featuredIds.includes(product.sku));
  const hardwareCategory = getCategory('cabinet-handles');

  return (
    <>
      {/* HERO */}
      <section className="wrap pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="grid items-end gap-10 lg:grid-cols-[7fr_4.6fr] lg:gap-16">
          <Reveal>
            <img
              src={HERO_IMAGE}
              alt="Luxe 304 bath accessories arranged on a dark stone surface"
              className="h-[clamp(360px,62vh,680px)] w-full object-cover"
            />
            <div className="mt-3 flex justify-between gap-4 text-[9.5px] font-semibold tracking-[0.2em] uppercase text-ink/60">
              <span>Luxe 304 · bath accessories</span>
              <span>01 / 03</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Eyebrow>304 stainless steel · Rajkot</Eyebrow>
            <h1 className="display mt-5 text-6xl leading-[0.9] md:text-8xl">
              Everyday, <em className="text-blue">elevated.</em>
            </h1>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-ink/60">
              Bath accessories, shelves, door hardware and more. Browse by category, series and finish, with MRP prices
              shown openly.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button to="/collections">Explore the catalogue</Button>
              <Link to="/contact" className="border-b border-ink/15 pb-1 text-[11px] font-semibold tracking-[0.16em] uppercase">
                Talk to us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="border-t border-ink/10 py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[7fr_4.2fr]">
          <Reveal>
            <Eyebrow>The house</Eyebrow>
            <SplitText
              text="A considered line for the rooms you use most."
              tag="h2"
              className="display mt-5 max-w-2xl text-4xl md:text-6xl"
              splitType="words"
              textAlign="left"
            />
            <span className="mt-7 block h-0.5 w-18 bg-blue" aria-hidden="true" />
          </Reveal>
          <Reveal delay={0.08} className="self-end">
            <p className="text-sm leading-relaxed text-ink/60">
              KRIVETY is a bath accessories and hardware brand in Rajkot. The generated catalogue carries twelve
              series, shelf ranges, handles and more — each with the names, finishes and MRP prices supplied in the
              source files.
            </p>
          </Reveal>
        </div>
        <div className="wrap mt-14 grid grid-cols-2 gap-y-8 border-t border-ink/10 pt-8 md:grid-cols-4">
          {[
            [counts?.products ?? catalog.products.length, 'Products'],
            [counts?.variants ?? 0, 'Variants'],
            [counts?.categories ?? catalog.categories.length, 'Categories'],
            [counts?.images ?? 0, 'Images'],
          ].map(([value, label]) => (
            <div key={String(label)}>
              <p className="font-display text-4xl md:text-5xl">{value}</p>
              <p className="eyebrow-text mt-2">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORY INDEX */}
      <section className="wrap py-20 md:py-28">
        <Reveal>
          <Eyebrow>The catalogue</Eyebrow>
          <SplitText
            text="Explore the catalogue."
            tag="h2"
            className="display mt-4 text-4xl md:text-5xl"
            splitType="words"
            textAlign="left"
          />
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/60">
            Choose a root category, then a series. Counts and set offers come straight from the generated catalogue.
          </p>
        </Reveal>
        <div className="mt-12 border-b border-ink/10">
          {rootCategories().map((category, index) => (
            <Reveal key={category.id} delay={index * 0.05}>
              <Link
                to={`/collections/${category.id}`}
                className="group grid grid-cols-[48px_1fr_120px] items-center gap-4 border-t border-ink/10 py-7 transition-colors hover:text-blue md:grid-cols-[64px_1fr_170px_28px]"
              >
                <span className="text-[10px] font-semibold tracking-[0.2em] text-ink/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-3xl leading-none md:text-4xl">{category.name}</span>
                <span className="hidden text-right text-[10px] font-semibold tracking-[0.16em] uppercase text-ink/60 md:block">
                  {category.product_count ?? 0} products
                </span>
                <span className="hidden justify-self-end md:block" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          {seriesCategories().map((series) => (
            <Link
              key={series.id}
              to={`/collections/${series.id}`}
              className="border border-ink/15 px-4 py-2 text-xs transition-colors hover:border-blue hover:text-blue"
            >
              {series.name}
              {series.set_offer && (
                <span className="ml-2 text-ink/50">{formatPrice(series.set_offer.price ?? null)}</span>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* SCROLL STORY */}
      <ScrollStory />

      {/* SELECTED PIECES */}
      <section className="bg-porcelain py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <Eyebrow>Selected pieces</Eyebrow>
            <SplitText
              text="From Luxe 304."
              tag="h2"
              className="display mt-4 text-4xl md:text-5xl"
              splitType="words"
              textAlign="left"
            />
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/60">
              Three pieces from the catalogue, with the names, codes and MRP prices as supplied.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-6 text-[11px] text-ink/60">
            <span>All prices are MRP in INR.</span>
            <Link to="/collections" className="text-blue underline underline-offset-4">View all products</Link>
          </div>
        </div>
      </section>

      {/* HARDWARE BAND */}
      <section className="grid bg-ink text-chalk md:grid-cols-[7fr_5fr]">
        <img src={HARDWARE_IMAGE} alt="KRIVETY cabinet handles photographed on a warm surface" className="h-full min-h-[320px] w-full object-cover" loading="lazy" />
        <div className="flex flex-col justify-center p-8 md:p-16">
          <Eyebrow className="text-chalk/70">The second line</Eyebrow>
          <h2 className="display mt-5 max-w-xs text-4xl md:text-5xl">Door &amp; cabinet hardware.</h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-chalk/70">
            Cabinet handles, concealed handles, main door handles and knobs — with names and prices from the generated
            catalogue.
          </p>
          <p className="mt-5 text-xs text-chalk/60">
            {hardwareCategory?.product_count ?? 0} products in Cabinet Handles.
          </p>
          <Button to="/collections/cabinet-handles" className="mt-8 w-fit border-chalk/40 text-chalk hover:bg-chalk hover:text-ink">
            Browse hardware
          </Button>
        </div>
      </section>

      {/* FINISHES */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <Eyebrow>The palette</Eyebrow>
          <SplitText
            text="Finishes in the catalogue."
            tag="h2"
            className="display mt-4 text-4xl md:text-5xl"
            splitType="words"
            textAlign="left"
          />
          <div className="mt-12 grid grid-cols-3 gap-8 sm:grid-cols-6 lg:grid-cols-12">
            {finishValues().map((finish) => (
              <div key={finish} className="text-center">
                <div
                  className="mx-auto aspect-square w-full max-w-20 rounded-full shadow-[inset_0_0_0_1px_rgba(11,26,38,0.12)]"
                  style={{ background: swatches[finish] ?? 'linear-gradient(145deg,#e8e9ea,#b9bfc4)' }}
                  role="img"
                  aria-label={`${finish} finish`}
                />
                <p className="mt-3 text-[10px] font-semibold tracking-[0.12em] uppercase leading-tight">{finish}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-xl text-[11px] leading-relaxed text-ink/60">
            Finish names are taken from the generated catalogue. Availability and images vary by product.
          </p>
        </div>
      </section>
    </>
  );
}
