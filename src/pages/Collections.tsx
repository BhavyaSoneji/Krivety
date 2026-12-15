import { Link } from 'react-router';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';
import { Reveal } from '@/components/motion/Reveal';
import { CategoryStack } from '@/components/sections/CategoryStack';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import { SeriesCard } from '@/components/ui/SeriesCard';
import SplitText from '@/components/ui/SplitText';
import { catalog, childCategories, rootCategories, seriesCategories } from '@/data/catalog';

export function Collections() {
  const roots = rootCategories();
  const rangeCount = catalog.categories.filter((category) => category.parent_id).length;

  return (
    <>
      <div className="wrap pt-14 pb-10 md:pt-20 md:pb-14">
        <Eyebrow>The catalogue</Eyebrow>
        <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <SplitText
            text="Three collections, one line."
            tag="h1"
            className="display max-w-3xl text-5xl md:text-7xl"
            splitType="words"
            textAlign="left"
          />
          <div className="lg:pb-1">
            <p className="max-w-md text-sm leading-relaxed text-ink/65">
              Bath accessories, bathroom shelves and door hardware.
            </p>
            <p className="code mt-3 text-[10px] tracking-[0.16em] text-ink/50 uppercase">
              {catalog.products.length} products · {rangeCount} series &amp; ranges · {seriesCategories().length} boxed
              sets
            </p>
          </div>
        </div>
      </div>

      <CategoryStack />

      <section className="border-t border-ink/10 py-16 md:py-24">
        <div className="wrap space-y-14 md:space-y-20">
          {roots.map((category, rootIndex) => (
            <div key={category.id}>
              <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-4">
                <div>
                  <p className="eyebrow-text">
                    {String(rootIndex + 1).padStart(2, '0')} · Series &amp; ranges
                  </p>
                  <h2 className="display mt-2 text-3xl md:text-4xl">{category.name}</h2>
                </div>
                <Link
                  to={`/collections/${category.id}`}
                  className="inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
                >
                  View collection
                  <IconArrowUpRight size={14} />
                </Link>
              </Reveal>

              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
                {childCategories(category.id).map((child, index) => (
                  <SeriesCard key={child.id} category={child} delay={Math.min(index * 0.03, 0.15)} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/10 bg-porcelain py-16 md:py-24">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>All products</Eyebrow>
              <h2 className="display mt-4 text-3xl md:text-4xl">The full catalogue.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Search by name, code or finish, narrow by collection, and sort by MRP.
            </p>
          </Reveal>
          <CatalogExplorer products={catalog.products} showRangeFilter className="mt-9" />
        </div>
      </section>
    </>
  );
}
