import { BrowserRouter, Outlet, Route, Routes } from 'react-router';
import { EnquiryBand } from '@/components/layout/EnquiryBand';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { About } from '@/pages/About';
import { Category } from '@/pages/Category';
import { Collections } from '@/pages/Collections';
import { Contact } from '@/pages/Contact';
import { Home } from '@/pages/Home';
import { NotFound } from '@/pages/NotFound';
import { Product } from '@/pages/Product';
import { Series } from '@/pages/Series';

function Layout() {
  return (
    <SmoothScroll>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <EnquiryBand />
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
          <Route path="collections/series/:categoryId" element={<Series />} />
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
