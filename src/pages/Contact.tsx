import { Link, useSearchParams } from 'react-router';
import { formatPrice, getCategory, getProductById } from '@/data/catalog';

export function Contact() {
  const [params] = useSearchParams();
  const productCode = params.get('product');
  const setId = params.get('set');
  const product = productCode ? getProductById(productCode) : undefined;
  const setCategory = setId ? getCategory(setId) : undefined;
  const reference = productCode
    ? { title: product?.name ?? 'Product', code: productCode.toUpperCase(), to: product ? `/products/${product.slug}` : '/collections' }
    : setCategory?.set_offer
      ? { title: setCategory.set_offer.name, code: `Set MRP ${formatPrice(setCategory.set_offer.price)}`, to: `/collections/${setCategory.id}` }
      : null;

  return <div className="wrap pt-16 pb-24 md:pt-24 md:pb-32"><div className="grid gap-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-28"><div><p className="text-sm font-medium text-blue">Contact KRIVETY</p><h1 className="mt-4 max-w-xl text-5xl font-medium tracking-[-.055em] md:text-7xl">Let’s talk about your space.</h1><p className="mt-8 max-w-lg text-base leading-relaxed text-ink/65">Ask about stock, finishes, dealer pricing or the full catalogue. If you came from a product page, keep its code handy when you call.</p>{reference && <div className="mt-12 border-y border-ink/20 py-6"><p className="text-sm text-ink/55">Your enquiry reference</p><h2 className="mt-2 text-2xl font-medium tracking-[-.025em]">{reference.title}</h2><p className="mt-2 font-mono text-sm text-blue">{reference.code}</p><Link to={reference.to} className="mt-5 inline-block border-b border-blue pb-1 text-sm text-blue">Back to the item ↗</Link></div>}<div className="mt-12"><p className="text-sm font-medium">Helpful when you call</p><p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">Product code, preferred finish or size, quantity and your city.</p></div></div><div className="self-start rounded-xl bg-[#e4e9eb] p-7 md:p-10"><p className="text-sm font-medium text-blue">Call us</p><a href="tel:+918000145004" className="mt-5 block text-2xl font-medium tracking-[-.04em] sm:text-3xl md:text-4xl">+91 80001 45004</a><a href="tel:+918000145004" className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-blue px-6 text-sm font-semibold text-white transition-colors hover:bg-ink">Call KRIVETY</a><div className="mt-10 border-t border-ink/15 pt-7"><h2 className="text-sm font-medium">Shree Hari Enterprise</h2><address className="mt-2 text-sm leading-relaxed text-ink/65 not-italic">Rajkot 360022<br />Gujarat, India</address><a href="https://www.krivetyhardware.com" className="mt-5 inline-block border-b border-ink/40 pb-1 text-sm text-ink/70">krivetyhardware.com</a></div></div></div></div>;
}
