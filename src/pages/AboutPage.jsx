import PageHeader from '../components/ui/PageHeader.jsx';
import { media } from '../data/media.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { Achievements, AboutIntro, MissionAndPhilosophy, OurStory, WhyChooseUs } from '../sections/about/AboutSections.jsx';
import CtaBand from '../sections/shared/CtaBand.jsx';

export default function AboutPage() {
  usePageMeta('About Us', 'Our story, mission and coaching philosophy — and why members choose to train with us.');
  return (
    <>
      <PageHeader crumb="About Us" title="Strength is a habit" intro="A coaching-first training club built on good technique, honest guidance and a community that shows up for each other." image={media.headers.about} />
      <AboutIntro />
      <OurStory />
      <MissionAndPhilosophy />
      <WhyChooseUs />
      <Achievements />
      <CtaBand />
    </>
  );
}
