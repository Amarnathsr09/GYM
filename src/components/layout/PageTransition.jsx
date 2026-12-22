import { motion } from 'framer-motion';
import { EASE } from '../../lib/utils.js';

/** Fades pages in and out when the route changes (used inside <AnimatePresence mode="wait">). */
export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
