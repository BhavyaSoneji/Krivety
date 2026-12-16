import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { IconArrowUpRight } from '@/components/ui/Icons';
import { childCategories, imageUrl, productsInBranch, rootCategories } from '@/data/catalog';

const stackImages: Record<string, string> = {
  'bathroom-accessories': 'images/categories/luxe-304-series/banner-01_large.webp',
  'bathroom-shelves': 'images/shelf-titan-series/stk-013/stk-013-all-01_large.webp',
  'door-hardware': 'images/main-door-handles/k-4001/k-4001-all-01_large.webp',
};

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CategoryStack() {
  const section = useRef<HTMLDivElement>(null);
  const cards = useRef<HTMLElement[]>([]);
  const categories = rootCategories();

  useGSAP(() => {
    if (!section.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 1024) return;
    cards.current.forEach((card, index) => {
      gsap.to(card, {
        scale: 1 - (categories.length - index - 1) * .035,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom bottom', scrub: .35 },
      });
    });
  }, { scope: section });

  return <div ref={section} data-surface="dark" className="stack-section wrap">{categories.map((category, index) => {
    const count = productsInBranch(category.id).length;
    return <article key={category.id} ref={(node) => { if (node) cards.current[index] = node; }} className="stack-card" style={{ '--i': index, '--z': index + 1 } as CSSProperties}>
      <Link to={`/collections/${category.id}`} className="absolute inset-0 z-10 flex flex-col justify-between focus-visible:outline-offset-[-4px]" aria-label={`Browse ${category.name}, ${count} products`}>
        <img src={imageUrl(stackImages[category.id])} alt="" className="stack-card__img" loading="lazy" /><span className="stack-card__scrim" aria-hidden="true" />
        <div className="stack-card__top"><span>{index + 1} / {categories.length}</span><span>{count} products</span></div>
        <div className="stack-card__bottom"><div><h3 className="text-4xl font-medium tracking-[-.05em] md:text-6xl">{category.name}</h3><p className="mt-3 text-sm text-white/75">{childCategories(category.id).length} series and ranges</p></div><span className="stack-card__arrow" aria-hidden="true"><IconArrowUpRight size={20} /></span></div>
      </Link>
    </article>;
  })}</div>;
}
