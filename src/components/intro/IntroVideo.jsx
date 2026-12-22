import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronsRight } from 'lucide-react';
import { site } from '../../config/site.js';
import { EASE, asset } from '../../lib/utils.js';

const FALLBACK_MS = 2600; // how long the still image shows if the video can't play at all
const START_TIMEOUT_MS = 8000; // give slow connections this long to start the video
const MIDPLAY_STALL_MS = 4000; // if playback freezes this long mid-way, carry on to the site

/** Has this visitor already seen the intro in this browsing session? */
export function shouldPlayIntro(pathname) {
  const { intro } = site;
  if (!intro.enabled) return false;
  if (intro.homeOnly && pathname !== '/') return false;
  try {
    return !window.sessionStorage.getItem(intro.storageKey);
  } catch {
    return true; // storage blocked (private mode) — still show it once per page load
  }
}

/**
 * Full-screen intro: muted autoplay video with the logo, a progress bar and "Skip intro".
 * The video is shown whole (centred on black) so its own emblem is never cropped.
 * It falls back to a still image only if the video really can't play (error, autoplay blocked, or no start after 8 s).
 */
export default function IntroVideo({ onFinish }) {
  const { intro, brand } = site;
  const reduceMotion = useReducedMotion(); // only softens the exit animation; the video still plays
  const [failed, setFailed] = useState(false);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const skipRef = useRef(null);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    try {
      window.sessionStorage.setItem(intro.storageKey, '1');
    } catch {
      /* storage unavailable — nothing to remember */
    }
    onFinish();
  }, [intro.storageKey, onFinish]);

  const fail = useCallback(() => setFailed(true), []);

  // Focus "Skip intro" for keyboard users, Escape skips, and a hard cap so the site is never blocked.
  useEffect(() => {
    skipRef.current?.focus({ preventScroll: true });
    const cap = setTimeout(finish, intro.maxDurationMs);
    const onKey = (event) => event.key === 'Escape' && finish();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(cap);
      window.removeEventListener('keydown', onKey);
    };
  }, [finish, intro.maxDurationMs]);

  // Video playback: start it, recover from slow loads, never sit frozen.
  useEffect(() => {
    if (failed) return undefined;
    const video = videoRef.current;
    if (!video) return undefined;
    video.muted = true; // required for autoplay on iOS / Chrome
    video.defaultMuted = true;

    let started = false;
    let stallTimer;
    const tryPlay = () => {
      const attempt = video.play();
      attempt?.catch((error) => {
        if (error?.name === 'NotAllowedError') fail(); // autoplay blocked (e.g. iPhone Low Power Mode)
      });
    };
    const onPlaying = () => {
      started = true;
      clearTimeout(stallTimer);
    };
    const onWaiting = () => {
      if (!started) return; // still loading the start — the start timeout covers that
      clearTimeout(stallTimer);
      stallTimer = setTimeout(finish, MIDPLAY_STALL_MS);
    };
    const onCanPlay = () => video.paused && !video.ended && tryPlay();
    const startTimer = setTimeout(() => !started && fail(), START_TIMEOUT_MS);

    video.addEventListener('playing', onPlaying);
    video.addEventListener('waiting', onWaiting);
    video.addEventListener('stalled', onWaiting);
    video.addEventListener('canplay', onCanPlay);
    tryPlay();

    // Progress bar is updated directly (no React re-render every frame).
    let frame;
    const tick = () => {
      if (barRef.current && video.duration) barRef.current.style.transform = `scaleX(${video.currentTime / video.duration})`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(stallTimer);
      cancelAnimationFrame(frame);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('waiting', onWaiting);
      video.removeEventListener('stalled', onWaiting);
      video.removeEventListener('canplay', onCanPlay);
    };
  }, [failed, fail, finish]);

  // Fallback: hold the still image briefly, then continue to the site.
  useEffect(() => {
    if (!failed) return undefined;
    const start = performance.now();
    let frame;
    const tick = (time) => {
      const p = Math.min(1, (time - start) / FALLBACK_MS);
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (p < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [failed, finish]);

  // Shown whole, at most twice its native size (464×352) so it stays reasonably sharp.
  const frameClass = 'absolute left-1/2 top-1/2 aspect-[4/3] w-[min(100vw,133.3vh,928px)] -translate-x-1/2 -translate-y-1/2';

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden bg-black"
      role="dialog"
      aria-modal="true"
      aria-label={`${brand.fullName} introduction`}
      initial={{ opacity: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {failed ? (
        <img src={asset(intro.fallbackImage)} alt="" className={`${frameClass} object-contain`} />
      ) : (
        <video
          ref={videoRef}
          className={`${frameClass} object-contain`}
          autoPlay
          muted
          playsInline
          preload="auto"
          poster={asset(intro.poster)}
          onEnded={finish}
          onError={fail}
          aria-hidden="true"
        >
          {/* MP4 (H.264) first: hardware-decoded on every device. WebM is a fallback. */}
          <source src={asset(intro.videoMp4)} type="video/mp4" />
          <source src={asset(intro.videoWebm)} type="video/webm" onError={fail} />
        </video>
      )}
      {/* soft vignette so the video's edges melt into the black background */}
      <div aria-hidden="true" className={`${frameClass} pointer-events-none bg-[radial-gradient(closest-side,transparent_72%,#000_100%)]`} />

      {/* Logo — set in config/site.js */}
      <motion.img
        src={asset(brand.logo)}
        alt={brand.fullName}
        width="320"
        height="106"
        className="absolute left-5 top-5 h-10 w-auto sm:left-10 sm:top-8 sm:h-12"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
      />

      <button
        ref={skipRef}
        type="button"
        onClick={finish}
        className="absolute bottom-8 right-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-black/40 px-5 text-sm font-semibold text-bone backdrop-blur transition-colors hover:border-brand hover:text-brand sm:bottom-10 sm:right-10"
      >
        Skip intro
        <ChevronsRight aria-hidden="true" className="size-4" />
      </button>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
        <div ref={barRef} className="h-full origin-left bg-brand" style={{ transform: 'scaleX(0)' }} />
      </div>
    </motion.div>
  );
}
