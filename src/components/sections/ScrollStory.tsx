import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Eyebrow } from '@/components/ui/Eyebrow';

const stops = [
  {
    number: '01',
    title: 'Choose a series',
    text: 'Each series carries its own set of pieces and a complete set offer.',
  },
  {
    number: '02',
    title: 'Pick a finish',
    text: 'Finishes and images are taken directly from the generated catalogue.',
  },
  {
    number: '03',
    title: 'Ask for the set',
    text: 'Five-piece set prices are shown alongside the series, where available.',
  },
];

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <section className="border-t border-ink/10 py-20 md:py-32" id="story">
      <div className="wrap grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <Eyebrow>The line</Eyebrow>
          <h2 className="display mt-4 text-4xl md:text-5xl">One line, three steps.</h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/60">
            Browse the range in the order it was catalogued.
          </p>
        </div>

        <div ref={ref} className="relative pl-10">
          <div className="absolute left-[3px] top-2 bottom-2 w-px bg-ink/10" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            className="absolute left-[3px] top-2 bottom-2 w-px origin-top bg-blue"
            style={{ scaleY: reduceMotion ? 1 : lineScale }}
          />
          <div className="space-y-20 md:space-y-28">
            {stops.map((stop) => (
              <div key={stop.number} className="relative">
                <span className="absolute -left-10 top-1.5 h-2 w-2 rounded-full border border-blue bg-chalk" aria-hidden="true" />
                <p className="eyebrow-text">{stop.number}</p>
                <h3 className="display mt-2 text-3xl md:text-4xl">{stop.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">{stop.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
