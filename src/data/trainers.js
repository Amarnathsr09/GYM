/**
 * Coaches. Photos: /public/images/trainers/ (900×1125 portrait, background replaced with the studio template).
 * Experience, specialisations and bios below are SAMPLE TEMPLATE TEXT — replace with the real details.
 */
export const trainers = [
  {
    id: 'ramesh',
    name: 'Ramesh',
    designation: 'Head Coach',
    experience: '10+ years', // REPLACE if different
    specialisations: ['CrossFit & conditioning', 'Weight lifting', 'Strength training'], // REPLACE
    bio: 'Ramesh leads coaching at A Square CrossFit Gym. He builds every programme around good technique and steady progress, so members get stronger safely — whether it’s their first week or their hundredth.', // REPLACE
    image: 'images/trainers/ramesh.webp',
    socials: [
      { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' }, // REPLACE
    ],
  },
  {
    id: 'ajin',
    name: 'Ajin',
    designation: 'Trainer',
    experience: '2+ years', // REPLACE
    specialisations: ['Personal training', 'Weight loss', 'Mobility'], // REPLACE
    bio: 'Ajin coaches members one-on-one and on the floor every day. He keeps sessions focused and encouraging, and helps beginners build confidence and a routine that sticks.', // REPLACE
    image: 'images/trainers/ajin.webp',
    socials: [
      { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/' }, // REPLACE
    ],
  },
];

export const getTrainer = (id) => trainers.find((trainer) => trainer.id === id);
