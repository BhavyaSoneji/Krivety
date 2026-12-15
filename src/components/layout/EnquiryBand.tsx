import { Link } from 'react-router';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowRight, IconPhone } from '@/components/ui/Icons';
import SplitText from '@/components/ui/SplitText';
import { cn } from '@/lib/cn';

export function EnquiryBand({ className }: { className?: string }) {
  return (
    <section data-surface="blue" className={cn('bg-blue py-14 text-chalk md:py-20', className)} id="contact-band">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-16">
        <div>
          <Eyebrow className="text-chalk/70">Enquiries</Eyebrow>
          <SplitText
            text="Talk to us."
            tag="h2"
            className="display mt-4 text-5xl text-chalk md:text-7xl"
            splitType="words"
            textAlign="left"
          />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-chalk/80">
            For stock, finishes, dealer pricing or the full catalogue.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 md:pb-1">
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
    </section>
  );
}
