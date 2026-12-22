import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';
import { site } from '../../config/site.js';
import { navLinks } from '../../data/navigation.js';
import useFocusTrap from '../../hooks/useFocusTrap.js';
import useLockBodyScroll from '../../hooks/useLockBodyScroll.js';
import { Link, isActivePath, useRouter } from '../../lib/router.jsx';
import { EASE, JOIN_LINK, whatsappLink } from '../../lib/utils.js';
import { WhatsAppIcon } from '../ui/BrandIcons.jsx';
import Button from '../ui/Button.jsx';
import Logo from '../ui/Logo.jsx';
import SocialLinks from '../ui/SocialLinks.jsx';

export default function Navbar() {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Close the mobile menu if the screen grows past the breakpoint.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = (event) => event.matches && setOpen(false);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useLockBodyScroll(open);
  useFocusTrap(wrapperRef, open, { onEscape: () => setOpen(false), initialFocus: firstLinkRef });

  const solid = scrolled || open;

  return (
    <div ref={wrapperRef}>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding] duration-500 ${
          solid ? 'border-white/8 bg-ink/85 py-3 backdrop-blur-xl' : 'border-transparent bg-transparent py-5'
        } ${open ? 'bg-ink backdrop-blur-none' : ''}`}
      >
        <nav aria-label="Primary" className="container-x flex items-center justify-between gap-6">
          <Link to="/" aria-label={`${site.brand.fullName} — home`} className="shrink-0 rounded-lg">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const active = isActivePath(link.to, pathname);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={active ? 'page' : undefined}
                    className={`relative block rounded-full px-2.5 py-2 text-[14.5px] font-medium transition-colors duration-300 xl:px-3.5 ${active ? 'text-bone' : 'text-bone/65 hover:text-bone'}`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand transition-transform duration-300 xl:inset-x-3.5 ${active ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button to={JOIN_LINK} size="sm">Join Now</Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full border border-white/15 text-bone transition-colors hover:border-brand hover:text-brand lg:hidden"
            >
              {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            className="fixed inset-0 z-[45] overflow-y-auto bg-ink px-5 pb-10 pt-24 sm:px-10 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((link, index) => {
                  const active = isActivePath(link.to, pathname);
                  return (
                    <motion.li
                      key={link.to}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + index * 0.04, duration: 0.4, ease: EASE }}
                    >
                      <Link
                        ref={index === 0 ? firstLinkRef : undefined}
                        to={link.to}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between border-b border-white/8 py-4 font-display text-3xl uppercase transition-colors sm:text-4xl ${active ? 'text-brand' : 'text-bone hover:text-brand'}`}
                      >
                        {link.label}
                        <ArrowUpRight aria-hidden="true" className="size-6 opacity-60" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-10 space-y-6">
              <Button to={JOIN_LINK} onClick={() => setOpen(false)} wrapClassName="w-full" className="w-full">
                Join Now
              </Button>
              <div className="space-y-3 text-mute">
                <a href={site.contact.phoneHref} className="flex items-center gap-3 hover:text-brand">
                  <Phone aria-hidden="true" className="size-4 text-brand" /> {site.contact.phone}
                </a>
                {site.contact.email && (
                  <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 hover:text-brand">
                    <Mail aria-hidden="true" className="size-4 text-brand" /> {site.contact.email}
                  </a>
                )}
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand">
                  <WhatsAppIcon className="size-4 text-brand" /> WhatsApp us
                </a>
              </div>
              <SocialLinks />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
