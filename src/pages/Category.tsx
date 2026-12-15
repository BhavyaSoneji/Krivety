import { Link, useParams } from 'react-router';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import { ProductCard } from '@/components/ui/ProductCard';
import SplitText from '@/components/ui/SplitText';
import {
  ancestorCategories,
  categoryBanner,
  categoryFinishes,
  categorySizes,
  childCategories,
  formatPrice,
  getCategory,
  productsInBranch,
} from '@/data/catalog';

export function Category() {
  const { categoryId = '' } = useParams();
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
  const sizes = categorySizes(category.id);

  return (
    <div>
      <div className="wrap pt-10 pb-14 md:pt-14 md:pb-20">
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

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>{isRoot ? 'Collection' : category.code_prefix ? `${category.code_prefix} series` : 'Series'}</Eyebrow>
            <SplitText
              text={category.name}
              tag="h1"
              className="display mt-4 text-5xl md:text-7xl"
              splitType="words"
              textAlign="left"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink/65 lg:pb-1">
            {isRoot
              ? `${children.length} ${children.length === 1 ? 'series' : 'series and ranges'}, ${products.length} products in all. Names, finishes and MRP prices are shown as catalogued.`
              : `${products.length} ${products.length === 1 ? 'product' : 'products'} in this series, with codes, options and MRP prices shown as catalogued.`}
          </p>
        </div>

        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink/10 pt-6 text-sm">
          <div>
            <dt className="eyebrow-text">Products</dt>
            <dd className="mt-1.5 font-medium tabular-nums">{products.length}</dd>
          </div>
          {finishes.length > 0 && (
            <div>
              <dt className="eyebrow-text">Finishes</dt>
              <dd className="mt-1.5">{finishes.join(' · ')}</dd>
            </div>
          )}
          {sizes.length > 0 && (
            <div>
              <dt className="eyebrow-text">Sizes</dt>
              <dd className="mt-1.5">{sizes.join(' · ')}</dd>
            </div>
          )}
        </dl>

        {isRoot && (
          <Reveal className="mt-10 overflow-hidden">
            <img
              src={categoryBanner(category)}
              alt={`${category.name} — catalogue photography`}
              className="specimen-frame aspect-[16/9] w-full object-cover md:aspect-[21/8]"
            />
          </Reveal>
        )}

        {category.set_offer && (
          <Reveal className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-6 border-y border-ink/15 py-6">
              <div>
                <p className="eyebrow-text text-blue">Boxed set</p>
                <h2 className="display mt-2 text-3xl md:text-4xl">{category.set_offer.name}</h2>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <div className="text-right">
                  <p className="eyebrow-text">Set MRP</p>
                  <p className="mt-1.5 text-lg font-semibold tabular-nums">{formatPrice(category.set_offer.price)}</p>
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
        <section className="wrap pb-14 md:pb-20">
          <Reveal>
            <Eyebrow>Series &amp; ranges</Eyebrow>
            <h2 className="display mt-4 text-3xl md:text-4xl">Inside {category.name.toLowerCase()}.</h2>
          </Reveal>
          <div className="mt-8 grid gap-x-8 gap-y-0 border-t border-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((child, index) => (
              <Reveal key={child.id} delay={Math.min(index * 0.03, 0.18)}>
                <Link
                  to={`/collections/${child.id}`}
                  className="group flex items-baseline justify-between gap-4 border-b border-ink/10 py-4 text-sm transition-colors hover:text-blue"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="code text-[10px] text-ink/40">{String(index + 1).padStart(2, '0')}</span>
                    <span className="font-medium">{child.name}</span>
                  </span>
                  <span
                    className={`text-[10px] tracking-[0.12em] uppercase tabular-nums ${
                      child.set_offer ? 'text-blue' : 'text-ink/50'
                    }`}
                  >
                    {child.set_offer ? formatPrice(child.set_offer.price) : `${child.product_count ?? 0} products`}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="wrap pb-20 md:pb-28">
        {isRoot ? (
          <CatalogExplorer products={products} />
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-4">
              <h2 className="display text-3xl md:text-4xl">Products in this series</h2>
              <p className="eyebrow-text">{products.length} products</p>
            </div>
            <div className="mt-9 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} delay={(index % 4) * 0.04} />
              ))}
            </div>

            {parent && (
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
