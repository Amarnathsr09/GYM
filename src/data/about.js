import { Award, ClipboardList, Clock, Compass, Dumbbell, Eye, Gauge, HeartPulse, Sparkles, Target, Users } from 'lucide-react';
import { site } from '../config/site.js';

// About Us copy. The story paragraphs are sample text — replace with your own.
export const aboutIntro = {
  eyebrow: 'About the gym',
  title: 'A training club, not a crowded floor.',
  paragraphs: [
    `${site.brand.fullName} is a strength and conditioning gym built on one belief: results come from good coaching, consistent training and a place that makes you want to come back.`,
    'We combine a fully equipped training floor with coaches who know your name, your goals and last week’s numbers. Whether you’re lifting for the first time or chasing a personal best, you’ll always train with a plan.',
  ],
  points: ['Coach-designed programmes for every level', 'Clean, spacious and well-maintained training zones', 'A welcoming community with zero ego'],
};

export const story = {
  title: 'Built on coaching, not crowds.',
  paragraphs: [
    `${site.brand.fullName} started with a simple idea: people get the best results when a coach knows them, plans their training and is there on the floor while they work.`,
    `${site.brand.yearsCoaching} years and 150+ members later, that hasn’t changed. Every session is coached, every programme is built for the person doing it, and everyone is welcome — whatever their starting point.`,
  ],
};

export const missionVision = [
  { icon: Target, title: 'Our mission', text: 'To help every member get stronger, move better and feel more confident — through expert coaching, honest guidance and training that fits real lives.' },
  { icon: Eye, title: 'Our vision', text: `To be the most trusted training club in ${site.brand.city} — a place where people of every age and ability build habits that last a lifetime.` },
];

export const philosophy = [
  { icon: Compass, title: 'Train with intent', text: 'Every session has a purpose. We programme for progress, not exhaustion, so you always know why you are doing what you are doing.' },
  { icon: HeartPulse, title: 'Recover like it matters', text: 'Strength is built between sessions. Sleep, nutrition and planned lighter weeks are part of the plan, not an afterthought.' },
  { icon: Gauge, title: 'Measure what matters', text: 'We track lifts, measurements and habits so progress is visible — and so we can adjust the moment it stalls.' },
];

export const reasons = [
  { icon: Award, title: 'Coaches on the floor', text: 'Qualified coaches are on the floor during opening hours — not just behind a desk.' },
  { icon: ClipboardList, title: 'Plans built for you', text: 'Programmes tailored to your goals, schedule and training history.' },
  { icon: Dumbbell, title: 'Premium equipment', text: 'Commercial-grade racks, platforms, free weights and cardio, maintained daily.' },
  { icon: Users, title: 'Never overcrowded', text: 'Managed peak-hour capacity, so your station is free when you need it.' },
  { icon: Sparkles, title: 'Spotless facilities', text: 'Changing rooms, showers and lockers cleaned throughout the day.' },
  { icon: Clock, title: 'Morning and evening sessions', text: 'Open early mornings and evenings, Monday to Saturday, to fit around work and family.' },
];

export const achievements = [
  { value: 150, suffix: '+', label: 'Transformation journeys completed' },
  { value: 10, suffix: '+', label: 'Years of coaching' },
  { value: 5, suffix: '+', label: 'Expert coaches' },
];
