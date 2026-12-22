import { motion } from 'framer-motion';
import Button from '../components/ui/Button.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { EASE } from '../lib/utils.js';

export default function NotFoundPage({ message = 'The page you’re looking for doesn’t exist or has moved.' }) {
  usePageMeta('Page not found');
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pb-20 pt-36">
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="font-display text-[clamp(6rem,20vw,14rem)] font-semibold leading-none text-brand">
        404
      </motion.p>
      <h1 className="mt-4 font-display text-4xl font-semibold uppercase md:text-5xl">Missed that rep</h1>
      <p className="mt-4 max-w-lg text-lg text-mute">{message}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/contact" variant="outline">Contact us</Button>
      </div>
    </section>
  );
}
