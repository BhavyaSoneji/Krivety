import { Link } from 'react-router';
import { rootCategories } from '@/data/catalog';

export function Footer() {
  const companyLinks = [
    { label: 'Catalogue', to: '/collections' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="border-t border-ink/10 pt-12 md:pt-16">
      <div className="wrap">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.3fr_0.7fr_0.9fr_1fr] md:gap-8">
          <div>
            <img src="/logo-lockup.png" alt="KRIVETY — FOR LUXURY HOME" className="h-24 w-auto md:h-28" />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-ink/60">
              Bath accessories, shelves and door hardware from Rajkot, Gujarat.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Site</h3>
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
            <h3 className="text-sm font-semibold text-ink">Collections</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              {rootCategories().map((category) => (
                <li key={category.id}>
                  <Link to={`/collections/${category.id}`} className="transition-colors hover:text-blue">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Contact</h3>
            <address className="mt-4 text-sm leading-relaxed text-ink/65 not-italic">
              Shree Hari Enterprise
              <br />
              Rajkot 360022, Gujarat, India
            </address>
            <a
              href="tel:+918000145004"
              className="mt-3 block text-sm font-medium text-ink transition-colors hover:text-blue"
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
          <Link to="/about#website-credits" className="inline-flex min-h-11 items-center border-b border-ink/30 text-ink/70 transition-colors hover:border-blue hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue">Website credits ↗</Link>
          <span className="hidden font-semibold text-ink/65 md:inline">For Luxury Home</span>
        </div>
      </div>
    </footer>
  );
}
