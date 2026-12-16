import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import { IconChevronLeft, IconChevronRight } from '@/components/ui/Icons';
import { imageUrl } from '@/data/catalog';

const slides = [
  { name: 'Luxe 304', detail: 'Bathroom accessories in Chrome', image: 'images/categories/luxe-304-series/banner-01_large.webp', to: '/collections/luxe-304-series' },
  { name: 'Nova', detail: 'Towel bar in Chrome', image: 'images/nova-series/nov-108/nov-108-chr-02_large.webp', to: '/collections/nova-series' },
  { name: 'Titan shelves', detail: 'Bathroom shelf range', image: 'images/shelf-titan-series/stk-013/stk-013-all-01_large.webp', to: '/collections/shelf-titan-series' },
  { name: 'Door hardware', detail: 'Main door handles', image: 'images/main-door-handles/k-4001/k-4001-all-01_large.webp', to: '/collections/door-hardware' },
  { name: 'Plate shelves', detail: 'Bathroom shelf range', image: 'images/shelf-plate-series/spk-001/spk-001-all-01_large.webp', to: '/collections/shelf-plate-series' },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastSwipeAt = useRef(0);
  const reduceMotion = useReducedMotion();
  const goTo = useCallback((index: number) => setActive((index + slides.length) % slides.length), []);
  const slide = slides[active];
  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);
  useEffect(() => {
    if (paused || !pageVisible || reduceMotion) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % slides.length), 5000);
    return () => window.clearTimeout(timer);
  }, [active, paused, pageVisible, reduceMotion]);
  useEffect(() => {
    const next = new Image();
    next.src = imageUrl(slides[(active + 1) % slides.length].image);
  }, [active]);

  return (
    <section data-surface="dark" className="hero-carousel relative isolate h-[min(900px,100svh)] min-h-[560px] overflow-hidden bg-ink text-white" aria-label="Featured KRIVETY collections" aria-roledescription="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={(event) => { if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) setPaused(true); }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={(event) => {
      if (!touchStart.current) return;
      const dx = event.changedTouches[0].clientX - touchStart.current.x;
      const dy = event.changedTouches[0].clientY - touchStart.current.y;
      touchStart.current = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      lastSwipeAt.current = Date.now();
      goTo(active + (dx < 0 ? 1 : -1));
    }} onClickCapture={(event) => { if (Date.now() - lastSwipeAt.current < 500) event.preventDefault(); }} onKeyDown={(event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(active - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); goTo(active + 1); }
    }}>
      <AnimatePresence initial={false}>
        <motion.img key={slide.name} src={imageUrl(slide.image)} alt="" className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .7 }} fetchPriority={active === 0 ? 'high' : 'auto'} />
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071a2ba8] via-transparent to-[#071a2b48]" />
      <button type="button" aria-label="Previous slide" onClick={() => goTo(active - 1)} className="absolute top-1/2 left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-ink/20 text-white backdrop-blur-sm transition-colors hover:bg-ink/70 md:left-7 md:h-12 md:w-12"><IconChevronLeft size={20} /></button>
      <button type="button" aria-label="Next slide" onClick={() => goTo(active + 1)} className="absolute top-1/2 right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-ink/20 text-white backdrop-blur-sm transition-colors hover:bg-ink/70 md:right-7 md:h-12 md:w-12"><IconChevronRight size={20} /></button>
      <div className="wrap relative z-10 flex h-full items-end pb-20 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div key={slide.name} initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -12 }} transition={{ duration: reduceMotion ? 0 : .45 }} className="ml-8 max-w-lg md:ml-16">
            <h1 className="text-[clamp(2rem,4vw,3.75rem)] font-medium tracking-[-.045em]">{slide.name}</h1>
            <p className="mt-2 text-sm text-white/85">{slide.detail}</p>
            <Link to={slide.to} className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-white px-5 text-xs font-semibold text-ink transition-transform hover:-translate-y-0.5">Explore the range</Link>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1" role="group" aria-label="Choose slide">
        {slides.map((item, index) => <button key={item.name} type="button" onClick={() => goTo(index)} aria-label={`Show ${item.name}`} aria-current={index === active ? 'true' : undefined} className="flex h-11 w-9 items-center justify-center"><span className={`h-1 rounded-full transition-all ${index === active ? 'w-4 bg-white' : 'w-1 bg-white/60'}`} /></button>)}
      </div>
      <p className="sr-only" aria-live="polite">Slide {active + 1} of {slides.length}: {slide.name}</p>
    </section>
  );
}
