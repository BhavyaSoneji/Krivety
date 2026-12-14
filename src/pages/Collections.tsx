import { Link } from 'react-router';
import { CategoryStack } from '@/components/sections/CategoryStack';
import { Eyebrow } from '@/components/ui/Eyebrow';
import SplitText from '@/components/ui/SplitText';
import {
  catalog,
  childCategories,
  formatPrice,
  rootCategories,
  seriesCategories,
} from '@/data/catalog';

export function Collections() {
  return (
    <>
      <div className="wrap pb-10 pt-16 md:pb-14 md:pt-20">
        <Eyebrow>The catalogue</Eyebrow>
        <SplitText
          text="Collections."
          tag="h1"
          className="display mt-5 text-5xl md:text-7xl"
          splitType="words"
          textAlign="left"
        />
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-xl text-sm leading-relaxed text-ink/60">
            Three root categories, then the series inside them. Names, counts and set offers are taken directly from
            the generated catalogue.
          </p>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-ink/60">
            {catalog.products.length} products · {seriesCategories().length} series with set offers
          </p>
        </div>
      </div>

      <CategoryStack />

      <section className="wrap py-20 md:py-28">
        <Eyebrow>Browse by series</Eyebrow>
        <h2 className="display mt-4 text-4xl md:text-5xl">The series.</h2>
        <div className="mt-10 grid gap-x-8 gap-y-4 border-t border-ink/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {rootCategories().map((category) => (
            <div key={category.id}>
              <h3 className="font-display text-2xl">{category.name}</h3>
              <ul className="mt-3 space-y-2">
                {childCategories(category.id).map((child) => (
                  <li key={child.id} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2">
                    <Link to={`/collections/${child.id}`} className="text-sm transition-colors hover:text-blue">
                      {child.name}
                    </Link>
                    <span className="text-[10px] tracking-[0.14em] uppercase text-ink/60">
                      {child.set_offer ? formatPrice(child.set_offer.price ?? null) : `${child.product_count ?? 0} items`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
