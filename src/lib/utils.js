import { site } from '../config/site.js';

/** Resolve a file inside /public so it works with any Vite `base` setting. */
export const asset = (path = '') => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

/** Shared animation settings (Framer Motion). */
export const EASE = [0.22, 1, 0.36, 1];
export const VIEWPORT = { once: true, margin: '0px 0px -10% 0px' };
export const fadeUp = (delay = 0, y = 28) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
  transition: { duration: 0.7, delay, ease: EASE },
});

export const formatDate = (iso) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${iso}T00:00:00`));

export const whatsappLink = (message = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

/** Scroll to top without the smooth-scroll animation (used between page transitions). */
export function scrollToTopInstant() {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  root.style.scrollBehavior = previous;
}

export const JOIN_LINK = '/contact';
