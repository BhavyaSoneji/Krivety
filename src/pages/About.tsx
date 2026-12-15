import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import SplitText from '@/components/ui/SplitText';
import {
  catalog,
  categoryBanner,
  finishSwatches,
  imageUrl,
  productsInBranch,
  rootCategories,
  setOffers,
} from '@/data/catalog';

const RANGE_IMAGE = imageUrl('images/cabinet-handles/k-1001/k-1001-all-01_large.webp');

export function About() {
  const roots = rootCategories();
  const rangeCount = catalog.categories.filter((category) => category.parent_id).length;
  const finishes = finishSwatches();
  const offers = setOffers();

  const figures: [string, string][] = [
    [String(catalog.products.length), 'Products'],
    [String(rangeCount).padStart(2, '0'), 'Series & ranges'],
    [String(finishes.length).padStart(2, '0'), 'Finishes'],
    [String(offers.length).padStart(2, '0'), 'Boxed sets'],
  ];

  return (
    <div>
      <div className="wrap pt-14 pb-16 md:pt-20 md:pb-24">
        <Eyebrow>The house</Eyebrow>
        <SplitText
          text="Bath accessories, considered."
          tag="h1"
          className="display mt-5 max-w-3xl text-5xl md:text-7xl"
          splitType="words"
          textAlign="left"
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="max-w-xl text-sm leading-relaxed text-ink/65 md:text-base">
              KRIVETY is a bath accessories and home hardware brand from Rajkot, Gujarat. The catalogue gathers the
              range in one place — bath accessories, bathroom shelves and door hardware — with names, finishes, codes
              and MRP prices shown openly.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-sm leading-relaxed text-ink/65 md:text-base">
              Shree Hari Enterprise is based in Rajkot 360022. For stock, finishes, dealer pricing or the full
              catalogue, call{' '}
              <a
                href="tel:+918000145004"
                className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                +91 80001 45004
              </a>{' '}
              or visit{' '}
              <a
                href="https://www.krivetyhardware.com"
                className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                krivetyhardware.com
              </a>
              .
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-ink/10 pt-8 md:mt-16 md:grid-cols-4">
          {figures.map(([value, label], index) => (
            <Reveal key={label} delay={index * 0.05}>
              <p className="display text-4xl tabular-nums md:text-5xl">{value}</p>
              <p className="eyebrow-text mt-2.5">{label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <section className="border-t border-ink/10 bg-porcelain py-16 md:py-24">
        <div className="wrap grid gap-0 overflow-hidden lg:grid-cols-2">
          <Reveal className="min-h-[320px]">
            <img
              src={RANGE_IMAGE}
              alt="KRIVETY cabinet handles on a warm stone surface"
              className="h-full min-h-[320px] w-full object-cover lg:min-h-[560px]"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-center border border-ink/10 bg-chalk p-7 md:p-12 lg:border-l-0">
            <Eyebrow>What we make</Eyebrow>
            <h2 className="display mt-4 max-w-md text-4xl md:text-5xl">Three collections, one standard of detail.</h2>

            <ul className="mt-8 border-t border-ink/10">
              {roots.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/collections/${category.id}`}
                    className="group flex items-center justify-between gap-4 border-b border-ink/10 py-4 transition-colors hover:text-blue"
                  >
                    <span className="font-display text-2xl">{category.name}</span>
                    <span className="flex items-center gap-4">
                      <span className="code text-[10px] tracking-[0.12em] text-ink/45 uppercase">
                        {productsInBranch(category.id).length} products
                      </span>
                      <IconArrowUpRight
                        size={16}
                        className="text-ink/40 transition-colors group-hover:text-blue"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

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
      </section>

      <section className="wrap py-16 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Where to find us</Eyebrow>
            <h2 className="display mt-4 text-4xl md:text-5xl">Shree Hari Enterprise, Rajkot.</h2>
          </div>
          <div className="max-w-sm text-sm leading-relaxed text-ink/65">
            <address className="not-italic">
              Rajkot 360022
              <br />
              Gujarat, India
            </address>
            <a
              href="tel:+918000145004"
              className="mt-3 block font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              +91 80001 45004
            </a>
          </div>
        </Reveal>
        <div className="mt-10 overflow-hidden">
          <img
            src={categoryBanner(roots[0])}
            alt="Luxe 304 bath accessories arranged on dark stone"
            className="specimen-frame aspect-[16/9] w-full object-cover md:aspect-[21/7]"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
