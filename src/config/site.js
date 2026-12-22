/**
 * ─────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit this file first.
 *  Anything still marked REPLACE is sample content.
 * ─────────────────────────────────────────────────────────────────────
 */
export const site = {
  /** Shows small "sample content" notes (testimonials, trainer bios, blog). Set to false once real content is in. */
  sampleMode: true,

  brand: {
    name: 'A Square',
    descriptor: 'CrossFit Gym',
    fullName: 'A Square CrossFit Gym',
    tagline: 'Train. Recover. Repeat.',
    logo: 'images/brand/logo.webp', // full logo (transparent background)
    logoIcon: 'images/brand/logo-icon.webp', // square "A" mark
    city: 'Coimbatore',
    yearsCoaching: '10+',
    coaches: '5+',
  },

  contact: {
    addressLines: [
      'Site No. 35, Ramaswamy Nagar, Behind NGR Hr. Sec. School',
      'Uplipalayam Main Road, Jothi Nagar Post',
      'Coimbatore, Tamil Nadu 641015',
    ],
    phone: '+91 99940 26693',
    phoneHref: 'tel:+919994026693',
    email: '', // REPLACE: add your email to show it on the site (hidden while empty)
    whatsappNumber: '919994026693', // country code + number, digits only (used for wa.me links)
    whatsappMessage: 'Hi! I would like to know more about joining A Square CrossFit Gym.',
    // Embedded map. For the exact pin: Google Maps → your gym → Share → "Embed a map" → paste the src="…" URL here.
    mapEmbedUrl: 'https://maps.google.com/maps?q=Ramaswamy%20Nagar%2C%20Jothi%20Nagar%2C%20Coimbatore%2C%20Tamil%20Nadu%20641015&z=15&output=embed',
    mapLink: 'https://maps.app.goo.gl/xKY2drFErC8xg12E8',
  },

  hours: [
    { days: 'Monday – Saturday', times: ['5:30 AM – 10:30 AM', '5:00 PM – 9:00 PM'] },
    { days: 'Sunday', times: ['Closed'] },
  ],

  // REPLACE: your profile URLs. Remove any network you don't use.
  // Available icons: instagram, facebook, youtube, x, linkedin
  socials: [
    { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' },
    { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/' },
    { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/' },
  ],

  intro: {
    enabled: true,
    storageKey: 'asquare-intro-seen', // sessionStorage key — stops the intro replaying in the same session
    homeOnly: true, // only play when the visitor first lands on the Home page
    videoWebm: 'video/intro.webm',
    videoMp4: 'video/intro.mp4',
    poster: 'images/intro-poster.webp', // first frame, shown while the video loads
    fallbackImage: 'images/intro-fallback.webp', // shown if the video can't play (or reduced motion)
    maxDurationMs: 20000, // safety net (allows a slow start + the 10 s clip); Skip is always available
  },
};
