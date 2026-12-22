import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router';
import { EnquiryBand } from '@/components/layout/EnquiryBand';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SmoothScroll, scrollToTop } from '@/components/motion/SmoothScroll';
import { Home } from '@/pages/Home';

const Collections = lazy(() => import('@/pages/Collections').then((module) => ({ default: module.Collections })));
const Category = lazy(() => import('@/pages/Category').then((module) => ({ default: module.Category })));
const Product = lazy(() => import('@/pages/Product').then((module) => ({ default: module.Product })));
const Products = lazy(() => import('@/pages/Products').then((module) => ({ default: module.Products })));
const About = lazy(() => import('@/pages/About').then((module) => ({ default: module.About })));
const Contact = lazy(() => import('@/pages/Contact').then((module) => ({ default: module.Contact })));
const NotFound = lazy(() => import('@/pages/NotFound').then((module) => ({ default: module.NotFound })));

const titles: Record<string, string> = {
  '/': 'KRIVETY — For Luxury Home',
  '/collections': 'Catalogue — KRIVETY',
  '/products': 'Products — KRIVETY',
  '/about': 'About — KRIVETY',
  '/contact': 'Contact — KRIVETY',
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) scrollToTop(true);
    document.title = titles[pathname] ?? 'KRIVETY — For Luxury Home';
  }, [pathname, hash]);

  return null;
}

function SeriesRedirect() {
  const { categoryId = '' } = useParams();
  return <Navigate to={`/collections/${categoryId}`} replace />;
}

function Layout() {
  const { pathname } = useLocation();

  return (
    <SmoothScroll>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <RouteEffects />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense
          fallback={
            <div className="wrap py-24 text-sm text-ink/50" role="status">
              Loading…
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      {pathname !== '/contact' && <EnquiryBand />}
      <Footer />
    </SmoothScroll>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="collections" element={<Collections />} />
          <Route path="products" element={<Products />} />
          <Route path="collections/series/:categoryId" element={<SeriesRedirect />} />
          <Route path="collections/:categoryId" element={<Category />} />
          <Route path="products/:slug" element={<Product />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
