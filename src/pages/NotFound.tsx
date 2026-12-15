import { Button } from '@/components/ui/Button';

export function NotFound() {
  return (
    <div className="wrap py-24 md:py-36">
      <p className="code text-[11px] tracking-[0.16em] text-ink/45">404</p>
      <h1 className="display mt-4 text-5xl md:text-7xl">Page not found.</h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60">
        The page you were looking for isn’t here. The catalogue carries every collection, series and product.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button to="/" variant="outline">
          Home
        </Button>
        <Button to="/collections" variant="solid">
          Catalogue
        </Button>
      </div>
    </div>
  );
}
