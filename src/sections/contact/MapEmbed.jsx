import { ArrowUpRight, MapPin } from 'lucide-react';
import Reveal from '../../components/ui/Reveal.jsx';
import { site } from '../../config/site.js';

/** Google Maps embed (URL set in config/site.js), styled dark to match the site. */
export default function MapEmbed() {
  // Embedded previews can't load third-party iframes, so they get a drawn placeholder instead.
  const isPreview = import.meta.env.VITE_PREVIEW === 'true';

  return (
    <Reveal className="relative overflow-hidden rounded-3xl border border-white/8 bg-graphite">
      {isPreview ? (
        <div className="relative h-[380px] md:h-[440px]" role="img" aria-label="Map placeholder — the Google Map appears here on the live site">
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 440">
            <rect width="800" height="440" fill="#151515" />
            <g stroke="#262626" strokeWidth="14" fill="none">
              <path d="M-20 120 C200 90 380 160 820 110" /><path d="M-20 300 C240 330 520 260 820 320" /><path d="M180 -20 C200 160 160 300 220 460" /><path d="M560 -20 C540 140 600 300 560 460" />
            </g>
            <g stroke="#1f1f1f" strokeWidth="6" fill="none">
              <path d="M-20 210 L820 200" /><path d="M380 -20 L400 460" /><path d="M-20 40 L820 60" /><path d="M700 -20 L720 460" />
            </g>
            <circle cx="400" cy="205" r="46" fill="#ffe11b" opacity=".12" />
          </svg>
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <span className="grid size-12 place-items-center rounded-full bg-brand text-ink shadow-lg"><MapPin aria-hidden="true" className="size-6" /></span>
            <span className="h-3 w-0.5 bg-brand" />
          </div>
          <p className="absolute inset-x-0 top-6 text-center text-sm text-mute">Live Google Map appears here on your published site.</p>
        </div>
      ) : (
        <iframe
          title={`Map showing the location of ${site.brand.fullName}`}
          src={site.contact.mapEmbedUrl}
          className="h-[380px] w-full grayscale-[0.4] invert-[0.92] hue-rotate-180 md:h-[440px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      )}
      <a
        href={site.contact.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink/90 px-5 text-sm font-semibold text-bone backdrop-blur transition-colors hover:bg-brand hover:text-ink"
      >
        Open in Google Maps <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
    </Reveal>
  );
}
