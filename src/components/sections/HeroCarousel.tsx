import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import SplitText from '@/components/ui/SplitText';
import { imageUrl } from '@/data/catalog';

const slides = [
  {
    eyebrow: 'Luxe 304 · Bath accessories',
    title: 'Everyday, elevated.',
    description: 'The bath accessory line, photographed as a complete setting.',
    cta: 'Explore the catalogue',
    to: '/collections/luxe-304-series',
    image: imageUrl('images/categories/luxe-304-series/banner-01_large.webp'),
    alt: 'Luxe 304 bath accessories arranged on dark stone',
  },
  {
    eyebrow: 'Nova Series · Chrome',
    title: 'Considered, piece by piece.',
    description: 'Ten pieces and a five-piece set in the Nova series.',
    cta: 'View the series',
    to: '/collections/nova-series',
    image: imageUrl('images/nova-series/nov-104/nov-104-chr-02_large.webp'),
    alt: 'Nova chrome double soap dish on a dark tiled wall',
  },
  {
    eyebrow: 'Cabinet handles · Rajkot',
    title: 'The second line.',
    description: 'Door and cabinet hardware, with names and prices from the catalogue.',
    cta: 'Browse hardware',
    to: '/collections/cabinet-handles',
    image: imageUrl('images/cabinet-handles/k-1001/k-1001-all-01_large.webp'),
    alt: 'KRIVETY cabinet handles photographed on a warm surface',
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const slide = slides[active];

  useEffect(() => {
    if (reduceMotion || paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [reduceMotion, paused]);

  return (
    <section
      className="hero-carousel relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-ink text-chalk"
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          className="absolute inset-0 h-full w-full object-cover"
          initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          fetchPriority="high"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />

      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-20 md:pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.title}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            className="max-w-3xl"
          >
            <Eyebrow className="text-chalk/75">{slide.eyebrow}</Eyebrow>
            <SplitText
              text={slide.title}
              tag="h1"
              className="display mt-6 text-5xl leading-[0.95] text-chalk md:text-8xl"
              splitType="words"
              textAlign="left"
              trigger="load"
              delay={55}
            />
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-chalk/75 md:text-base">{slide.description}</p>
            <Button
              to={slide.to}
              className="mt-9 border-chalk/50 text-chalk hover:bg-chalk hover:text-ink"
            >
              {slide.cta}
            </Button>
          </motion.div>
        </AnimatePresence>

        <div className="mt-14 flex items-end justify-between gap-8">
          <div className="flex items-center gap-3" role="tablist" aria-label="Slides">
            {slides.map((item, index) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show slide ${index + 1}: ${item.title}`}
                onClick={() => setActive(index)}
                className={`h-px w-10 transition-colors duration-300 md:w-16 ${
                  index === active ? 'bg-sky' : 'bg-chalk/40 hover:bg-chalk/70'
                }`}
              />
            ))}
          </div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-chalk/70">
            {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  );
}
