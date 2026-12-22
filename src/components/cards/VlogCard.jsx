import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { asset } from '../../lib/utils.js';

const formatDuration = (s) => `0:${String(Math.max(1, Math.round(s))).padStart(2, '0')}`;

/**
 * Vertical video card (like a reel). With `autoplay` it plays silently on loop while on screen;
 * otherwise it previews on mouse hover. Clicking opens the full-screen player.
 * Never auto-plays for visitors who prefer reduced motion.
 */
export default function VlogCard({ vlog, onOpen, autoplay = true }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || !autoplay || reduceMotion || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play()?.catch(() => {});
      else video.pause();
    }, { threshold: 0.4 });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [autoplay, reduceMotion]);

  const hoverPlay = (play) => {
    const video = ref.current;
    if (!video || autoplay || reduceMotion) return;
    if (play) video.play()?.catch(() => {});
    else video.pause();
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => hoverPlay(true)}
      onMouseLeave={() => hoverPlay(false)}
      aria-label={`Play video: ${vlog.title}`}
      aria-haspopup="dialog"
      className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/8 bg-graphite text-left"
    >
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        muted
        loop
        playsInline
        preload="none"
        poster={asset(vlog.image)}
        aria-hidden="true"
        tabIndex={-1}
      >
        {vlog.video.webm && <source src={asset(vlog.video.webm)} type="video/webm" />}
        <source src={asset(vlog.video.mp4)} type="video/mp4" />
      </video>
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/10 to-ink/30" />
      <span aria-hidden="true" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-ink/70 text-bone backdrop-blur transition-colors duration-300 group-hover:bg-brand group-hover:text-ink sm:right-4 sm:top-4 sm:size-11">
        <Play className="ml-0.5 size-4 fill-current" />
      </span>
      {vlog.duration && (
        <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-semibold tabular-nums text-bone backdrop-blur sm:left-4 sm:top-4">
          <span className="sr-only">Length </span>
          {formatDuration(vlog.duration)}
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <h3 className="font-display text-lg font-medium uppercase leading-tight sm:text-xl">{vlog.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-bone/75 sm:text-sm">{vlog.description}</p>
      </div>
    </button>
  );
}
