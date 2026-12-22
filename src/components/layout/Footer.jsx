import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '../../config/site.js';
import { navLinks } from '../../data/navigation.js';
import { services } from '../../data/services.js';
import { Link } from '../../lib/router.jsx';
import Logo from '../ui/Logo.jsx';
import SampleNote from '../ui/SampleNote.jsx';
import SocialLinks from '../ui/SocialLinks.jsx';

const heading = 'font-display text-lg uppercase tracking-wide text-bone';
const linkStyle = 'text-mute transition-colors hover:text-brand';

export default function Footer() {
  const { brand, contact, hours } = site;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-[#0b0b0b]">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr] lg:py-20">
        <div>
          <Link to="/" aria-label={`${brand.fullName} — home`} className="inline-block">
            <Logo className="h-14" />
          </Link>
          <p className="mt-6 max-w-xs leading-relaxed text-mute">
            CrossFit, strength and fitness coaching in {brand.city}. {brand.tagline}
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}><Link to={link.to} className={linkStyle}>{link.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.slug}><Link to="/services" className={linkStyle}>{service.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Visit us</h2>
          <ul className="mt-5 space-y-4 text-mute">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
              <address className="not-italic leading-relaxed">{contact.addressLines.map((line) => <span key={line} className="block">{line}</span>)}</address>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
              <a href={contact.phoneHref} className={linkStyle}>{contact.phone}</a>
            </li>
            {contact.email && (
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
                <a href={`mailto:${contact.email}`} className={`${linkStyle} break-all`}>{contact.email}</a>
              </li>
            )}
            <li className="flex gap-3">
              <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
              <dl className="grid gap-1">
                {hours.map((row) => (
                  <div key={row.days} className="pb-1">
                    <dt>{row.days}</dt>
                    {row.times.map((time) => <dd key={time} className="whitespace-nowrap text-bone/85">{time}</dd>)}
                  </div>
                ))}
              </dl>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="container-x flex flex-col gap-4 py-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© {year} {brand.fullName}. All rights reserved.</p>
            <SampleNote>Placeholder imagery and sample reviews/blog — replace before launch.</SampleNote>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-white/12 px-4 text-bone transition-colors hover:border-brand hover:text-brand sm:self-auto"
          >
            Back to top <ArrowUp aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
