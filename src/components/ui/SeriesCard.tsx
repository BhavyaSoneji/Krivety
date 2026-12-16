import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { categoryVisual, formatPrice, imageUrl, productsInBranch, type Category } from '@/data/catalog';
import { cn } from '@/lib/cn';

const singleSeriesImages: Record<string, string> = {
  'eco-series': 'eco-series-editorial.png',
  'kia-series': 'kia-series-editorial.png',
  'shelf-light-series': 'images/shelf-light-series/slk-007/slk-007-all-05_large.webp',
  'shelf-plate-series': 'images/shelf-plate-series/spk-003/spk-003-all-02_large.webp',
  'shelf-titan-series': 'images/shelf-titan-series/stk-017/stk-017-all-03_large.webp',
  'cabinet-handles': 'images/cabinet-handles/k-1003/k-1003-all-01_large.webp',
  'concealed-handles': 'images/concealed-handles/k-3002/k-3002-all-01_large.webp',
  'main-door-handles': 'images/main-door-handles/k-4005/k-4005-all-01_large.webp',
  knobs: 'images/knobs/k-5002/k-5002-all-01_large.webp',
};

export function SeriesCard({
  category,
  delay = 0,
  className,
}: {
  category: Category;
  delay?: number;
  className?: string;
}) {
  const visual = singleSeriesImages[category.id]
    ? { src: imageUrl(singleSeriesImages[category.id]), alt: category.name, role: 'lifestyle' }
    : categoryVisual(category, 'medium');
  const count = productsInBranch(category.id).length;

  return (
    <Reveal delay={delay} className={cn('h-full', className)}>
      <Link to={`/collections/${category.id}`} className="group flex h-full flex-col">
        <div className="relative aspect-[31/40] overflow-hidden rounded-xl bg-porcelain">
          <img
            src={visual.src}
            alt={visual.alt}
            loading="lazy"
            className={cn(
              'h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.03]',
              visual.role === 'cover' || visual.role === 'lifestyle'
                ? 'object-cover'
                : 'object-contain p-7 sm:p-9',
            )}
          />
          {category.set_offer && (
            <span className="absolute top-3 left-3 rounded-full bg-ink/85 px-3 py-1 text-[9px] font-semibold tracking-[0.12em] text-chalk uppercase backdrop-blur-sm">
              Set {formatPrice(category.set_offer.price)}
            </span>
          )}
        </div>
        <div className="mt-3">
          <h3 className="text-lg font-medium leading-tight tracking-[-.025em] sm:text-xl md:text-2xl">{category.name}</h3>
          <p className="mt-1 text-xs text-ink/55">
            {count} {count === 1 ? 'product' : 'products'}
          </p>
        </div>
      </Link>
    </Reveal>
  );
}
