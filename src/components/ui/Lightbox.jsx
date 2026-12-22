import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import useFocusTrap from '../../hooks/useFocusTrap.js';
import useLockBodyScroll from '../../hooks/useLockBodyScroll.js';
import { asset } from '../../lib/utils.js';

/** Full-screen viewer for images or videos (items with a `video` field), with arrow keys, swipe, Escape and focus trap. */
/** `openFullLabel` adds a link that opens the image on its own (handy for zooming into posters on a phone). */
export default function Lightbox({ items, index, onClose, onNavigate, openFullLabel }) {
  const open = index !== null && index !== undefined;
  const ref = useRef(null);
  const lastIndex = useRef(0);
  const touchX = useRef(null);
  if (open) lastIndex.current = index;
  const i = lastIndex.current;
  const item = items[i];

  useLockBodyScroll(open);
  useFocusTrap(ref, open, { onEscape: onClose });

  const go = useCallback((step) => onNavigate((i + step + items.length) % items.length), [i, items.length, onNavigate]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const navButton = 'grid size-12 place-items-center rounded-full border border-white/15 bg-ink/70 text-bone backdrop-blur transition-colors hover:border-brand hover:bg-brand hover:text-ink';

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <motion.div
          key="lightbox"
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} — ${item.video ? 'video' : 'image'} ${i + 1} of ${items.length}`}
          className="fixed inset-0 z-[90] flex flex-col bg-black/95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onTouchStart={(event) => { touchX.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const dx = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="text-sm text-mute" aria-live="polite">{i + 1} of {items.length}</p>
            <button type="button" onClick={onClose} aria-label="Close" className={navButton}>
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1 px-4 sm:px-24" onClick={(event) => event.target === event.currentTarget && onClose()}>
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id ?? item.image}
                className="h-full w-full"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {item.video ? (
                  <video className="h-full w-full object-contain" controls autoPlay muted loop playsInline poster={asset(item.image)} aria-label={item.title}>
                    <source src={asset(item.video.mp4)} type="video/mp4" />
                    {item.video.webm && <source src={asset(item.video.webm)} type="video/webm" />}
                  </video>
                ) : (
                  <img src={asset(item.image)} alt={item.title} className="h-full w-full object-contain" />
                )}
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className={`${navButton} absolute left-4 top-1/2 hidden -translate-y-1/2 sm:grid`}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next" className={`${navButton} absolute right-4 top-1/2 hidden -translate-y-1/2 sm:grid`}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 px-5 pb-6 pt-4 sm:justify-center sm:px-8">
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className={`${navButton} sm:hidden`}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <div className="text-center">
              <h2 className="font-display text-2xl uppercase">{item.title}</h2>
              {item.description && <p className="mx-auto mt-1 max-w-xl text-sm text-mute">{item.description}</p>}
              {openFullLabel && !item.video && (
                <a href={asset(item.image)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand hover:text-bone">
                  {openFullLabel} <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Next" className={`${navButton} sm:hidden`}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
