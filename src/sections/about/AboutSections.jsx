import { Check } from 'lucide-react';
import CountUp from '../../components/ui/CountUp.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import SampleNote from '../../components/ui/SampleNote.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import SmartImage from '../../components/ui/SmartImage.jsx';
import { site } from '../../config/site.js';
import { aboutIntro, achievements, missionVision, philosophy, reasons, story } from '../../data/about.js';
import { media } from '../../data/media.js';

/** About the gym — two-column image + text. */
export function AboutIntro() {
  return (
    <section aria-labelledby="about-intro" className="section-y">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-white/8">
            <SmartImage src={media.aboutClub} alt="" width="1200" height="1500" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 right-4 rounded-2xl bg-brand px-6 py-5 text-ink shadow-2xl sm:-right-6">
            <p className="font-display text-5xl font-semibold leading-none">{site.brand.yearsCoaching}</p>
            <p className="mt-1 text-sm font-semibold">Years of coaching</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading id="about-intro" eyebrow={aboutIntro.eyebrow} title={aboutIntro.title} />
          {aboutIntro.paragraphs.map((text, i) => (
            <Reveal key={i} as="p" delay={0.1 + i * 0.05} className="mt-6 text-lg leading-relaxed text-bone/75">{text}</Reveal>
          ))}
          <Reveal as="ul" delay={0.2} className="mt-8 space-y-3">
            {aboutIntro.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand"><Check aria-hidden="true" className="size-4" /></span>
                {point}
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Our story — reversed two-column layout with milestones. */
export function OurStory() {
  return (
    <section aria-labelledby="our-story" className="section-y bg-graphite">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:order-2">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-white/8">
            <SmartImage src={media.aboutStory} alt="" width="1200" height="1500" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="lg:order-1">
          <SectionHeading id="our-story" eyebrow="Our story" title={story.title} />
          {story.paragraphs.map((text, i) => (
            <Reveal key={i} as="p" delay={0.1} className="mt-6 text-lg leading-relaxed text-bone/75">{text}</Reveal>
          ))}
          <SampleNote className="mt-6">Sample story — edit in src/data/about.js.</SampleNote>
        </div>
      </div>
    </section>
  );
}

/** Mission + vision cards and the three-part fitness philosophy. */
export function MissionAndPhilosophy() {
  return (
    <section aria-labelledby="mission" className="section-y">
      <div className="container-x">
        <h2 id="mission" className="sr-only">Mission and vision</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {missionVision.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1} className="rounded-3xl border border-white/8 bg-graphite p-8 md:p-10">
              <item.icon aria-hidden="true" className="size-8 text-brand" />
              <h3 className="mt-6 font-display text-3xl uppercase">{item.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-bone/75">{item.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow="Fitness philosophy" title="How we coach" align="center" />
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {philosophy.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1} className="border-t border-brand/60 pt-8">
                <item.icon aria-hidden="true" className="size-7 text-brand" />
                <h3 className="mt-5 font-display text-2xl uppercase">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-mute">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Why choose us — six reasons with icons. */
export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-us" className="section-y bg-graphite">
      <div className="container-x">
        <SectionHeading id="why-us" eyebrow="Why choose us" title="The details that keep members here" />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08} className="bg-graphite p-8 transition-colors duration-300 hover:bg-coal">
              <span className="grid size-12 place-items-center rounded-xl bg-brand/12 text-brand"><item.icon aria-hidden="true" className="size-6" /></span>
              <h3 className="mt-6 font-display text-xl uppercase">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-mute">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Achievements — count-up figures. */
export function Achievements() {
  return (
    <section aria-labelledby="achievements" className="section-y">
      <div className="container-x">
        <SectionHeading id="achievements" eyebrow="Gym achievements" title="Numbers we’re proud of" />
        <dl className="mt-14 grid gap-8 sm:grid-cols-3">
          {achievements.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08} className="flex flex-col-reverse border-t border-white/12 pt-6">
              <dt className="mt-2 text-mute">{item.label}</dt>
              <dd className="font-display text-6xl font-medium"><CountUp value={item.value} suffix={item.suffix} /></dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
