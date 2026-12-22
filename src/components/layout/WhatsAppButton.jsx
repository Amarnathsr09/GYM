import { AnimatePresence, motion } from 'framer-motion';
import { useIntroDone } from '../../context/IntroContext.js';
import { EASE, whatsappLink } from '../../lib/utils.js';
import { WhatsAppIcon } from '../ui/BrandIcons.jsx';

/** Floating WhatsApp enquiry button. Number + message come from config/site.js. */
export default function WhatsAppButton() {
  const introDone = useIntroDone();

  return (
    <AnimatePresence>
      {introDone && (
        <motion.div
          key="whatsapp"
          className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.45, ease: EASE }}
        >
          <motion.a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp (opens in a new tab)"
            className="group relative grid size-14 place-items-center rounded-full bg-brand text-ink shadow-[0_12px_32px_-10px_rgba(255,225,27,0.5)]"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.2 }}
          >
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-brand/50 motion-safe:animate-pulse-ring" />
            <WhatsAppIcon className="relative size-7" />
            <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-bone px-3.5 py-1.5 text-sm font-semibold text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
              Chat on WhatsApp
            </span>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
