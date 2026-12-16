import { useEffect, useId, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ProductCard } from '@/components/ui/ProductCard';
import { IconSearch } from '@/components/ui/Icons';
import {
  priceRange,
  productFinishes,
  rootCategories,
  rootCategoryId,
  type Product,
} from '@/data/catalog';

type SortKey = 'catalogue' | 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'catalogue', label: 'Catalogue order' },
  { value: 'name-asc', label: 'Name A–Z' },
  { value: 'name-desc', label: 'Name Z–A' },
  { value: 'price-asc', label: 'MRP low to high' },
  { value: 'price-desc', label: 'MRP high to low' },
];

const PAGE_SIZE = 24;

export function CatalogExplorer({
  products,
  showRangeFilter = false,
  twoColumnsOnMobile = false,
  className,
}: {
  products: Product[];
  showRangeFilter?: boolean;
  twoColumnsOnMobile?: boolean;
  className?: string;
}) {
  const [params, setParams] = useSearchParams();
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const searchId = useId();
  const finishId = useId();
  const sortId = useId();

  const urlQ = params.get('q') ?? '';
  const [query, setQuery] = useState(urlQ);
  const range = showRangeFilter ? (params.get('range') ?? 'all') : 'all';
  const finish = params.get('finish') ?? 'all';
  const sort = (params.get('sort') as SortKey | null) ?? 'catalogue';

  const update = (key: string, value: string, emptyValue = 'all') => {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (!value || value === emptyValue || (key === 'sort' && value === 'catalogue')) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      },
      { replace: true },
    );
  };

  // Keep the search field responsive while typing, then mirror it into the URL.
  useEffect(() => {
    setQuery(urlQ);
  }, [urlQ]);

  useEffect(() => {
    if (query === urlQ) return undefined;
    const timer = window.setTimeout(() => {
      update('q', query, '');
    }, 180);
    return () => window.clearTimeout(timer);
  }, [query, urlQ]);

  const availableFinishes = useMemo(() => {
    const values = new Set<string>();
    for (const product of products) {
      for (const value of productFinishes(product)) values.add(value);
    }
    return Array.from(values).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const availableRanges = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of products) {
      const id = rootCategoryId(product.category_id);
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    return rootCategories()
      .filter((category) => counts.has(category.id))
      .map((category) => ({ id: category.id, name: category.name, count: counts.get(category.id) ?? 0 }));
  }, [products]);

  const filtered = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list = products.filter((product) => {
      if (showRangeFilter && range !== 'all' && rootCategoryId(product.category_id) !== range) return false;
      if (finish !== 'all' && !productFinishes(product).includes(finish)) return false;
      if (!tokens.length) return true;
      const haystack = [
        product.name,
        product.sku,
        product.product_type,
        product.series ?? '',
        product.category_path,
        ...product.options.flatMap((option) => option.values),
        ...product.variants.map((variant) => variant.sku),
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });

    const sorted = [...list];
    if (sort === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'name-desc') sorted.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === 'price-asc') {
      sorted.sort((a, b) => (priceRange(a)?.min ?? 0) - (priceRange(b)?.min ?? 0));
    }
    if (sort === 'price-desc') {
      sorted.sort((a, b) => (priceRange(b)?.min ?? 0) - (priceRange(a)?.min ?? 0));
    }
    return sorted;
  }, [products, query, range, finish, sort, showRangeFilter]);

  const suggestions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (needle.length < 2) return [];
    return products.filter((product) =>
      product.name.toLowerCase().includes(needle) ||
      product.sku.toLowerCase().includes(needle) ||
      product.variants.some((variant) => variant.sku.toLowerCase().includes(needle)),
    ).sort((a, b) => {
      const aExact = a.sku.toLowerCase().startsWith(needle) || a.name.toLowerCase().startsWith(needle);
      const bExact = b.sku.toLowerCase().startsWith(needle) || b.name.toLowerCase().startsWith(needle);
      return Number(bExact) - Number(aExact);
    }).slice(0, 5);
  }, [products, query]);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, range, finish, sort]);

  const hasFilters = Boolean(query) || range !== 'all' || finish !== 'all' || sort !== 'catalogue';
  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  const clearFilters = () => {
    setQuery('');
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        for (const key of ['q', 'range', 'finish', 'sort']) next.delete(key);
        return next;
      },
      { replace: true },
    );
  };

  return (
    <div className={className}>
      <div className="rounded-2xl border border-ink/10 bg-porcelain/70 p-4 md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="relative w-full lg:max-w-md" onFocus={() => setSuggestionsOpen(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setSuggestionsOpen(false); }}>
            <label htmlFor={searchId} className="sr-only">
              Search products
            </label>
            <IconSearch
              size={17}
              className="pointer-events-none absolute top-6 left-4 -translate-y-1/2 text-ink/45"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => { if (event.key === 'Escape') setSuggestionsOpen(false); }}
              placeholder="Search by name, code or finish"
              autoComplete="off"
              className="h-12 w-full rounded-lg border border-ink/15 bg-porcelain pr-4 pl-11 text-sm placeholder:text-ink/40 focus:border-ink"
            />
            {suggestionsOpen && suggestions.length > 0 && <div className="absolute inset-x-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-lg border border-ink/15 bg-white shadow-xl" role="region" aria-label="Matching products">
              {suggestions.map((product) => <Link key={product.id} to={`/products/${product.slug}`} className="flex items-center justify-between gap-4 border-b border-ink/10 px-4 py-3 text-sm last:border-0 hover:bg-chalk focus:bg-chalk"><span className="truncate">{product.name}</span><span className="shrink-0 font-mono text-xs text-ink/55">{product.sku}</span></Link>)}
            </div>}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <label htmlFor={finishId} className="flex items-center gap-2.5 text-xs">
              <span className="eyebrow-text">Finish</span>
              <select
                id={finishId}
                value={finish}
                onChange={(event) => update('finish', event.target.value)}
                className="h-11 rounded-full border border-ink/15 bg-porcelain px-4 text-xs"
              >
                <option value="all">All finishes</option>
                {availableFinishes.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>

            <label htmlFor={sortId} className="flex items-center gap-2.5 text-xs">
              <span className="eyebrow-text">Sort</span>
              <select
                id={sortId}
                value={sort}
                onChange={(event) => update('sort', event.target.value)}
                className="h-11 rounded-full border border-ink/15 bg-porcelain px-4 text-xs"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {showRangeFilter && availableRanges.length > 1 && (
          <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by collection">
            <button
              type="button"
              onClick={() => update('range', 'all')}
              aria-pressed={range === 'all'}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-colors ${
                range === 'all'
                  ? 'border-ink bg-ink text-chalk'
                  : 'border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink'
              }`}
            >
              All
              <span className="tabular-nums opacity-60">{products.length}</span>
            </button>
            {availableRanges.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => update('range', item.id)}
                aria-pressed={range === item.id}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-colors ${
                  range === item.id
                    ? 'border-ink bg-ink text-chalk'
                    : 'border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink'
                }`}
              >
                {item.name}
                <span className="tabular-nums opacity-60">{item.count}</span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink/55" role="status" aria-live="polite">
            Showing {shown.length} of {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            {filtered.length !== products.length ? ` · ${products.length} in total` : ''}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-semibold tracking-[0.08em] text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <>
          <div className={`mt-9 grid gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${twoColumnsOnMobile ? 'grid-cols-2 gap-x-3 sm:gap-x-6' : 'gap-x-6'}`}>
            {shown.map((product, index) => (
              <ProductCard key={product.id} product={product} delay={(index % 4) * 0.04} />
            ))}
          </div>

          {remaining > 0 && (
            <div className="mt-14 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => setVisible((value) => value + PAGE_SIZE)}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink/25 px-6 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-ink hover:bg-ink hover:text-chalk"
              >
                Show {Math.min(PAGE_SIZE, remaining)} more
              </button>
              <p className="text-[11px] text-ink/45">
                {shown.length} of {filtered.length} shown
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="mt-9 rounded-2xl border border-ink/10 bg-porcelain/70 px-6 py-16 text-center">
          <p className="font-display text-3xl">No products match those filters.</p>
          <p className="mt-3 text-sm text-ink/55">Try a different code, finish or collection.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-7 inline-flex min-h-11 items-center rounded-full border border-ink/25 px-6 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-ink hover:bg-ink hover:text-chalk"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
