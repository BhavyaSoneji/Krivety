import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';
import { catalog } from '@/data/catalog';

export function Products() {
  return <div className="bg-chalk"><header className="wrap border-b border-ink/10 pb-10 pt-16 md:pb-16 md:pt-24"><p className="text-sm text-blue">KRIVETY products</p><div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h1 className="max-w-3xl text-5xl font-medium tracking-[-.055em] md:text-7xl">Find the right detail.</h1><p className="max-w-xs text-sm leading-relaxed text-ink/65">Explore {catalog.products.length} pieces. Search by name or SKU, then narrow by collection and finish.</p></div></header><section className="wrap py-10 md:py-16" aria-label="Browse products"><CatalogExplorer products={catalog.products} showRangeFilter twoColumnsOnMobile /></section></div>;
}
