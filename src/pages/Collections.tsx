import { Link } from 'react-router';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';
import { Reveal } from '@/components/motion/Reveal';
import { CategoryStack } from '@/components/sections/CategoryStack';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import SplitText from '@/components/ui/SplitText';
import {
  catalog,
  childCategories,
  formatPrice,
  rootCategories,
  seriesCategories,
} from '@/data/catalog';

export function Collections() {
  const roots = rootCategories();
  const rangeCount = catalog.categories.filter((category) => category.parent_id).length;

  return (
    <>
      <div className="wrap pt-14 pb-10 md:pt-20 md:pb-14">
        <Eyebrow>The catalogue</Eyebrow>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <SplitText
            text="Three collections, one line."
            tag="h1"
            className="display max-w-3xl text-5xl md:text-7xl"
            splitType="words"
            textAlign="left"
          />
          <div className="lg:pb-1">
            <p className="max-w-md text-sm leading-relaxed text-ink/65">
              Bath accessories, bathroom shelves and door hardware. Every series, finish, code and MRP below comes
              from the same catalogue.
            </p>
            <p className="code mt-4 text-[10px] tracking-[0.16em] text-ink/50 uppercase">
              {catalog.products.length} products · {rangeCount} series &amp; ranges · {seriesCategories().length} boxed
              sets
            </p>
          </div>
        </div>
      </div>

      <CategoryStack />

      <section className="border-t border-ink/10 py-16 md:py-24">
        <div className="wrap">
          <Reveal>
            <Eyebrow>Browse by series</Eyebrow>
            <h2 className="display mt-4 text-4xl md:text-5xl">The series and ranges.</h2>
          </Reveal>

          <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {roots.map((category, index) => (
              <Reveal key={category.id} delay={index * 0.06}>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/25 pb-3">
                  <h3 className="font-display text-2xl">{category.name}</h3>
                  <Link
                    to={`/collections/${category.id}`}
                    className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-ink/55 uppercase transition-colors hover:text-blue"
                  >
                    View all
                    <IconArrowUpRight size={12} />
                  </Link>
                </div>
                <ul className="mt-1">
                  {childCategories(category.id).map((child) => (
                    <li key={child.id}>
                      <Link
                        to={`/collections/${child.id}`}
                        className="group flex items-baseline justify-between gap-4 border-b border-ink/10 py-3 text-sm transition-colors hover:text-blue"
                      >
                        <span>{child.name}</span>
                        <span
                          className={`text-[10px] tracking-[0.12em] uppercase tabular-nums ${
                            child.set_offer ? 'text-blue' : 'text-ink/50'
                          }`}
                        >
                          {child.set_offer ? formatPrice(child.set_offer.price) : `${child.product_count ?? 0} products`}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-porcelain py-16 md:py-24">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>All products</Eyebrow>
              <h2 className="display mt-4 text-4xl md:text-5xl">The full catalogue.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              Search by name, code or finish, narrow by collection, and sort by MRP.
            </p>
          </Reveal>
          <CatalogExplorer products={catalog.products} showRangeFilter className="mt-10" />
        </div>
      </section>
    </>
  );
}
