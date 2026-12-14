import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import SplitText from '@/components/ui/SplitText';
import { catalog, rootCategories } from '@/data/catalog';

export function Home() {
  const counts = catalog.catalog.counts;

  return (
    <>
      <section className="wrap pb-20 pt-12 md:pb-28 md:pt-16">
        <Reveal>
          <Eyebrow>304 stainless steel · Rajkot</Eyebrow>
          <h1 className="display mt-5 max-w-3xl text-6xl md:text-8xl">
            Everyday, <em className="text-blue">elevated.</em>
          </h1>
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-ink/60">
            Bath accessories, shelves, door hardware and more. Browse the catalogue by category, series and finish,
            with MRP prices shown openly.
          </p>
          <Link to="/collections" className="mt-8 inline-block border-b border-blue/40 pb-1 text-xs font-semibold tracking-[0.16em] uppercase text-blue">
            Explore the catalogue
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-ink/10 py-16">
        <div className="wrap grid gap-8 sm:grid-cols-4">
          {[
            [counts?.products ?? catalog.products.length, 'Products'],
            [counts?.variants ?? 0, 'Variants'],
            [counts?.categories ?? catalog.categories.length, 'Categories'],
            [counts?.images ?? 0, 'Images'],
          ].map(([value, label]) => (
            <div key={String(label)}>
              <p className="font-display text-4xl">{value}</p>
              <p className="eyebrow-text mt-2">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-16">
        <Eyebrow>The catalogue</Eyebrow>
        <SplitText
          text="Explore the catalogue."
          tag="h2"
          className="display mt-4 text-4xl md:text-5xl"
          splitType="words"
          textAlign="left"
          delay={40}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {rootCategories().map((category) => (
            <Link key={category.id} to={`/collections/${category.id}`} className="border-t border-ink/15 pt-4">
              <span className="font-display text-2xl">{category.name}</span>
              <span className="eyebrow-text mt-2 block">{category.product_count ?? 0} products</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
