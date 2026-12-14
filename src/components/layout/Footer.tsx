import { Link } from 'react-router';
import { childCategories, rootCategories } from '@/data/catalog';

export function Footer() {
  return (
    <footer className="border-t border-ink/10 pt-14">
      <div className="wrap">
        <div className="grid gap-12 pb-14 md:grid-cols-4">
          <div>
            <img src="/logo-lockup.png" alt="KRIVETY — FOR LUXURY HOME" className="h-36 w-auto" />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-ink/60">
              Bath accessories, shelves and hardware, catalogued in Rajkot, Gujarat.
            </p>
          </div>

          <div>
            <h3 className="text-[9px] font-semibold tracking-[0.2em] uppercase text-ink/60">Explore</h3>
            <ul className="mt-4 space-y-1 text-sm text-ink/70">
              <li><Link to="/collections">Products</Link></li>
              <li><Link to="/collections">Collections</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] font-semibold tracking-[0.2em] uppercase text-ink/60">Categories</h3>
            <ul className="mt-4 space-y-1 text-sm text-ink/70">
              {rootCategories().map((category) => (
                <li key={category.id}>
                  <Link to={`/collections/${category.id}`}>{category.name}</Link>
                  <ul className="ml-3 mt-1 space-y-1 text-xs text-ink/50">
                    {childCategories(category.id).map((child) => (
                      <li key={child.id}>
                        <Link to={`/collections/${child.id}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] font-semibold tracking-[0.2em] uppercase text-ink/60">Contact</h3>
            <address className="mt-4 text-sm not-italic leading-relaxed text-ink/60">
              Shree Hari Enterprise
              Rajkot 360022
              Gujarat, India
            </address>
            <a href="tel:+918000145004" className="mt-3 block text-sm text-ink/70">+91 80001 45004</a>
            <a href="https://www.krivetyhardware.com" className="mt-1 block text-sm text-ink/70">
              krivetyhardware.com
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 py-6 text-[11px] text-ink/60">
          <span>© 2026 Shree Hari Enterprise · Rajkot, Gujarat</span>
          <span>FOR LUXURY HOME</span>
          <span className="rounded-full border border-ink/15 px-3 py-1 font-semibold tracking-[0.14em] uppercase">
            Development build
          </span>
        </div>
      </div>
    </footer>
  );
}
