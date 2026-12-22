import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Reveal } from '@/components/motion/Reveal';
import { scrollToSection } from '@/components/motion/SmoothScroll';
import { DeveloperCredits } from '@/components/sections/DeveloperCredits';
import { catalog, categoryHeroVisual, imageUrl, rootCategories } from '@/data/catalog';

const productLineImages: Record<string, string> = {
  'bathroom-accessories': 'images/categories/lyra-series/cover-01_large.webp',
  'bathroom-shelves': 'images/shelf-plate-series/spk-002/spk-002-all-01_large.webp',
  'door-hardware': 'images/cabinet-handles/k-1026/k-1026-all-01_large.webp',
};

export function About() {
  const roots = rootCategories();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash !== '#website-credits') return;
    const frame = requestAnimationFrame(() => scrollToSection('website-credits'));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return <>
    <header className="wrap pt-16 pb-14 md:pt-24 md:pb-20"><p className="text-sm font-medium text-blue">Shree Hari Enterprise · Rajkot, Gujarat</p><h1 className="mt-4 max-w-5xl text-5xl font-medium tracking-[-.055em] md:text-7xl">A catalogue for the details that make a home.</h1><p className="mt-8 max-w-xl text-base leading-relaxed text-ink/65">KRIVETY brings bathroom accessories, shelves and door hardware together in one product line. Explore each piece by series, finish, code and MRP.</p></header>
    <div className="wrap pb-20 md:pb-28"><Reveal><img src={categoryHeroVisual(roots[0]).src} alt={categoryHeroVisual(roots[0]).alt} className="h-[440px] w-full rounded-xl object-cover md:h-[680px]" /></Reveal></div>
    <section className="bg-porcelain py-20 md:py-28"><div className="wrap grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-24"><h2 className="text-sm font-semibold text-blue">What you can find</h2><div><p className="text-3xl font-medium leading-tight tracking-[-.04em] md:text-5xl">Three collections. {catalog.products.length} catalogued products. Clear details for every listed piece.</p><p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink/65">The site shows available finishes, sizes, product codes and MRP in INR. For stock, dealer pricing or a full catalogue enquiry, you can contact KRIVETY directly.</p><Link to="/collections" className="mt-8 inline-block border-b border-blue pb-2 text-sm font-semibold text-blue">Explore the catalogue ↗</Link></div></div></section>
    <section className="wrap py-20 md:py-28"><div className="mb-9 flex flex-wrap items-end justify-between gap-5"><h2 className="text-4xl font-medium tracking-[-.05em] md:text-6xl">The product line.</h2><span className="text-sm text-ink/55">Browse by collection</span></div><div className="grid gap-5 md:grid-cols-3">{roots.map((category) => <Link key={category.id} to={`/collections/${category.id}`} className="group"><div className="h-[360px] overflow-hidden rounded-xl bg-tile"><img src={imageUrl(productLineImages[category.id])} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /></div><h3 className="mt-4 text-xl font-medium tracking-[-.025em]">{category.name} ↗</h3></Link>)}</div></section>
    <DeveloperCredits />
    <section className="bg-ink py-12 text-white md:py-16"><div className="wrap grid gap-8 md:grid-cols-2"><div><p className="text-sm text-sky">Where to find us</p><h2 className="mt-4 text-4xl font-medium tracking-[-.05em] md:text-6xl">Rajkot, Gujarat.</h2></div><div className="text-sm leading-relaxed text-white/75"><p>Shree Hari Enterprise<br />Rajkot 360022, Gujarat, India</p><a href="tel:+918000145004" className="mt-6 block w-max border-b border-white/70 pb-2 text-lg text-white">+91 80001 45004</a><Link to="/contact" className="mt-8 inline-block border-b border-white/70 pb-2 font-semibold text-white">Contact KRIVETY ↗</Link></div></div></section>
  </>;
}
