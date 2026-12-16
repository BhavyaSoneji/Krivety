import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { defaultFinishOption, priceLabel, primaryImage, type Product } from '@/data/catalog';

function FeaturedTile({ product, tabIndex }: { product: Product; tabIndex?: number }) {
  const image = defaultFinishOption(product)?.medium ?? primaryImage(product, 'medium');

  return (
    <Link
      to={`/products/${product.slug}`}
      tabIndex={tabIndex}
      className="group block w-[68vw] max-w-[250px] shrink-0 md:w-[clamp(240px,22vw,320px)] md:max-w-none"
    >
      <div className="aspect-square overflow-hidden rounded-xl bg-white">
        <img src={image} alt={product.name} loading="lazy" className="h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-[1.04] md:p-6" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-medium tracking-[0.12em] text-ink/50 uppercase">{product.sku}</p>
          <h3 className="mt-1 text-sm font-medium leading-snug md:text-base">{product.name}</h3>
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums md:text-sm">{priceLabel(product)}</span>
      </div>
    </Link>
  );
}

export function FeaturedProductsRail({ products }: { products: Product[] }) {
  const mobileRail = useRef<HTMLDivElement>(null);
  const mobileGroup = useRef<HTMLDivElement>(null);
  const resumeAt = useRef(0);

  useEffect(() => {
    const rail = mobileRail.current;
    const group = mobileGroup.current;
    if (!rail || !group) return;

    const center = () => { rail.scrollLeft = group.getBoundingClientRect().width; };
    const observer = new ResizeObserver(center);
    observer.observe(group);
    center();
    return () => observer.disconnect();
  }, [products]);

  useEffect(() => {
    const rail = mobileRail.current;
    if (!rail) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 768px)');
    let inView = false;
    let lastFrame = performance.now();
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0.1 });
    observer.observe(rail);

    const advance = (time: number) => {
      const elapsed = Math.min(time - lastFrame, 50);
      lastFrame = time;
      if (inView && !document.hidden && !reduceMotion.matches && !desktop.matches && time >= resumeAt.current) {
        rail.scrollLeft += elapsed * 0.08;
      }
      frame = requestAnimationFrame(advance);
    };
    frame = requestAnimationFrame(advance);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  const keepLooping = () => {
    const rail = mobileRail.current;
    const width = mobileGroup.current?.getBoundingClientRect().width;
    if (!rail || !width) return;
    if (rail.scrollLeft < width * 0.5) rail.scrollLeft += width;
    else if (rail.scrollLeft > width * 1.5) rail.scrollLeft -= width;
  };

  return (
    <>
      <div ref={mobileRail} onScroll={keepLooping} onPointerDown={() => { resumeAt.current = Infinity; }} onPointerUp={() => { resumeAt.current = performance.now() + 2500; }} onPointerCancel={() => { resumeAt.current = performance.now() + 2500; }} onFocusCapture={() => { resumeAt.current = Infinity; }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) resumeAt.current = performance.now() + 2500; }} className="flex overflow-x-auto overscroll-x-contain pb-4 md:hidden" aria-label="Automatically scrolling selected products; swipe to browse">
        {[0, 1, 2].map((copy) => (
          <div key={copy} ref={copy === 1 ? mobileGroup : undefined} aria-hidden={copy !== 1} className="flex w-max shrink-0 gap-4 pr-4">
            {products.map((product) => <FeaturedTile key={product.id} product={product} tabIndex={copy === 1 ? undefined : -1} />)}
          </div>
        ))}
      </div>

      <div className="featured-rail hidden overflow-hidden md:block" aria-label="Selected products">
        <div className="featured-rail__track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex w-max shrink-0 gap-6 pr-6">
              {products.map((product) => <FeaturedTile key={product.id} product={product} tabIndex={copy === 0 ? undefined : -1} />)}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
