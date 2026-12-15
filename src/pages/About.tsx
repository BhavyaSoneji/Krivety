import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import SplitText from '@/components/ui/SplitText';
import {
  catalog,
  categoryHeroVisual,
  finishValues,
  productsInBranch,
  rootCategories,
  setOffers,
} from '@/data/catalog';

export function About() {
  const roots = rootCategories();
  const rangeCount = catalog.categories.filter((category) => category.parent_id).length;
  const offers = setOffers();
  const heroVisual = categoryHeroVisual(roots[0], 'large');

  const figures: [string, string][] = [
    [String(catalog.products.length), 'Products'],
    [String(rangeCount).padStart(2, '0'), 'Series & ranges'],
    [String(finishValues().length).padStart(2, '0'), 'Finishes'],
    [String(offers.length).padStart(2, '0'), 'Boxed sets'],
  ];

  return (
    <div>
      <div className="wrap pt-14 pb-12 md:pt-20 md:pb-16">
        <Eyebrow>The house</Eyebrow>
        <SplitText
          text="Bath accessories, considered."
          tag="h1"
          className="display mt-5 max-w-3xl text-5xl md:text-7xl"
          splitType="words"
          textAlign="left"
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <p className="max-w-xl text-sm leading-relaxed text-ink/65 md:text-base">
              KRIVETY is a bath accessories and home hardware brand from Rajkot, Gujarat. The catalogue gathers bath
              accessories, bathroom shelves and door hardware in one place, with names, finishes, codes and MRP prices
              shown openly.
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
              </a>
              .
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/10 pt-8 md:mt-14 md:grid-cols-4">
          {figures.map(([value, label], index) => (
            <Reveal key={label} delay={index * 0.05}>
              <p className="display text-4xl tabular-nums md:text-5xl">{value}</p>
              <p className="eyebrow-text mt-2.5">{label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <section className="border-t border-ink/10 bg-porcelain py-16 md:py-24">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>What we make</Eyebrow>
              <h2 className="display mt-3 text-3xl md:text-4xl">Three collections, one standard of detail.</h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
            >
              Talk to us
              <IconArrowUpRight size={14} />
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
            {roots.map((category, index) => {
              const visual = categoryHeroVisual(category, 'medium');
              const count = productsInBranch(category.id).length;
              return (
                <Reveal key={category.id} delay={index * 0.05} className="h-full">
                  <Link to={`/collections/${category.id}`} className="group flex h-full flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink/10 bg-porcelain">
                      <img
                        src={visual.src}
                        alt={visual.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.035]"
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl leading-tight md:text-[1.65rem]">{category.name}</h3>
                      <span className="shrink-0 text-[10px] font-semibold tracking-[0.14em] text-ink/45 uppercase">
                        {count} products
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Button to="/collections">Explore the catalogue</Button>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <Reveal className="grid gap-0 overflow-hidden rounded-3xl border border-ink/10 bg-porcelain lg:grid-cols-2">
          <img
            src={heroVisual.src}
            alt={heroVisual.alt}
            className="h-full min-h-[260px] w-full object-cover lg:min-h-[420px]"
            loading="lazy"
          />
          <div className="flex flex-col justify-center p-7 md:p-12">
            <Eyebrow>Where to find us</Eyebrow>
            <h2 className="display mt-3 text-3xl md:text-4xl">Shree Hari Enterprise, Rajkot.</h2>
            <address className="mt-5 text-sm leading-relaxed text-ink/65 not-italic">
              Rajkot 360022
              <br />
              Gujarat, India
            </address>
            <div className="mt-5 flex flex-col gap-1.5 text-sm">
              <a
                href="tel:+918000145004"
                className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                +91 80001 45004
              </a>
              <a
                href="https://www.krivetyhardware.com"
                className="text-ink/65 underline decoration-ink/20 underline-offset-4 hover:text-ink hover:decoration-ink"
              >
                krivetyhardware.com
              </a>
            </div>
            <div className="mt-7">
              <Button to="/contact">Contact KRIVETY</Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
