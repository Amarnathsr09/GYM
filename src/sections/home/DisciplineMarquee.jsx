const DISCIPLINES = ['Mobility', 'Strengthening', 'Weight loss', 'Cardio', 'Fitness'];
const ROW = [...DISCIPLINES, ...DISCIPLINES]; // repeated so the band is always wider than the screen

/** Slow-moving band of disciplines. Decorative (the same content appears elsewhere), pauses on hover. */
export default function DisciplineMarquee() {
  const row = ROW.map((item, i) => (
    <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-10 pr-10">
      <span className={`font-display text-3xl font-medium uppercase md:text-5xl ${i % 2 ? 'text-outline' : 'text-bone'}`}>{item}</span>
      <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-brand md:size-6"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
    </span>
  ));

  return (
    <div aria-hidden="true" className="group overflow-hidden border-y border-white/8 bg-graphite py-6 md:py-8">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  );
}
