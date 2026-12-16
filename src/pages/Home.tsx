import { Link } from 'react-router';
import { HeroCarousel } from '@/components/sections/HeroCarousel';
import { CategoryStack } from '@/components/sections/CategoryStack';
import { FeaturedProductsRail } from '@/components/sections/FeaturedProductsRail';
import { Reveal } from '@/components/motion/Reveal';
import { catalog, childCategories, collectionPlacementImages, imageUrl, productsInBranch, rootCategories, setOffers } from '@/data/catalog';

export function Home() {
  const roots = rootCategories();
  const accessory = roots.find((item) => item.id === 'bathroom-accessories');
  const shelves = roots.find((item) => item.id === 'bathroom-shelves');
  const hardware = roots.find((item) => item.id === 'door-hardware');
  const featuredSkus = ['LUX-108', 'NOV-104', 'MTR-107', 'FLX-110', 'VER-103', 'EC-01', 'SPK-003', 'SLK-008', 'STK-017', 'K-1003', 'K-4005', 'K-5002'];
  const featured = featuredSkus.flatMap((sku) => catalog.products.filter((item) => item.sku === sku));
  const offers = setOffers().slice(0, 4);

  return <>
    <HeroCarousel />

    <section className="bg-porcelain py-16 md:py-32" aria-labelledby="collections-heading">
      <div className="wrap">
        <div className="mb-8 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div><p className="text-sm font-medium text-blue">KRIVETY collections</p><h2 id="collections-heading" className="mt-3 max-w-3xl text-4xl font-medium tracking-[-.055em] sm:text-5xl md:text-7xl">For the rooms you live in.</h2></div>
          <Link to="/collections" className="hidden w-max border-b border-blue pb-2 text-sm font-semibold text-blue md:inline-block">Browse the full catalogue ↗</Link>
        </div>
        {accessory && <Reveal><Link to={`/collections/${accessory.id}`} className="group relative grid overflow-hidden rounded-2xl bg-[#e5e9e9] text-white md:grid-cols-[1.2fr_.8fr] md:text-ink">
          <div className="absolute inset-0 overflow-hidden md:relative md:inset-auto md:h-[600px]"><img src={imageUrl(collectionPlacementImages.home['bathroom-accessories'])} alt="Bathroom accessories shown on catalogue page two" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /></div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/25 md:hidden" />
          <div className="relative z-10 flex min-h-[440px] flex-col justify-between p-6 sm:min-h-[480px] md:min-h-0 md:p-12"><span className="text-xs font-medium text-white/85 md:text-sm md:text-ink/55">{childCategories(accessory.id).length} series · {productsInBranch(accessory.id).length} products</span><div><h3 className="max-w-sm text-3xl font-medium tracking-[-.045em] sm:text-4xl md:text-6xl">Bathroom accessories</h3><p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85 md:mt-5 md:text-ink/65">Explore each series, piece and available finish.</p><span className="mt-5 inline-block border-b border-white pb-2 text-sm font-semibold md:mt-8 md:border-ink">Explore collection ↗</span></div></div>
        </Link></Reveal>}
        <div className="mt-4 grid grid-cols-2 items-start gap-3 sm:gap-5 md:mt-5 md:pt-0">
          {[shelves, hardware].filter((item) => item != null).map((category, index) => <Reveal key={category.id} className={index === 1 ? 'md:pt-20' : ''}><Link to={`/collections/${category.id}`} className="group block"><div className="aspect-[3/4] overflow-hidden rounded-xl bg-tile md:aspect-auto md:h-[460px] md:rounded-2xl"><img src={imageUrl(collectionPlacementImages.home[category.id as keyof typeof collectionPlacementImages.home])} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /></div><div className="mt-3 flex items-start justify-between gap-2 md:mt-5 md:items-center md:gap-5"><h3 className="text-base font-medium leading-tight tracking-[-.035em] sm:text-xl md:text-3xl">{category.name}</h3><span className="shrink-0 text-sm text-blue" aria-hidden="true">↗</span></div></Link></Reveal>)}
        </div>
        <Link to="/collections" className="mt-9 inline-block border-b border-blue pb-2 text-sm font-semibold text-blue md:hidden">Browse the full catalogue ↗</Link>
      </div>
    </section>

    <section className="bg-[#e4e9eb] py-20 md:py-28" aria-labelledby="stack-heading">
      <div className="wrap mb-8 md:mb-12"><p className="text-sm font-medium text-blue">Browse by collection</p><h2 id="stack-heading" className="mt-3 max-w-3xl text-4xl font-medium tracking-[-.05em] md:text-6xl">Three parts of the home. One catalogue.</h2><p className="mt-5 max-w-lg text-sm leading-relaxed text-ink/65">Scroll through the collections, or open one directly to see its series and products.</p></div>
      <CategoryStack />
    </section>

    <section data-surface="dark" className="grid bg-porcelain text-ink md:grid-cols-2 md:bg-ink md:text-white" aria-labelledby="story-heading">
      <div className="flex flex-col justify-center px-6 pb-8 pt-16 md:px-[max(24px,5vw)] md:py-28"><p className="text-sm text-blue md:text-sky">About KRIVETY</p><h2 id="story-heading" className="mt-4 max-w-lg text-[2.5rem] leading-[1.06] font-medium tracking-[-.05em] md:text-6xl">Details that finish a room.</h2><p className="mt-5 max-w-md text-sm leading-relaxed text-ink/65 md:mt-7 md:text-white/70">Discover bathroom accessories, shelves and door hardware, with clear details for every piece.</p><Link to="/about" className="mt-5 inline-flex min-h-11 w-max items-center border-b border-ink/60 text-sm font-semibold md:mt-10 md:border-white/70">The company ↗</Link></div>
      <img src="/categories/vertex-series/cover-01_large.webp" alt="Vertex bathroom accessories" loading="lazy" className="mx-5 mb-5 h-[340px] w-[calc(100%-2.5rem)] rounded-2xl object-cover object-[center_38%] md:mx-0 md:mb-0 md:h-full md:min-h-[620px] md:w-full md:rounded-none md:object-center" />
    </section>

    <section className="bg-porcelain py-16 md:py-28" aria-labelledby="sets-heading"><div className="wrap"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm font-medium text-blue">Boxed sets</p><h2 id="sets-heading" className="mt-3 text-4xl font-medium tracking-[-.05em] md:text-6xl">Pieces that belong together.</h2></div><p className="text-sm text-ink/55">All prices are MRP in INR.</p></div><div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 md:mt-10 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-4" aria-label="Boxed sets">{offers.map(({ category, offer }) => <Link key={category.id} to={`/collections/${category.id}`} className="group w-[68vw] max-w-[250px] flex-none snap-start md:w-auto md:max-w-none"><div className="aspect-[4/5] overflow-hidden rounded-xl bg-tile"><img src={`/categories/${category.id}/cover-01_medium.webp`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /></div><div className="mt-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-1 md:mt-4"><h3 className="text-base font-medium leading-tight md:text-lg">{offer.name}</h3><span className="shrink-0 text-sm font-semibold">₹{offer.price.toLocaleString('en-IN')}</span></div></Link>)}</div><Link to="/collections" className="mt-8 inline-block border-b border-blue pb-2 text-sm font-semibold text-blue md:mt-10">Explore every series ↗</Link></div></section>

    <section className="border-t border-ink/10 bg-[#e9edef] py-20 md:py-28" aria-labelledby="pieces-heading"><div className="wrap"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm font-medium text-blue">From the catalogue</p><h2 id="pieces-heading" className="mt-3 text-4xl font-medium tracking-[-.05em] md:text-6xl">Selected pieces.</h2></div><Link to="/products" className="border-b border-blue pb-2 text-sm font-semibold text-blue">View all {catalog.products.length} products ↗</Link></div><div className="mt-10"><FeaturedProductsRail products={featured} /></div></div></section>
  </>;
}
