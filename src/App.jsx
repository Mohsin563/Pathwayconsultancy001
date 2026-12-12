import { useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useRevealAll } from './hooks';
import { Nav } from './components/Top';
import { Footer, Lightbox, WhatsAppFab } from './components/Bottom';
import { AboutPage, ContactPage, Home, ServicesPage, StoriesPage } from './pages';

export default function App() {
  const { pathname } = useLocation();
  const [flyer, setFlyer] = useState(null);
  useRevealAll(pathname);
  const openFlyer = (src, title) => setFlyer({ src, title });

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home openFlyer={openFlyer} />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/success-stories" element={<StoriesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
      <Lightbox item={flyer} onClose={() => setFlyer(null)} />
    </>
  );
}
