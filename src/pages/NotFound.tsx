import { Link } from 'react-router';
import { IconArrowUpRight } from '@/components/ui/Icons';

export function NotFound() {
  return (
    <div className="wrap py-24 md:py-36">
      <p className="code text-[11px] tracking-[0.16em] text-ink/45">404</p>
      <h1 className="display mt-4 text-5xl md:text-7xl">Page not found.</h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60">
        The page you were looking for isn’t here. The catalogue carries every collection, series and product.
      </p>
      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[11px] font-semibold tracking-[0.16em] uppercase">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 border-b border-ink/25 pb-1 transition-colors hover:border-ink"
        >
          Home
          <IconArrowUpRight size={14} />
        </Link>
        <Link
          to="/collections"
          className="inline-flex min-h-11 items-center gap-2 border-b border-ink/25 pb-1 text-blue transition-colors hover:border-blue"
        >
          Catalogue
          <IconArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
