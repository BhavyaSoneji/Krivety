import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { IconChevronLeft, IconChevronRight, IconPause, IconPlay } from '@/components/ui/Icons';
import SplitText from '@/components/ui/SplitText';
import {
  categoryFinishes,
  formatPrice,
  getCategory,
  imageUrl,
} from '@/data/catalog';

const luxe = getCategory('luxe-304-series');
const nova = getCategory('nova-series');
const hardware = getCategory('door-hardware');

function countWord(value: number | undefined) {
  const map: Record<number, string> = {
    5: 'Five',
    8: 'Eight',
    9: 'Nine',
    10: 'Ten',
  };
  return value && map[value] ? map[value] : String(value ?? '');
}

const luxeCount = luxe?.product_count ?? 9;
const novaCount = nova?.product_count ?? 10;
const novaFinishes = categoryFinishes('nova-series').length;
const hardwareCount = hardware?.product_count ?? 43;

const slides = [
  {
    id: 'luxe',
    eyebrow: 'Luxe 304 Series',
    title: 'Everyday, elevated.',
    description: `Nine bath accessories in Chrome, catalogued with a five-piece set offer and open MRP prices.`,
    meta: [
      `${luxeCount} products`,
      luxe?.set_offer ? `Set MRP ${formatPrice(luxe.set_offer.price)}` : '',
    ].filter(Boolean),
    cta: 'Explore Luxe 304',
    to: '/collections/luxe-304-series',
    image: imageUrl('images/categories/luxe-304-series/banner-01_large.webp'),
    alt: 'Luxe 304 bath accessories arranged on dark stone',
    position: 'center',
  },
  {
    id: 'nova',
    eyebrow: 'Nova Series',
    title: 'Considered, piece by piece.',
    description: `${countWord(novaCount)} pieces in ${novaFinishes} finishes, with a five-piece set offer and MRP prices shown openly.`,
    meta: [
      `${novaCount} products`,
      `${novaFinishes} finishes`,
      nova?.set_offer ? `Set MRP ${formatPrice(nova.set_offer.price)}` : '',
    ].filter(Boolean),
    cta: 'View Nova Series',
    to: '/collections/nova-series',
    image: imageUrl('images/nova-series/nov-104/nov-104-chr-02_large.webp'),
    alt: 'Nova Series chrome double soap dish on a dark tiled wall',
    position: 'center',
  },
  {
    id: 'hardware',
    eyebrow: 'Door Hardware',
    title: 'The second line.',
    description:
      'Cabinet handles, concealed handles, main door handles and knobs — every piece with its code and MRP.',
    meta: [`${hardwareCount} products`, '4 ranges'],
    cta: 'Browse Door Hardware',
    to: '/collections/door-hardware',
    image: imageUrl('images/cabinet-handles/k-1001/k-1001-all-01_large.webp'),
    alt: 'KRIVETY cabinet handles on a warm stone surface',
    position: 'center',
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();
  const slide = slides[active];

  const goTo = useCallback((index: number) => {
    setActive((index + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    slides.forEach((item) => {
      const image = new Image();
      image.src = item.image;
    });
  }, []);

  useEffect(() => {
    if (reduceMotion || paused || hovered || focused) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [reduceMotion, paused, hovered, focused, active]);

  return (
    <section
      data-surface="dark"
      className="hero-carousel relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-ink text-chalk"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          goTo(active + 1);
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goTo(active - 1);
        }
      }}
    >
      {slides.map((item, index) => (
        <motion.img
          key={item.id}
          src={item.image}
          alt={item.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: item.position }}
          initial={false}
          animate={{
            opacity: index === active ? 1 : 0,
            scale: reduceMotion ? 1 : index === active ? 1 : 1.04,
          }}
          transition={{
            opacity: { duration: reduceMotion ? 0.001 : 0.9, ease: [0.2, 0.7, 0.2, 1] },
            scale: { duration: reduceMotion ? 0.001 : 6.8, ease: 'linear' },
          }}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          aria-hidden={index !== active}
        />
      ))}

      <div className="hero-scrim-top pointer-events-none absolute inset-x-0 top-0 z-[1] h-48 md:h-60" aria-hidden="true" />
      <div className="hero-scrim-bottom pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-7 md:pb-10">
        <div className="flex min-h-[330px] items-end md:min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: reduceMotion ? 0.001 : 0.45, ease: [0.2, 0.7, 0.2, 1] }}
              className="max-w-4xl pb-2"
            >
              <p className="eyebrow-text flex items-center gap-3 text-chalk/80">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-sky" />
                {slide.eyebrow}
              </p>
              <SplitText
                text={slide.title}
                tag="h1"
                className="display mt-5 text-[clamp(3rem,8.5vw,7.25rem)] leading-[0.9] text-chalk"
                splitType="words"
                textAlign="left"
                trigger="load"
                delay={55}
                duration={1.1}
              />
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-chalk/80 md:mt-6 md:text-base">
                {slide.description}
              </p>
              <p className="code mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] tracking-[0.14em] text-chalk/65 uppercase">
                {slide.meta.map((entry, index) => (
                  <span key={entry} className="flex items-center gap-4">
                    {index > 0 && <span aria-hidden="true" className="h-3 w-px bg-chalk/30" />}
                    {entry}
                  </span>
                ))}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4 md:mt-8">
                <Button to={slide.to} variant="light">
                  {slide.cta}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-chalk/20 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/30 text-chalk transition-colors hover:border-chalk hover:bg-chalk hover:text-ink"
            >
              <IconChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-chalk/30 text-chalk transition-colors hover:border-chalk hover:bg-chalk hover:text-ink"
            >
              <IconChevronRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="ml-1 inline-flex h-11 items-center gap-2 rounded-full border border-chalk/30 px-4 text-[10px] font-semibold tracking-[0.18em] text-chalk uppercase transition-colors hover:border-chalk hover:bg-chalk hover:text-ink"
            >
              {paused ? <IconPlay size={14} /> : <IconPause size={14} />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center" role="group" aria-label="Choose slide">
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Show slide ${index + 1} of ${slides.length}: ${item.title}`}
                  aria-current={index === active ? 'true' : undefined}
                  className="group flex h-11 w-9 items-center md:w-12"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-[2px] w-full transition-colors duration-300 ${
                      index === active ? 'bg-sky' : 'bg-chalk/35 group-hover:bg-chalk/70'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="code text-[10px] tracking-[0.16em] text-chalk/70 tabular-nums">
              {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </p>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {active + 1} of {slides.length}: {slide.title}
      </p>
    </section>
  );
}
