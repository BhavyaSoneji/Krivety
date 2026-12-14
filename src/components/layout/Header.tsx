import { Link, NavLink } from 'react-router';
import { Button } from '@/components/ui/Button';

const links = [
  { label: 'Products', to: '/collections' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-chalk/90 backdrop-blur-md">
      <div className="wrap flex h-[68px] items-center justify-between gap-6 md:h-[86px]">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="KRIVETY — FOR LUXURY HOME">
          <img src="/logo-mark.png" alt="" className="h-7 w-auto md:h-8" />
          <span className="flex flex-col gap-0.5">
            <img src="/logo-wordmark.png" alt="KRIVETY" className="h-3.5 w-auto md:h-4" />
            <span className="text-[8px] font-semibold tracking-[0.27em] text-ink/60">FOR LUXURY HOME</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-xs font-medium transition-colors hover:text-blue ${isActive ? 'text-blue' : 'text-ink/70'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button to="/contact" className="hidden sm:inline-flex">
            Enquire
          </Button>
          <Link to="/collections" className="text-[10px] font-semibold tracking-[0.18em] uppercase lg:hidden">
            Browse
          </Link>
        </div>
      </div>
    </header>
  );
}
