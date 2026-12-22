import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import useFocusTrap from '../../hooks/useFocusTrap.js';
import useLockBodyScroll from '../../hooks/useLockBodyScroll.js';
import { EASE } from '../../lib/utils.js';

/** Accessible dialog: focus trap, Escape / backdrop to close, body scroll lock. Bottom sheet on mobile. */
export default function Modal({ open, onClose, labelledBy, children }) {
  const panelRef = useRef(null);
  useLockBodyScroll(open);
  useFocusTrap(panelRef, open, { onEscape: onClose });

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal"
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/10 bg-graphite sm:rounded-3xl"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-ink/80 text-bone backdrop-blur transition-colors hover:bg-brand hover:text-ink"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
