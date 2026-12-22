import { useRef } from 'react';
import { Check } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Modal from '../../components/ui/Modal.jsx';
import SmartImage from '../../components/ui/SmartImage.jsx';
import { WhatsAppIcon } from '../../components/ui/BrandIcons.jsx';
import { site } from '../../config/site.js';
import { whatsappLink } from '../../lib/utils.js';

/** "Learn more" dialog for a service. Pass `service={null}` to close. */
export default function ServiceModal({ service, onClose }) {
  const last = useRef(service);
  if (service) last.current = service;
  const s = service ?? last.current;

  return (
    <Modal open={Boolean(service)} onClose={onClose} labelledBy="service-modal-title">
      {s && (
        <>
          <div className="relative aspect-[16/8] overflow-hidden">
            <SmartImage src={s.image} alt="" className="h-full w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-graphite via-graphite/30 to-transparent" />
          </div>
          <div className="relative -mt-16 px-6 pb-8 sm:px-9 sm:pb-10">
            <span className="grid size-12 place-items-center rounded-xl bg-brand text-ink">
              <s.icon aria-hidden="true" className="size-6" />
            </span>
            <h2 id="service-modal-title" className="mt-5 font-display text-4xl font-semibold uppercase leading-none sm:text-5xl">{s.title}</h2>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Format">
              {s.format.map((item) => (
                <li key={item} className="rounded-full border border-white/12 px-3 py-1 text-sm text-bone/85">{item}</li>
              ))}
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-bone/80">{s.overview}</p>

            <h3 className="mt-8 font-display text-lg uppercase tracking-wide text-brand">What’s included</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {s.includes.map((item) => (
                <li key={item} className="flex gap-3 leading-snug">
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-white/8 bg-ink p-5">
              <p className="text-sm font-medium text-mute">Ideal for</p>
              <p className="mt-1 leading-relaxed">{s.idealFor}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={whatsappLink(`Hi! I'm interested in ${s.title} at ${site.brand.fullName}.`)} icon={WhatsAppIcon}>Enquire on WhatsApp</Button>
              <Button variant="outline" icon={null} onClick={onClose}>Close</Button>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
