import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { Button } from '@/components/ui/Button';
import { IconArrowRight, IconClose, IconMenu, IconPhone } from '@/components/ui/Icons';
import { cn } from '@/lib/cn';

const links = [
  { label: 'Collections', to: '/collections' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function Brand({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="KRIVETY — FOR LUXURY HOME">
      <img
        src="/logo-mark.png"
        alt=""
        width="129" height="123"
        className={cn('block h-8 w-[34px] shrink-0 object-contain transition-[filter] duration-300 md:h-9 md:w-[38px]', light && 'brightness-0 invert')}
      />
      <span className="flex shrink-0 flex-col gap-1">
        <img
          src="/logo-wordmark.png"
          alt="KRIVETY"
          width="350" height="77"
          className={cn('block h-auto w-[86px] shrink-0 object-contain transition-[filter] duration-300 md:w-[105px]', light && 'brightness-0 invert')}
        />
        <span className={cn('whitespace-nowrap text-[7px] font-semibold tracking-[0.24em] md:text-[8px]', light ? 'text-chalk/75' : 'text-ink/60')}>
          FOR LUXURY HOME
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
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
  const fallback = pathname.startsWith('/products/') ? '/products' : pathname.startsWith('/collections/') ? '/collections' : '/';
  const goBack = () => {
    if (typeof window.history.state?.idx === 'number' && window.history.state.idx > 0) navigate(-1);
    else navigate(fallback);
  };

  return (
    <>
      <header
        data-surface={surface}
        className={cn(
          'sticky top-0 z-50 transition-colors duration-300',
          overHero
            ? 'bg-transparent text-chalk'
            : 'border-b border-ink/10 bg-chalk/95 text-ink backdrop-blur-md',
        )}
      >
        <div className="wrap flex h-[var(--head-h)] items-center justify-between gap-6">
          <Brand light={overHero} />

          <nav aria-label="Primary" className={cn('hidden items-center gap-1 rounded-full p-1.5 lg:flex', overHero ? 'bg-transparent' : 'border border-ink/10 bg-white/75 shadow-[0_4px_20px_rgba(15,36,48,.04)]')}>
            {links.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'relative isolate rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors duration-300',
                    overHero
                      ? isActive
                        ? 'text-ink'
                        : 'text-chalk/75 hover:bg-chalk/10 hover:text-chalk'
                      : isActive
                        ? 'text-chalk'
                        : 'text-ink/65 hover:bg-ink/5 hover:text-ink',
                  )
                }
              >
                {({ isActive }) => <>{isActive && <motion.span layoutId="nav-active" className={cn('absolute inset-0 -z-10 rounded-full', overHero ? 'bg-chalk' : 'bg-ink')} transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}{link.label}</>}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <a
              href="tel:+918000145004"
              aria-label="Call KRIVETY at +91 80001 45004"
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden',
                overHero ? 'text-chalk hover:bg-chalk/10' : 'text-ink hover:bg-ink/5',
              )}
            >
              <IconPhone size={18} />
            </a>
            <Button to="/contact" variant={overHero ? 'light' : 'outline'} className="hidden lg:inline-flex">
              Get in touch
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

      {pathname !== '/' && !open && (
        <button
          type="button"
          onClick={goBack}
          aria-label="Go back"
          className="fixed left-4 top-[calc(var(--head-h)+12px)] z-[60] inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-chalk/95 p-0 text-ink shadow-[0_6px_24px_rgba(15,36,48,.14)] backdrop-blur-md transition-transform active:scale-95 lg:hidden"
        >
          <IconArrowRight size={27} strokeWidth={1.8} className="rotate-180" />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-surface="dark"
            className="fixed inset-0 z-[70] flex flex-col bg-ink text-chalk lg:hidden"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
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
                  <motion.div key={link.to} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.12 + index * 0.055, duration: 0.38 }}><NavLink
                    key={link.label}
                    to={link.to}
                    className="group flex items-center justify-between gap-5 border-b border-chalk/15 py-5 transition-[padding] duration-300 hover:pl-2"
                  >
                    {({ isActive }) => (
                      <>
                        <span className={cn('display text-4xl sm:text-5xl', isActive ? 'text-chalk' : 'text-chalk/75 group-hover:text-chalk')}>
                          {link.label}
                        </span>
                        <span aria-hidden="true" className="text-2xl text-chalk/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                      </>
                    )}
                  </NavLink></motion.div>
                ))}
              </nav>

              <div className="space-y-3 border-t border-chalk/15 pt-6">
                <p className="text-sm text-chalk/55">Enquiries</p>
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
