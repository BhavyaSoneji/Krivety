import { Link } from 'react-router';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowRight, IconPhone } from '@/components/ui/Icons';
import SplitText from '@/components/ui/SplitText';
import { cn } from '@/lib/cn';

export function EnquiryBand({ className }: { className?: string }) {
  return (
    <section data-surface="blue" className={cn('bg-blue py-16 text-chalk md:py-24', className)} id="contact-band">
      <div className="wrap grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
        <div>
          <Eyebrow className="text-chalk/70">Enquiries</Eyebrow>
          <SplitText
            text="Talk to us."
            tag="h2"
            className="display mt-5 text-5xl text-chalk md:text-7xl"
            splitType="words"
            textAlign="left"
          />
          <p className="mt-6 max-w-md text-sm leading-relaxed text-chalk/80">
            For stock, finishes, dealer pricing or the full catalogue. One enquiry path for retailers, wholesalers and
            homeowners.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="tel:+918000145004"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-chalk px-5 py-3 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-ink hover:text-chalk"
            >
              <IconPhone size={15} />
              Call +91 80001 45004
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-chalk uppercase underline decoration-chalk/40 underline-offset-[6px] hover:decoration-chalk"
            >
              Contact page
              <IconArrowRight size={15} />
            </Link>
          </div>
        </div>

        <dl className="self-end border-t border-chalk/25">
          {[
            ['Telephone', '+91 80001 45004', 'tel:+918000145004'],
            ['Showroom', 'Shree Hari Enterprise, Rajkot 360022, Gujarat, India', null],
            ['Online', 'krivetyhardware.com', 'https://www.krivetyhardware.com'],
          ].map(([label, value, href]) => (
            <div key={label} className="grid gap-1.5 border-b border-chalk/20 py-4 sm:grid-cols-[112px_1fr] sm:gap-4">
              <dt className="text-[9px] font-semibold tracking-[0.2em] text-chalk/60 uppercase">{label}</dt>
              <dd className="text-sm text-chalk/90">
                {href ? (
                  <a href={href} className="underline decoration-chalk/30 underline-offset-4 hover:decoration-chalk">
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
