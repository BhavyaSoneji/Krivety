import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { FinishSwatch } from '@/components/ui/FinishSwatch';
import { IconArrowUpRight } from '@/components/ui/Icons';
import {
  defaultFinishOption,
  priceLabel,
  primaryImage,
  productFinishOptions,
  type Product,
} from '@/data/catalog';
import { cn } from '@/lib/cn';

export function ProductCard({
  product,
  className,
  delay = 0,
  preferredFinish,
}: {
  product: Product;
  className?: string;
  delay?: number;
  preferredFinish?: string | null;
}) {
  const finishOptions = productFinishOptions(product);
  const defaultOption = defaultFinishOption(product);
  const [selectedFinish, setSelectedFinish] = useState<string | null>(null);
  useEffect(() => { setSelectedFinish(null); }, [preferredFinish]);
  const selected = finishOptions.find((option) => option.finish === (selectedFinish ?? preferredFinish)) ?? defaultOption ?? finishOptions[0];

  const primaryEntry = product.images?.find((image) => image.url === product.primary_image) ?? product.images?.[0];
  const media = selected
    ? { src: selected.medium, role: selected.role, alt: selected.alt }
    : { src: primaryImage(product, 'medium'), role: primaryEntry?.role ?? 'product', alt: product.name };
  const isLifestyle = media.role === 'lifestyle';
  const missingFinishImage = Boolean(selected && !selected.imageAvailable);
  const price = priceLabel(product);

  return (
    <Reveal delay={delay} className={cn('h-full', className)}>
      <article className="group flex h-full flex-col">
        <div className="relative overflow-hidden rounded-xl bg-porcelain">
          <Link
            to={`/products/${product.slug}`}
            className="block aspect-square focus-visible:outline-offset-[-4px]"
            aria-label={product.name}
          >
            <img
              key={media.src}
              src={media.src}
              alt={media.alt}
              loading="lazy"
              className={cn(
                'media-fade h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]',
                isLifestyle ? 'object-cover' : 'object-contain p-3 sm:p-6 md:p-8',
              )}
            />
          </Link>
          <span className="code pointer-events-none absolute top-2 left-2 rounded-full bg-chalk/92 px-2 py-1 text-[8px] tracking-[0.08em] text-ink/70 uppercase backdrop-blur-sm sm:top-3 sm:left-3 sm:px-2.5 sm:text-[9px] sm:tracking-[0.12em]">
            {product.sku}
          </span>
          {missingFinishImage && (
            <span className="pointer-events-none absolute right-2 bottom-2 left-2 rounded-full bg-chalk/92 px-2 py-1 text-center text-[8px] font-semibold leading-tight tracking-[0.06em] text-ink/65 uppercase backdrop-blur-sm sm:top-3 sm:right-3 sm:bottom-auto sm:left-auto sm:px-2.5 sm:text-[9px] sm:tracking-[0.1em]">
              Finish photo unavailable
            </span>
          )}
          {selected?.variant?.generated_preview && (
            <span className="pointer-events-none absolute right-2 bottom-2 left-2 rounded-full bg-chalk/92 px-2 py-1 text-center text-[8px] font-semibold leading-tight tracking-[0.06em] text-ink/65 uppercase backdrop-blur-sm sm:top-3 sm:right-3 sm:bottom-auto sm:left-auto sm:px-2.5 sm:text-[9px] sm:tracking-[0.1em]">
              Generated finish preview
            </span>
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-ink/10 bg-chalk/90 text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
          >
            <IconArrowUpRight size={15} />
          </span>
        </div>

        <div
          className="mt-3 flex min-h-7 flex-wrap items-center gap-1"
          role={finishOptions.length > 0 ? 'group' : undefined}
          aria-label={finishOptions.length > 0 ? `${product.name} finishes` : undefined}
        >
          {finishOptions.length === 1
            ? finishOptions.map((option) => (
                <button
                  key={option.finish}
                  type="button"
                  onClick={() => setSelectedFinish(option.finish)}
                  aria-pressed={selected?.finish === option.finish}
                  aria-label={`${option.finish}${option.imageAvailable ? '' : ' — finish photo unavailable'}`}
                  title={option.finish}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-porcelain py-0.5 pr-2.5 pl-1 text-[10px] font-medium text-ink/65 transition-colors hover:border-ink/35"
                >
                  <FinishSwatch option={option} className="h-5 w-5" />
                  <span>{option.finish}</span>
                </button>
              ))
            : finishOptions.map((option) => {
                const active = selected?.finish === option.finish;
                return (
                  <button
                    key={option.finish}
                    type="button"
                    onClick={() => setSelectedFinish(option.finish)}
                    aria-pressed={active}
                    aria-label={`${option.finish}${option.imageAvailable ? '' : ' — finish photo unavailable'}`}
                    title={option.finish}
                    className={cn(
                      'relative inline-flex h-7 w-7 items-center justify-center rounded-full transition-transform after:absolute after:-inset-[7px]',
                      active ? 'ring-2 ring-ink ring-offset-2 ring-offset-chalk' : 'hover:scale-105',
                    )}
                  >
                    <FinishSwatch option={option} className="h-6 w-6" />
                  </button>
                );
              })}
        </div>

        <Link to={`/products/${product.slug}`} className="mt-2.5 flex flex-1 flex-col">
          <p className="eyebrow-text text-[9px] tracking-[0.16em]">
            {product.product_type}
            {selected && finishOptions.length > 1 ? ` · ${selected.finish}` : ''}
          </p>
          <h3 className="mt-1.5 text-sm font-medium leading-tight tracking-[-.025em] sm:text-[1.1rem] md:text-xl">{product.name}</h3>
          <div className="mt-auto flex items-baseline justify-between gap-3 pt-3">
            <span className="eyebrow-text text-[9px]">MRP</span>
            <span className="text-xs font-semibold tabular-nums sm:text-[13px]">{price}</span>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}
