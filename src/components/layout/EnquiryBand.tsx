import { Link } from 'react-router';
import { IconArrowRight, IconPhone } from '@/components/ui/Icons';
import { cn } from '@/lib/cn';

export function EnquiryBand({ className }: { className?: string }) {
  return (
    <section data-surface="blue" className={cn('bg-blue py-10 text-chalk md:py-12', className)} id="contact-band">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          <h2 className="text-5xl font-medium tracking-[-.05em] text-chalk md:text-7xl">Talk to us.</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-chalk/80">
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
