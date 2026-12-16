import { Link } from 'react-router';
import { HeroCarousel } from '@/components/sections/HeroCarousel';
import { CategoryStack } from '@/components/sections/CategoryStack';
import { ProductCard } from '@/components/ui/ProductCard';
import { Reveal } from '@/components/motion/Reveal';
import { catalog, childCategories, imageUrl, productsInBranch, rootCategories, setOffers } from '@/data/catalog';

export function Home() {
  const roots = rootCategories();
  const accessory = roots.find((item) => item.id === 'bathroom-accessories');
  const shelves = roots.find((item) => item.id === 'bathroom-shelves');
  const hardware = roots.find((item) => item.id === 'door-hardware');
  const featured = catalog.products.filter((item) => ['LUX-101', 'NOV-104', 'VER-108', 'K-1001'].includes(item.sku));
  const offers = setOffers().slice(0, 4);

  return <>
    <HeroCarousel />

    <section className="bg-porcelain py-20 md:py-32" aria-labelledby="collections-heading">
      <div className="wrap">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div><p className="text-sm font-medium text-blue">KRIVETY collections</p><h2 id="collections-heading" className="mt-3 max-w-3xl text-5xl font-medium tracking-[-.055em] md:text-7xl">For the rooms you live in.</h2></div>
          <Link to="/collections" className="w-max border-b border-blue pb-2 text-sm font-semibold text-blue">Browse the full catalogue ↗</Link>
        </div>
        {accessory && <Reveal><Link to={`/collections/${accessory.id}`} className="group grid overflow-hidden rounded-2xl bg-[#e5e9e9] md:grid-cols-[1.2fr_.8fr]">
          <div className="h-[420px] overflow-hidden md:h-[600px]"><img src={imageUrl('catalogue-page-2.webp')} alt="Bathroom accessories shown on catalogue page two" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /></div>
          <div className="flex flex-col justify-between p-7 md:p-12"><span className="text-sm text-ink/55">{childCategories(accessory.id).length} series · {productsInBranch(accessory.id).length} products</span><div><h3 className="max-w-sm text-4xl font-medium tracking-[-.045em] md:text-6xl">Bathroom accessories</h3><p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/65">Explore each series, piece and available finish.</p><span className="mt-8 inline-block border-b border-ink pb-2 text-sm font-semibold">Explore collection ↗</span></div></div>
        </Link></Reveal>}
        <div className="mt-5 grid gap-5 md:grid-cols-2 md:items-start">
          {[shelves, hardware].filter((item) => item != null).map((category, index) => <Reveal key={category.id} className={index === 1 ? 'md:pt-20' : ''}><Link to={`/collections/${category.id}`} className="group block"><div className="h-[360px] overflow-hidden rounded-2xl bg-tile md:h-[460px]"><img src={imageUrl(category.id === 'bathroom-shelves' ? 'images/shelf-light-series/slk-008/slk-008-disp-04_large.webp' : 'images/concealed-handles/k-3001/k-3001-all-01_large.webp')} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /></div><div className="mt-5 flex items-center justify-between gap-5"><h3 className="text-2xl font-medium tracking-[-.035em] md:text-3xl">{category.name}</h3><span className="text-sm text-blue">Explore ↗</span></div></Link></Reveal>)}
        </div>
      </div>
    </section>

    <section className="bg-[#e4e9eb] py-20 md:py-28" aria-labelledby="stack-heading">
      <div className="wrap mb-8 md:mb-12"><p className="text-sm font-medium text-blue">Browse by collection</p><h2 id="stack-heading" className="mt-3 max-w-3xl text-4xl font-medium tracking-[-.05em] md:text-6xl">Three parts of the home. One catalogue.</h2><p className="mt-5 max-w-lg text-sm leading-relaxed text-ink/65">Scroll through the collections, or open one directly to see its series and products.</p></div>
      <CategoryStack />
    </section>

    <section data-surface="dark" className="grid bg-ink text-white md:grid-cols-2" aria-labelledby="story-heading">
      <div className="order-2 flex flex-col justify-center px-[max(24px,5vw)] py-20 md:order-1 md:py-28"><p className="text-sm text-sky">About KRIVETY</p><h2 id="story-heading" className="mt-4 max-w-lg text-4xl font-medium tracking-[-.05em] md:text-6xl">Details that finish a room.</h2><p className="mt-7 max-w-md text-sm leading-relaxed text-white/70">KRIVETY brings bathroom accessories, shelves and door hardware together in a catalogue where each piece has a name, code, finish and MRP.</p><Link to="/about" className="mt-10 w-max border-b border-white/70 pb-2 text-sm font-semibold">The company ↗</Link></div>
      <img src="/categories/vertex-series/cover-01_large.webp" alt="Vertex bathroom accessories" loading="lazy" className="order-1 h-[440px] w-full object-cover md:order-2 md:h-full md:min-h-[620px]" />
    </section>

    <section className="bg-porcelain py-20 md:py-28" aria-labelledby="sets-heading"><div className="wrap"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm font-medium text-blue">Boxed sets</p><h2 id="sets-heading" className="mt-3 text-4xl font-medium tracking-[-.05em] md:text-6xl">Pieces that belong together.</h2></div><p className="text-sm text-ink/55">All prices are MRP in INR.</p></div><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{offers.map(({ category, offer }) => <Link key={category.id} to={`/collections/${category.id}`} className="group"><div className="aspect-[4/5] overflow-hidden rounded-xl bg-tile"><img src={`/categories/${category.id}/cover-01_medium.webp`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /></div><div className="mt-4 flex items-start justify-between gap-4"><h3 className="text-lg font-medium leading-tight">{offer.name}</h3><span className="shrink-0 text-sm font-semibold">₹{offer.price.toLocaleString('en-IN')}</span></div></Link>)}</div><Link to="/collections" className="mt-10 inline-block border-b border-blue pb-2 text-sm font-semibold text-blue">Explore every series ↗</Link></div></section>

    <section className="border-t border-ink/10 bg-[#e9edef] py-20 md:py-28" aria-labelledby="pieces-heading"><div className="wrap"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm font-medium text-blue">From the catalogue</p><h2 id="pieces-heading" className="mt-3 text-4xl font-medium tracking-[-.05em] md:text-6xl">Selected pieces.</h2></div><Link to="/products" className="border-b border-blue pb-2 text-sm font-semibold text-blue">View all {catalog.products.length} products ↗</Link></div><div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>
  </>;
}
