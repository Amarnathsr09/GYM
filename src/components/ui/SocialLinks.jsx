import { Globe } from 'lucide-react';
import { site } from '../../config/site.js';
import { brandIcons } from './BrandIcons.jsx';

/** Round social icon links. `owner` customises the accessible label, e.g. "Meera Iyer on Instagram". */
export default function SocialLinks({ links = site.socials, owner, className = '' }) {
  if (!links?.length) return null;
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {links.map(({ name, icon, href }) => {
        const Icon = brandIcons[icon] ?? Globe;
        return (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${owner ? `${owner} on ` : ''}${name} (opens in a new tab)`}
              className="grid size-10 place-items-center rounded-full border border-white/12 text-bone/80 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-ink"
            >
              <Icon className="size-[18px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
