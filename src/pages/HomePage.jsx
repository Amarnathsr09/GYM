import usePageMeta from '../hooks/usePageMeta.js';
import DisciplineMarquee from '../sections/home/DisciplineMarquee.jsx';
import VlogsPreview from '../sections/home/VlogsPreview.jsx';
import FeaturedServices from '../sections/home/FeaturedServices.jsx';
import Hero from '../sections/home/Hero.jsx';
import PlansPreview from '../sections/home/PlansPreview.jsx';
import Testimonials from '../sections/home/Testimonials.jsx';
import TrainersPreview from '../sections/home/TrainersPreview.jsx';
import CtaBand from '../sections/shared/CtaBand.jsx';

export default function HomePage() {
  usePageMeta(null);
  return (
    <>
      <Hero />
      <DisciplineMarquee />
      <FeaturedServices />
      <PlansPreview />
      <VlogsPreview />
      <TrainersPreview />
      <Testimonials />
      <CtaBand />
    </>
  );
}
