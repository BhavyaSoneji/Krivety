import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router';
import { Button } from '@/components/ui/Button';
import { IconClose, IconMenu, IconPhone } from '@/components/ui/Icons';
import { cn } from '@/lib/cn';

const links = [
  { label: 'Catalogue', to: '/collections' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function Brand({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="KRIVETY — FOR LUXURY HOME">
      <img
        src="/logo-mark.png"
        alt=""
        className={cn('h-7 w-auto transition-[filter] duration-300 md:h-8', light && 'brightness-0 invert')}
      />
      <span className="flex flex-col gap-0.5">
        <img
          src="/logo-wordmark.png"
          alt="KRIVETY"
          className={cn('h-3.5 w-auto transition-[filter] duration-300 md:h-4', light && 'brightness-0 invert')}
        />
        <span className={cn('text-[8px] font-semibold tracking-[0.27em]', light ? 'text-chalk/75' : 'text-ink/60')}>
          FOR LUXURY HOME
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [overHero, setOverHero] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(focusTimer);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const surface = overHero ? 'dark' : undefined;

  return (
    <>
      <header
        data-surface={surface}
        className={cn(
          'sticky top-0 z-50 border-b transition-colors duration-300',
          overHero
            ? 'border-chalk/15 bg-transparent text-chalk'
            : 'border-ink/10 bg-chalk/90 text-ink backdrop-blur-md',
        )}
      >
        <div className="wrap flex h-[var(--head-h)] items-center justify-between gap-6">
          <Brand light={overHero} />

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {links.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors',
                    'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300',
                    'hover:after:scale-x-100',
                    overHero
                      ? isActive
                        ? 'text-chalk after:scale-x-100'
                        : 'text-chalk/75 hover:text-chalk'
                      : isActive
                        ? 'text-ink after:scale-x-100'
                        : 'text-ink/65 hover:text-ink',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <a
              href="tel:+918000145004"
              className={cn(
                'hidden items-center gap-2 text-[12px] font-medium tabular-nums transition-colors xl:inline-flex',
                overHero ? 'text-chalk/80 hover:text-chalk' : 'text-ink/70 hover:text-ink',
              )}
            >
              <IconPhone size={16} />
              +91 80001 45004
            </a>
            <a
              href="tel:+918000145004"
              aria-label="Call KRIVETY at +91 80001 45004"
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden',
                overHero ? 'text-chalk hover:bg-chalk/10' : 'text-ink hover:bg-ink/5',
              )}
            >
              <IconPhone size={18} />
            </a>
            <Button to="/contact" variant={overHero ? 'light' : 'outline'} className="hidden sm:inline-flex">
              Enquire
            </Button>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-controls="mobile-menu"
              aria-expanded={open}
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden',
                overHero ? 'text-chalk hover:bg-chalk/10' : 'text-ink hover:bg-ink/5',
              )}
            >
              <IconMenu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-surface="dark"
            className="fixed inset-0 z-[70] flex flex-col bg-ink text-chalk lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="wrap flex h-[var(--head-h)] shrink-0 items-center justify-between">
              <Brand light />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-chalk hover:bg-chalk/10"
              >
                <IconClose size={20} />
              </button>
            </div>

            <div className="wrap flex flex-1 flex-col justify-between gap-10 overflow-y-auto pb-8 pt-4">
              <nav aria-label="Mobile" className="border-t border-chalk/15">
                {links.map((link, index) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    className="flex items-baseline gap-5 border-b border-chalk/15 py-5"
                  >
                    {({ isActive }) => (
                      <>
                        <span className="code text-[10px] text-chalk/45">0{index + 1}</span>
                        <span className={cn('display text-5xl', isActive ? 'text-chalk' : 'text-chalk/80')}>
                          {link.label}
                        </span>
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="space-y-3 border-t border-chalk/15 pt-6">
                <p className="eyebrow-text text-chalk/55">Enquiries</p>
                <a href="tel:+918000145004" className="display block text-3xl text-chalk">
                  +91 80001 45004
                </a>
                <p className="text-sm leading-relaxed text-chalk/70">
                  Shree Hari Enterprise
                  <br />
                  Rajkot 360022, Gujarat, India
                </p>
                <a
                  href="https://www.krivetyhardware.com"
                  className="inline-block pt-1 text-sm text-chalk/80 underline decoration-chalk/30 underline-offset-4"
                >
                  krivetyhardware.com
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
