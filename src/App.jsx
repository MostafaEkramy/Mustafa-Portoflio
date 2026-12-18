import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { DataProvider, useData } from './context/DataContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';

import MouseGlow from './components/ui/MouseGlow';
import ParticlesBackground from './components/ui/ParticlesBackground';
import FloatingShapes from './components/ui/FloatingShapes';
import Loader from './components/ui/Loader';
import ConnectionStatus from './components/ui/ConnectionStatus';
import { ConfirmProvider } from './components/ui/ConfirmDialog';
import ErrorBoundary from './components/ui/ErrorBoundary';

import Home from './pages/Home';

const DEFAULT_SEO = {
  title: 'Mustafa Ekramy — Frontend Developer Portfolio',
  description: 'Premium portfolio of Mustafa Ekramy Mohamed — Frontend Developer & Computer Engineering Student.',
  keywords: 'Mustafa Ekramy, Frontend Developer, React Developer, Portfolio, Computer Engineering',
  ogTitle: 'Mustafa Ekramy — Frontend Developer Portfolio',
  ogDescription: 'Premium portfolio of Mustafa Ekramy Mohamed — Frontend Developer & Computer Engineering Student.',
};

// Resilient lazy import to recover from browser cache corruption or stale Vite chunks
const lazyWithRetry = (importFn) =>
  lazy(async () => {
    try {
      return await importFn();
    } catch (error) {
      console.warn('Dynamic import failed, retrying after cache refresh...', error);
      const retryKey = 'retry_' + window.location.pathname;
      const hasRetried = window.sessionStorage.getItem(retryKey);
      if (!hasRetried) {
        window.sessionStorage.setItem(retryKey, 'true');
        if ('caches' in window) {
          const names = await caches.keys();
          await Promise.all(names.map((n) => caches.delete(n)));
        }
        window.location.reload();
      }
      throw error;
    }
  });

// Lazy load non-home pages for optimal code-splitting and load speed
const CVPage = lazyWithRetry(() => import('./pages/CVPage'));
const ProjectsPage = lazyWithRetry(() => import('./pages/ProjectsPage'));
const AchievementsPage = lazyWithRetry(() => import('./pages/AchievementsPage'));
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage'));

// Lazy load admin pages
const AdminLogin = lazyWithRetry(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazyWithRetry(() => import('./pages/admin/AdminLayout'));
const Dashboard = lazyWithRetry(() => import('./pages/admin/Dashboard'));
const ManageHome = lazyWithRetry(() => import('./pages/admin/ManageHome'));
const ManageCV = lazyWithRetry(() => import('./pages/admin/ManageCV'));
const ManageProjects = lazyWithRetry(() => import('./pages/admin/ManageProjects'));
const ManageAchievements = lazyWithRetry(() => import('./pages/admin/ManageAchievements'));
const NotFound = lazyWithRetry(() => import('./pages/NotFound'));

function PageFallback() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: 'var(--text-tertiary)' }}>
      Loading...
    </div>
  );
}

// Page transition wrapper
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

const SITE_ORIGIN = 'https://mustafa-portoflio.vercel.app';

const PAGE_SEO = {
  '/': {
    title: 'Mustafa Ekramy — Computer & Communications Engineering | Portfolio',
    description:
      'Portfolio of Mustafa Ekramy Mohamed Abdel-Latif — Computer & Communications Engineering Student specializing in Frontend Development, Python & Machine Learning.',
  },
  '/cv': {
    title: 'CV & Resume — Mustafa Ekramy',
    description:
      'Curriculum Vitae of Mustafa Ekramy — Education, technical skills, projects, achievements, and certifications.',
  },
  '/projects': {
    title: 'Projects — Mustafa Ekramy',
    description:
      'Explore web development, React, Firebase, and embedded Arduino projects built by Mustafa Ekramy.',
  },
  '/achievements': {
    title: 'Achievements & Certifications — Mustafa Ekramy',
    description:
      'Competitions, awards, and verified training certifications earned by Mustafa Ekramy.',
  },
  '/contact': {
    title: 'Contact — Mustafa Ekramy',
    description:
      'Get in touch with Mustafa Ekramy via the contact form, email, WhatsApp, or social links.',
  },
};

function updateMeta(selector, attribute, value) {
  const tag = document.head.querySelector(selector);
  if (tag && value) tag.setAttribute(attribute, value);
}

function SeoMeta() {
  const { data } = useData();
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const pageMeta = PAGE_SEO[pathname];
    const baseSeo = { ...DEFAULT_SEO, ...(data.seo || {}) };
    const title = pageMeta?.title || baseSeo.title;
    const description = pageMeta?.description || baseSeo.description;
    const canonicalUrl = `${SITE_ORIGIN}${pathname === '/' ? '/' : pathname}`;

    document.title = title;
    updateMeta('link[rel="canonical"]', 'href', canonicalUrl);
    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[name="keywords"]', 'content', baseSeo.keywords);
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl);
    updateMeta('meta[property="og:title"]', 'content', title);
    updateMeta('meta[property="og:description"]', 'content', description);
    updateMeta('meta[name="twitter:url"]', 'content', canonicalUrl);
    updateMeta('meta[name="twitter:title"]', 'content', title);
    updateMeta('meta[name="twitter:description"]', 'content', description);
  }, [data.seo, location.pathname]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Portfolio Pages */}
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/cv" element={<PageTransition><CVPage /></PageTransition>} />
        <Route path="/projects" element={<PageTransition><ProjectsPage /></PageTransition>} />
        <Route path="/achievements" element={<PageTransition><AchievementsPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="home" element={<ManageHome />} />
          <Route path="profile" element={<ManageHome />} />
          <Route path="hero" element={<ManageHome />} />
          <Route path="about" element={<ManageHome />} />
          <Route path="cv" element={<ManageCV />} />
          <Route path="cv-upload" element={<ManageCV />} />
          <Route path="projects" element={<ManageProjects />} />
          <Route path="achievements" element={<ManageAchievements />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function PortfolioShell() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <SeoMeta />

      {!isAdmin && (
        <>
          <div className="site-gradient-bg" aria-hidden="true" />
          <ParticlesBackground />
          <FloatingShapes />
          <MouseGlow />

          <Navbar />
        </>
      )}

      <div id="main-content">
        <ErrorBoundary>
          <Suspense fallback={<PageFallback />}>
            <AnimatedRoutes />
          </Suspense>
        </ErrorBoundary>
      </div>

      {!isAdmin && (
        <>
          <Footer />
          <ScrollToTop />
          <ConnectionStatus />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <DataProvider>
          <ConfirmProvider>
            <Router>
              <Loader />
              <PortfolioShell />
            </Router>
          </ConfirmProvider>
        </DataProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
