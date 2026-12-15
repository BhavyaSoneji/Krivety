import { Link } from 'react-router';
import { childCategories, rootCategories } from '@/data/catalog';

export function Footer() {
  const companyLinks = [
    { label: 'Catalogue', to: '/collections' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="border-t border-ink/10 pt-14 md:pt-20">
      <div className="wrap">
        <div className="grid gap-12 pb-14 md:grid-cols-[1.15fr_0.7fr_1.3fr_0.95fr] md:gap-10">
          <div>
            <img src="/logo-lockup.png" alt="KRIVETY — FOR LUXURY HOME" className="h-32 w-auto md:h-36" />
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-ink/60">
              Bath accessories, shelves and door hardware. Based in Rajkot, Gujarat, with MRP prices shown openly.
            </p>
          </div>

          <div>
            <h3 className="text-[9px] font-semibold tracking-[0.2em] text-ink/50 uppercase">Site</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="transition-colors hover:text-blue">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] font-semibold tracking-[0.2em] text-ink/50 uppercase">Catalogue</h3>
            <ul className="mt-4 space-y-4 text-sm text-ink/75">
              {rootCategories().map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/collections/${category.id}`}
                    className="font-medium text-ink transition-colors hover:text-blue"
                  >
                    {category.name}
                  </Link>
                  <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-ink/55">
                    {childCategories(category.id).map((child) => (
                      <li key={child.id}>
                        <Link to={`/collections/${child.id}`} className="transition-colors hover:text-blue">
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] font-semibold tracking-[0.2em] text-ink/50 uppercase">Contact</h3>
            <address className="mt-4 text-sm leading-relaxed text-ink/65 not-italic">
              Shree Hari Enterprise
              <br />
              Rajkot 360022
              <br />
              Gujarat, India
            </address>
            <a
              href="tel:+918000145004"
              className="mt-4 block text-sm font-medium text-ink transition-colors hover:text-blue"
            >
              +91 80001 45004
            </a>
            <a
              href="https://www.krivetyhardware.com"
              className="mt-1 block text-sm text-ink/65 transition-colors hover:text-blue"
            >
              krivetyhardware.com
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink/10 py-6 text-[11px] text-ink/55">
          <span>© 2026 Shree Hari Enterprise · Rajkot, Gujarat</span>
          <span className="font-semibold tracking-[0.22em] text-ink/65 uppercase">For Luxury Home</span>
        </div>
      </div>
    </footer>
  );
}
