import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Eyebrow } from '@/components/ui/Eyebrow';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stops = [
  {
    number: '01',
    title: 'Choose a collection',
    text: 'Bath accessories, shelves or door hardware — three root categories, every one drawn from the same catalogue.',
  },
  {
    number: '02',
    title: 'Pick a series and finish',
    text: 'Series and ranges carry their own pieces, finishes and sizes. Filter or search the full catalogue to narrow it down.',
  },
  {
    number: '03',
    title: 'Quote a code, ask for the set',
    text: 'Every product carries its SKU and MRP. Boxed set offers sit alongside the series where supplied.',
  },
];

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const line = lineRef.current;
      const section = ref.current;
      if (!line || !section) return;

      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.5,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section className="border-t border-ink/10 py-20 md:py-32" id="story">
      <div className="wrap grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <Eyebrow>How to browse</Eyebrow>
          <h2 className="display mt-5 max-w-sm text-4xl md:text-6xl">One line, three steps.</h2>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink/60">
            The catalogue reads from collection to series to code.
          </p>
        </div>

        <div ref={ref} className="relative pl-10 md:pl-12">
          <div className="absolute top-2 bottom-2 left-[3px] w-px bg-ink/12" aria-hidden="true" />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[3px] w-px origin-top bg-blue"
            style={{ transform: 'scaleY(0)' }}
          />
          <div className="space-y-16 md:space-y-24">
            {stops.map((stop) => (
              <div key={stop.number} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-10 h-2 w-2 rounded-full border border-blue bg-chalk md:-left-12"
                />
                <p className="code text-[11px] tracking-[0.16em] text-ink/50">{stop.number}</p>
                <h3 className="display mt-3 text-3xl md:text-[2.75rem]">{stop.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/60">{stop.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
