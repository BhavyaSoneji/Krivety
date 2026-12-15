import { Link, useSearchParams } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrowUpRight } from '@/components/ui/Icons';
import SplitText from '@/components/ui/SplitText';
import { formatPrice, getCategory, getProductById } from '@/data/catalog';

export function Contact() {
  const [params] = useSearchParams();
  const productParam = params.get('product');
  const setParam = params.get('set');

  const product = productParam ? getProductById(productParam) : undefined;
  const setCategory = setParam ? getCategory(setParam) : undefined;
  const setOffer = setCategory?.set_offer;

  let reference: { label: string; detail: string; href: string } | null = null;
  if (productParam) {
    reference = product
      ? {
          label: 'Product enquiry',
          detail: `${product.name} · ${productParam.toUpperCase()}`,
          href: `/products/${product.slug}`,
        }
      : { label: 'Product enquiry', detail: productParam.toUpperCase(), href: '/collections' };
  } else if (setParam && setCategory && setOffer) {
    reference = {
      label: 'Boxed set enquiry',
      detail: `${setOffer.name} · ${formatPrice(setOffer.price)}`,
      href: `/collections/${setCategory.id}`,
    };
  }

  return (
    <div className="wrap pt-14 pb-20 md:pt-20 md:pb-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
        <div>
          <Eyebrow>Enquiries</Eyebrow>
          <SplitText
            text="Talk to us."
            tag="h1"
            className="display mt-5 text-5xl md:text-7xl"
            splitType="words"
            textAlign="left"
          />
          <p className="mt-7 max-w-lg text-sm leading-relaxed text-ink/65">
            For stock, finishes, dealer pricing or the full catalogue. One enquiry path for retailers, wholesalers and
            homeowners.
          </p>

          {reference && (
            <Reveal className="mt-9">
              <div className="border border-blue/30 bg-porcelain p-5 md:p-6">
                <p className="eyebrow-text text-blue">{reference.label}</p>
                <p className="mt-2 font-display text-2xl leading-tight md:text-3xl">{reference.detail}</p>
                <p className="mt-3 text-xs leading-relaxed text-ink/60">
                  Quote this reference when you call so we can look up the exact code, finish and MRP.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold tracking-[0.12em] uppercase">
                  <Link
                    to={reference.href}
                    className="inline-flex items-center gap-1.5 text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
                  >
                    Back to the item
                    <IconArrowUpRight size={13} />
                  </Link>
                  <Link
                    to="/contact"
                    className="text-ink/50 underline decoration-ink/20 underline-offset-4 hover:text-ink"
                  >
                    Clear
                  </Link>
                </div>
              </div>
            </Reveal>
          )}

          <div className="mt-12 border-t border-ink/10 pt-7">
            <h2 className="eyebrow-text">Helpful when you call</h2>
            <ul className="mt-5 grid gap-4 text-sm text-ink/65 sm:grid-cols-2">
              {[
                'Product code or SKU',
                'Required finish or size',
                'Quantity needed',
                'Your city',
              ].map((item, index) => (
                <li key={item} className="flex gap-3">
                  <span className="code text-[10px] text-ink/40">{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal delay={0.08}>
          <div data-surface="dark" className="bg-ink p-7 text-chalk md:p-10">
            <p className="eyebrow-text text-chalk/55">Reach us</p>
            <a
              href="tel:+918000145004"
              className="display mt-5 block text-4xl tabular-nums text-chalk md:text-5xl"
            >
              +91 80001 45004
            </a>

            <div className="mt-8 space-y-6 border-t border-chalk/15 pt-7">
              <div>
                <h2 className="eyebrow-text text-chalk/45">Showroom</h2>
                <address className="mt-2 text-sm leading-relaxed text-chalk/80 not-italic">
                  Shree Hari Enterprise
                  <br />
                  Rajkot 360022
                  <br />
                  Gujarat, India
                </address>
              </div>
              <div>
                <h2 className="eyebrow-text text-chalk/45">Website</h2>
                <a
                  href="https://www.krivetyhardware.com"
                  className="mt-2 inline-block text-sm text-chalk/85 underline decoration-chalk/30 underline-offset-4 transition-colors hover:decoration-chalk"
                >
                  krivetyhardware.com
                </a>
              </div>
            </div>

            <a
              href="tel:+918000145004"
              className="mt-9 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-chalk px-5 py-3 text-[11px] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-sky"
            >
              Call KRIVETY
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
