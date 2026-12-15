import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { IconArrowUpRight } from '@/components/ui/Icons';
import {
  categoryBanner,
  childCategories,
  productsInBranch,
  rootCategories,
  type Category,
} from '@/data/catalog';

function StackCard({
  category,
  index,
  total,
  progress,
}: {
  category: Category;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index - 1) * 0.035]);
  const children = childCategories(category.id);
  const count = productsInBranch(category.id).length;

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
      <Link
        to={`/collections/${category.id}`}
        className="absolute inset-0 z-10 flex flex-col justify-between p-0 focus-visible:outline-offset-[-4px]"
        aria-label={`Browse ${category.name} — ${count} products`}
      >
        <img src={categoryBanner(category)} alt="" className="stack-card__img" loading="lazy" />
        <span className="stack-card__scrim" aria-hidden="true" />

        <div className="stack-card__top pointer-events-none">
          <span>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span>{count} products</span>
        </div>

        <div className="stack-card__bottom pointer-events-none">
          <div>
            <h2 className="display text-4xl leading-none md:text-6xl">{category.name}</h2>
            <p className="mt-3 text-[11px] font-medium tracking-[0.16em] text-chalk/70 uppercase">
              {children.length} {children.length === 1 ? 'range' : 'ranges'}
            </p>
          </div>
          <span className="stack-card__arrow" aria-hidden="true">
            <IconArrowUpRight size={20} />
          </span>
        </div>
      </Link>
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
