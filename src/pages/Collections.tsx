import { Link } from 'react-router';
import { Eyebrow } from '@/components/ui/Eyebrow';
import SplitText from '@/components/ui/SplitText';
import { childCategories, rootCategories } from '@/data/catalog';

export function Collections() {
  return (
    <div className="wrap py-16 md:py-24">
      <Eyebrow>The catalogue</Eyebrow>
      <SplitText
        text="Collections."
        tag="h1"
        className="display mt-5 text-5xl md:text-7xl"
        splitType="words"
        textAlign="left"
      />
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/60">
        Choose a category, then a series. Names, codes, finishes and MRP prices are taken directly from the generated
        catalogue.
      </p>

      <div className="mt-14 space-y-14">
        {rootCategories().map((category) => (
          <section key={category.id}>
            <div className="flex items-baseline justify-between border-t border-ink/15 pt-5">
              <h2 className="font-display text-3xl md:text-4xl">
                <Link to={`/collections/${category.id}`}>{category.name}</Link>
              </h2>
              <span className="eyebrow-text">{category.product_count ?? 0} products</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {childCategories(category.id).map((child) => (
                <Link key={child.id} to={`/collections/${child.id}`} className="border border-ink/10 p-5 transition-colors hover:border-blue">
                  <span className="block font-display text-xl">{child.name}</span>
                  <span className="eyebrow-text mt-2 block">{child.product_count ?? 0} products</span>
                  {child.set_offer && (
                    <span className="mt-2 block text-xs text-blue">
                      {child.set_offer.name} · {child.set_offer.currency} {child.set_offer.price}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
