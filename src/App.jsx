/* ============================================
   APP — Root Application Component
   React Router setup with lazy-loaded pages,
   animated transitions, and global layout.
   ============================================ */
import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

/* ---------- Lazy-loaded Pages ---------- */
const Home = lazy(() => import('./pages/Home'));
const ArtPortfolio = lazy(() => import('./pages/ArtPortfolio'));
const ArtGallery = lazy(() => import('./pages/ArtGallery'));
const Professional = lazy(() => import('./pages/Professional'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

/* ---------- Loading Fallback ---------- */
const PageLoader = () => (
  <div className="page-loader">
    <div className="page-loader__spinner" />
  </div>
);

/* ---------- App Component ---------- */
function App() {
  const location = useLocation();

  /* Determine nav & footer variant based on route.
     Art-related pages use dark backgrounds → light nav text. */
  const darkBgRoutes = ['/art', '/art/gallery'];
  const isDarkBg = darkBgRoutes.some((route) => location.pathname.startsWith(route));
  const navVariant = isDarkBg ? 'light' : 'dark';
  const footerVariant = isDarkBg ? 'light' : 'dark';

  return (
    <>
      {/* Scroll restoration on route change */}
      <ScrollToTop />

      {/* Fixed navigation */}
      <Navbar variant={navVariant} />

      {/* Page content with animated transitions */}
      <main>
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageLoader />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/art" element={<ArtPortfolio />} />
              <Route path="/art/gallery" element={<ArtGallery />} />
              <Route path="/art-portfolio" element={<Navigate to="/art" replace />} />
              <Route path="/professional" element={<Professional />} />
              <Route path="/professional-portfolio" element={<Navigate to="/professional" replace />} />
              <Route path="/projects" element={<Navigate to="/professional#projects" replace />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {/* Fallback to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>

      {/* Global footer */}
      <Footer variant={footerVariant} />
    </>
  );
}

export default App;
