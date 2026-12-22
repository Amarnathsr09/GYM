import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import Reveal from '../../components/ui/Reveal.jsx';
import SocialLinks from '../../components/ui/SocialLinks.jsx';
import { WhatsAppIcon } from '../../components/ui/BrandIcons.jsx';
import { site } from '../../config/site.js';
import { whatsappLink } from '../../lib/utils.js';

const card = 'rounded-2xl border border-white/8 bg-graphite p-6';
const label = 'flex items-center gap-3 font-display text-lg uppercase';

export default function ContactInfo() {
  const { contact, hours } = site;
  return (
    <div className="space-y-4">
      <Reveal className={card}>
        <h2 className={label}><MapPin aria-hidden="true" className="size-5 text-brand" /> Address</h2>
        <address className="mt-3 not-italic leading-relaxed text-bone/80">
          {contact.addressLines.map((line) => <span key={line} className="block">{line}</span>)}
        </address>
        <a href={contact.mapLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:text-bone">
          <Navigation aria-hidden="true" className="size-4" /> Get directions <span className="sr-only">(opens Google Maps in a new tab)</span>
        </a>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2">
        <Reveal delay={0.05} className={card}>
          <h2 className={label}><Phone aria-hidden="true" className="size-5 text-brand" /> Phone</h2>
          <a href={contact.phoneHref} className="mt-3 block whitespace-nowrap text-bone/80 hover:text-brand">{contact.phone}</a>
        </Reveal>
        <Reveal delay={0.1} className={card}>
          <h2 className={label}><WhatsAppIcon className="size-5 text-brand" /> WhatsApp</h2>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-3 block whitespace-nowrap text-bone/80 hover:text-brand">
            Chat with us <span className="sr-only">(opens WhatsApp in a new tab)</span>
          </a>
        </Reveal>
        {contact.email && (
          <Reveal delay={0.12} className={`${card} sm:col-span-2`}>
            <h2 className={label}><Mail aria-hidden="true" className="size-5 text-brand" /> Email</h2>
            <a href={`mailto:${contact.email}`} className="mt-3 block break-all text-bone/80 hover:text-brand">{contact.email}</a>
          </Reveal>
        )}
      </div>

      <Reveal delay={0.15} className={card}>
        <h2 className={label}><Clock aria-hidden="true" className="size-5 text-brand" /> Opening hours</h2>
        <dl className="mt-4 divide-y divide-white/8">
          {hours.map((row) => (
            <div key={row.days} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0">
              <dt className="text-mute">{row.days}</dt>
              <dd className="text-right font-medium">
                {row.times.map((time) => <span key={time} className="block whitespace-nowrap">{time}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {site.socials.length > 0 && (
        <Reveal delay={0.2} className={card}>
          <h2 className="font-display text-lg uppercase">Follow us</h2>
          <SocialLinks className="mt-4" />
        </Reveal>
      )}
    </div>
  );
}
