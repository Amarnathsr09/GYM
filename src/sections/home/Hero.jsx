import { motion } from 'framer-motion';
import CountUp from '../../components/ui/CountUp.jsx';
import Button from '../../components/ui/Button.jsx';
import SmartImage from '../../components/ui/SmartImage.jsx';
import { site } from '../../config/site.js';
import { useIntroDone } from '../../context/IntroContext.js';
import { media } from '../../data/media.js';
import { stats } from '../../data/stats.js';
import { EASE, JOIN_LINK } from '../../lib/utils.js';

export default function Hero() {
  const ready = useIntroDone(); // hold the entrance animation until the intro has finished
  const show = (delay) => ({
    initial: { opacity: 0, y: 28 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.1 }}
        animate={{ scale: ready ? 1 : 1.1 }}
        transition={{ duration: 2.4, ease: EASE }}
      >
        {/* REPLACE: hero photo in data/media.js — keep the subject on the right half */}
        <SmartImage src={media.hero} alt="" priority width="1920" height="1080" className="h-full w-full object-cover object-[68%_center]" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-ink/10 lg:via-ink/60" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-ink via-ink/60 to-transparent" />

      <div className="container-x flex flex-1 flex-col justify-center pb-10 pt-28 md:pt-36">
        <motion.p {...show(0.05)} className="inline-flex items-center gap-2.5 text-sm font-medium text-brand">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          CrossFit & strength training · {site.brand.city}
        </motion.p>

        <motion.h1 {...show(0.15)} id="hero-title" className="mt-6 max-w-5xl font-display text-[clamp(3rem,8.4vw,7.25rem)] font-semibold uppercase leading-[0.9]">
          Built for the ones who show up.
        </motion.h1>

        <motion.p {...show(0.3)} className="mt-6 font-display text-xl uppercase tracking-[0.12em] text-brand md:text-2xl">
          {site.brand.tagline}
        </motion.p>

        <motion.div {...show(0.45)} className="mt-9 flex flex-wrap gap-3">
          <Button to={JOIN_LINK}>Join Now</Button>
          <Button to="/services" variant="outline">Explore Services</Button>
        </motion.div>
      </div>

      <motion.div {...show(0.65)} className="container-x pb-10">
        <dl className="grid max-w-3xl grid-cols-3 border-t border-white/12">
          {stats.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col-reverse gap-1 py-6 pr-3 sm:pr-6 ${i > 0 ? 'border-l border-white/12 pl-4 sm:pl-6' : ''}`}>
              <dt className="text-sm text-mute">{stat.label}</dt>
              <dd className="font-display text-4xl font-medium md:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} start={ready} />
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
