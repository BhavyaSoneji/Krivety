import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { categoryImage, childCategories, imageUrl, rootCategories } from '@/data/catalog';

function StackCard({
  category,
  index,
  total,
  progress,
}: {
  category: ReturnType<typeof rootCategories>[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index - 1) * 0.035]);
  const children = childCategories(category.id);
  const image =
    category.id === 'bathroom-accessories'
      ? imageUrl('images/categories/luxe-304-series/banner-01_large.webp')
      : categoryImage(category, 'large');

  return (
    <motion.article
      className="stack-card"
      style={
        {
          '--i': index,
          '--z': index + 1,
          scale: reduceMotion ? 1 : scale,
        } as CSSProperties
      }
    >
      <img src={image} alt={category.name} className="stack-card__img" loading="lazy" />
      <span className="stack-card__scrim" aria-hidden="true" />
      <div className="stack-card__top">
        <span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <span>{category.product_count ?? 0} products</span>
      </div>
      <div className="stack-card__bottom">
        <div>
          <h2 className="font-display text-4xl leading-none md:text-6xl">{category.name}</h2>
          <p className="mt-3 text-sm text-chalk/75">
            {children.length} {children.length === 1 ? 'series' : 'series'}
          </p>
        </div>
        <Link to={`/collections/${category.id}`} className="stack-card__arrow" aria-label={`Browse ${category.name}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </Link>
      </div>
    </motion.article>
  );
}

export function CategoryStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const categories = rootCategories();

  return (
    <div ref={ref} className="stack-section">
      {categories.map((category, index) => (
        <StackCard
          key={category.id}
          category={category}
          index={index}
          total={categories.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
