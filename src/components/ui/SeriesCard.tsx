import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { categoryVisual, curatedCategoryImages, formatPrice, imageUrl, productsInBranch, type Category } from '@/data/catalog';
import { cn } from '@/lib/cn';

export function SeriesCard({
  category,
  delay = 0,
  className,
}: {
  category: Category;
  delay?: number;
  className?: string;
}) {
  const visual = curatedCategoryImages[category.id]
    ? { src: imageUrl(curatedCategoryImages[category.id]), alt: category.name, role: 'lifestyle' }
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
