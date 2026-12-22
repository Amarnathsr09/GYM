import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import IntroVideo, { shouldPlayIntro } from './components/intro/IntroVideo.jsx';
import Footer from './components/layout/Footer.jsx';
import Navbar from './components/layout/Navbar.jsx';
import PageTransition from './components/layout/PageTransition.jsx';
import WhatsAppButton from './components/layout/WhatsAppButton.jsx';
import { IntroContext } from './context/IntroContext.js';
import useLockBodyScroll from './hooks/useLockBodyScroll.js';
import { matchPath, useRouter } from './lib/router.jsx';
import { scrollToTopInstant } from './lib/utils.js';
import AboutPage from './pages/AboutPage.jsx';
import BlogDetailPage from './pages/BlogDetailPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import GymVlogsPage from './pages/GymVlogsPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PlansPage from './pages/PlansPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import TrainersPage from './pages/TrainersPage.jsx';

const ROUTES = [
  { path: '/', Component: HomePage },
  { path: '/about', Component: AboutPage },
  { path: '/services', Component: ServicesPage },
  { path: '/plans', Component: PlansPage },
  { path: '/gym-vlogs', Component: GymVlogsPage },
  { path: '/facilities', Component: GymVlogsPage }, // old address still works
  { path: '/trainers', Component: TrainersPage },
  { path: '/blog', Component: BlogPage },
  { path: '/blog/:slug', Component: BlogDetailPage },
  { path: '/contact', Component: ContactPage },
];

function resolve(pathname) {
  for (const route of ROUTES) {
    const params = matchPath(route.path, pathname);
    if (params) return { Component: route.Component, params };
  }
  return { Component: NotFoundPage, params: {} };
}

/** <main> landmark; after client-side navigation it takes focus so screen readers announce the new page. */
function PageMain({ focusOnMount, children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (focusOnMount) ref.current?.focus({ preventScroll: true });
  }, [focusOnMount]);
  return (
    <main id="main" ref={ref} tabIndex={-1} className="outline-none">
      {children}
    </main>
  );
}

export default function App() {
  const { pathname } = useRouter();
  const [introDone, setIntroDone] = useState(() => !shouldPlayIntro(pathname));
  const firstPath = useRef(pathname);
  const hasNavigated = useRef(false);
  if (pathname !== firstPath.current) hasNavigated.current = true;

  useLockBodyScroll(!introDone);
  const { Component, params } = resolve(pathname);

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={introDone}>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />

        <AnimatePresence mode="wait" onExitComplete={scrollToTopInstant}>
          <PageTransition key={pathname}>
            <PageMain focusOnMount={hasNavigated.current}>
              <Component params={params} />
            </PageMain>
            <Footer />
          </PageTransition>
        </AnimatePresence>

        <WhatsAppButton />

        <AnimatePresence>
          {!introDone && <IntroVideo key="intro" onFinish={() => setIntroDone(true)} />}
        </AnimatePresence>
      </IntroContext.Provider>
    </MotionConfig>
  );
}
