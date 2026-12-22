import { Phone } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { WhatsAppIcon } from '../../components/ui/BrandIcons.jsx';
import { site } from '../../config/site.js';
import { asset, whatsappLink } from '../../lib/utils.js';

/** Full-bleed yellow "get started" band, reused at the bottom of most pages. */
export default function CtaBand({
  title = 'Not sure where to start? Talk to a coach.',
  text = 'Tell us your goals and we’ll recommend the right training for you. No pressure, no hard sell.',
}) {
  const mark = `url(${asset(site.brand.logoIcon)})`;
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-brand text-ink">
      {/* the logo mark, as a faint watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 -z-10 aspect-square w-[min(34rem,70vw)] -translate-y-1/2 bg-ink/[0.07]"
        style={{ maskImage: mark, WebkitMaskImage: mark, maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' }}
      />
      <div className="container-x grid items-end gap-10 py-20 md:grid-cols-[1.4fr_1fr] md:py-24">
        <Reveal>
          <p className="text-sm font-semibold">Join {site.brand.fullName}</p>
          <h2 id="cta-title" className="mt-4 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-semibold uppercase leading-[0.95]">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{text}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap gap-3 md:justify-end">
          <Button href={whatsappLink()} variant="dark" icon={WhatsAppIcon}>WhatsApp us</Button>
          <Button href={site.contact.phoneHref} variant="outline-dark" icon={Phone}>Call {site.contact.phone}</Button>
        </Reveal>
      </div>
    </section>
  );
}
