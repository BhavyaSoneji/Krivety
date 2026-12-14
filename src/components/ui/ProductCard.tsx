import { Link } from 'react-router';
import { BlurFade } from '@/components/ui/BlurFade';
import {
  formatPrice,
  priceRange,
  primaryImage,
  type Product,
} from '@/data/catalog';
import { cn } from '@/lib/cn';

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const range = priceRange(product);
  const price = range ? formatPrice(range.min) : null;

  return (
    <BlurFade inView delay={0.04} duration={0.6} className="h-full">
      <Link
        to={`/products/${product.slug}`}
        className={cn('group flex h-full flex-col', className)}
      >
      <div className="aspect-[4/3] w-full overflow-hidden bg-tile">
        <img
          src={primaryImage(product, 'medium')}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain p-6 transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow-text text-[9px]">{product.category_path}</p>
          <h3 className="mt-1 font-display text-xl leading-tight">{product.name}</h3>
        </div>
        {price && <span className="mt-5 text-xs tabular-nums">{price}</span>}
      </div>
      </Link>
    </BlurFade>
  );
}
