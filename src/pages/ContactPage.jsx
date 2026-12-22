import { Phone } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import { WhatsAppIcon } from '../components/ui/BrandIcons.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { site } from '../config/site.js';
import { media } from '../data/media.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { whatsappLink } from '../lib/utils.js';
import ContactInfo from '../sections/contact/ContactInfo.jsx';
import MapEmbed from '../sections/contact/MapEmbed.jsx';

export default function ContactPage() {
  usePageMeta('Contact Us', `Call, WhatsApp or visit ${site.brand.fullName} in ${site.brand.city}. Address, opening hours and directions.`);

  return (
    <>
      <PageHeader crumb="Contact Us" title="Let’s talk training" intro="Questions about joining, coaching or a visit? Call us, message us on WhatsApp or drop in — we’d love to meet you." image={media.headers.contact} />
      <section aria-label="Contact details and map" className="section-y">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <ContactInfo />
          <div className="flex flex-col gap-4">
            <Reveal className="rounded-3xl bg-brand p-7 text-ink sm:p-9">
              <h2 className="font-display text-3xl font-semibold uppercase leading-none sm:text-4xl">Ready to start?</h2>
              <p className="mt-3 max-w-md text-ink/75">Tell us your goals and we’ll help you choose the right training. The quickest way to reach us is a call or a WhatsApp message.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={whatsappLink()} variant="dark" icon={WhatsAppIcon}>WhatsApp us</Button>
                <Button href={site.contact.phoneHref} variant="outline-dark" icon={Phone}>{site.contact.phone}</Button>
              </div>
            </Reveal>
            <MapEmbed />
          </div>
        </div>
      </section>
    </>
  );
}
