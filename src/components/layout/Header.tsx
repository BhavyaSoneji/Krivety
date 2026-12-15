import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const links = [
  { label: 'Products', to: '/collections' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { pathname } = useLocation();
  const [overHero, setOverHero] = useState(false);

  useEffect(() => {
    const update = () => {
      setOverHero(pathname === '/' && window.scrollY < window.innerHeight - 120);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        overHero
          ? 'border-chalk/15 bg-transparent text-chalk'
          : 'border-ink/10 bg-chalk/90 text-ink backdrop-blur-md',
      )}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-6 md:h-[86px]">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="KRIVETY — FOR LUXURY HOME">
          <img
            src="/logo-mark.png"
            alt=""
            className={cn('h-7 w-auto transition-all duration-300 md:h-8', overHero && 'brightness-0 invert')}
          />
          <span className="flex flex-col gap-0.5">
            <img
              src="/logo-wordmark.png"
              alt="KRIVETY"
              className={cn('h-3.5 w-auto transition-all duration-300 md:h-4', overHero && 'brightness-0 invert')}
            />
            <span className={cn('text-[8px] font-semibold tracking-[0.27em]', overHero ? 'text-chalk/70' : 'text-ink/60')}>
              FOR LUXURY HOME
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'text-xs font-medium transition-colors',
                  overHero
                    ? isActive
                      ? 'text-sky'
                      : 'text-chalk/75 hover:text-chalk'
                    : isActive
                      ? 'text-blue'
                      : 'text-ink/70 hover:text-ink',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button
            to="/contact"
            className={cn(
              'hidden sm:inline-flex',
              overHero && 'border-chalk/50 text-chalk hover:bg-chalk hover:text-ink',
            )}
          >
            Enquire
          </Button>
          <Link
            to="/collections"
            className={cn(
              'text-[10px] font-semibold tracking-[0.18em] uppercase lg:hidden',
              overHero ? 'text-chalk/80' : 'text-ink/70',
            )}
          >
            Browse
          </Link>
        </div>
      </div>
    </header>
  );
}
