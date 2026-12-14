import { Eyebrow } from '@/components/ui/Eyebrow';
import SplitText from '@/components/ui/SplitText';

export function Contact() {
  return (
    <div className="wrap py-16 md:py-24">
      <Eyebrow>Enquiries</Eyebrow>
      <SplitText
        text="Talk to us."
        tag="h1"
        className="display mt-5 text-5xl md:text-7xl"
        splitType="words"
        textAlign="left"
      />
      <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink/60">
        For stock, finishes, dealer pricing or the full catalogue. One enquiry path for every audience.
      </p>

      <dl className="mt-12 max-w-2xl border-t border-ink/15">
        {[
          ['Telephone', '+91 80001 45004', 'tel:+918000145004'],
          ['Showroom', 'Shree Hari Enterprise, Rajkot 360022, Gujarat, India', null],
          ['Website', 'krivetyhardware.com', 'https://www.krivetyhardware.com'],
        ].map(([label, value, href]) => (
          <div key={label} className="grid gap-2 border-b border-ink/10 py-5 sm:grid-cols-[120px_1fr]">
            <dt className="eyebrow-text">{label}</dt>
            <dd className="text-sm">
              {href ? <a href={href} className="underline decoration-blue/40 underline-offset-4">{value}</a> : value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
