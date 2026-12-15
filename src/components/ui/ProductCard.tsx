import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { IconArrowUpRight } from '@/components/ui/Icons';
import {
  priceLabel,
  primaryImage,
  productFinishes,
  type Product,
} from '@/data/catalog';
import { cn } from '@/lib/cn';

export function ProductCard({
  product,
  className,
  delay = 0,
}: {
  product: Product;
  className?: string;
  delay?: number;
}) {
  const finishes = productFinishes(product);
  const price = priceLabel(product);
  const first = product.images?.find((image) => image.url === product.primary_image) ?? product.images?.[0];
  const isLifestyle = first?.role === 'lifestyle';

  return (
    <Reveal delay={delay} className={cn('h-full', className)}>
      <Link to={`/products/${product.slug}`} className="group flex h-full flex-col">
        <div className="specimen-frame relative aspect-square overflow-hidden">
          <img
            src={primaryImage(product, 'medium')}
            alt={product.name}
            loading="lazy"
            className={cn(
              'h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.045]',
              isLifestyle ? 'object-cover' : 'object-contain p-6 md:p-8',
            )}
          />
          <span className="code absolute left-3 top-3 bg-chalk/92 px-2 py-1 text-[9px] tracking-[0.12em] uppercase text-ink/75">
            {product.sku}
          </span>
          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-ink/10 bg-chalk/90 text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            <IconArrowUpRight size={15} />
          </span>
        </div>

        <div className="mt-3.5 flex flex-1 flex-col">
          <p className="eyebrow-text text-[9px] tracking-[0.16em]">
            {finishes.length > 0 ? finishes.join(' / ') : product.product_type}
          </p>
          <h3 className="mt-1.5 font-display text-[1.35rem] leading-[1.05] md:text-2xl">{product.name}</h3>
          <div className="mt-auto pt-3.5">
            <div className="flex items-baseline justify-between gap-3 border-t border-ink/10 pt-2.5">
              <span className="eyebrow-text text-[9px]">MRP</span>
              <span className="text-[13px] font-semibold tabular-nums">{price}</span>
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
