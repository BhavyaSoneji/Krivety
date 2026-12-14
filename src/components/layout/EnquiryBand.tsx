import { Eyebrow } from '@/components/ui/Eyebrow';
import SplitText from '@/components/ui/SplitText';
import { cn } from '@/lib/cn';

export function EnquiryBand({ className }: { className?: string }) {
  return (
    <section className={cn('bg-blue py-16 text-chalk md:py-24', className)} id="contact-band">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <Eyebrow className="text-chalk/70">[Enquiries]</Eyebrow>
          <SplitText
            text="Talk to us."
            tag="h2"
            className="display mt-5 text-5xl text-chalk md:text-7xl"
            splitType="words"
            textAlign="left"
          />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-chalk/75">
            For stock, finishes, dealer pricing or the full catalogue.
          </p>
        </div>
        <dl className="border-t border-chalk/20">
          {[
            ['Telephone', '+91 80001 45004'],
            ['Showroom', 'Shree Hari Enterprise, Rajkot 360022, Gujarat, India'],
            ['Online', 'krivetyhardware.com'],
          ].map(([label, value]) => (
            <div key={label} className="grid gap-1 border-b border-chalk/15 py-4 sm:grid-cols-[110px_1fr]">
              <dt className="text-[9px] font-semibold tracking-[0.2em] uppercase text-chalk/60">{label}</dt>
              <dd className="text-sm">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
