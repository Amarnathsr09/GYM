/**
 * GYM VLOGS — videos grouped by category (shown as tabs on the Gym Vlogs page).
 *
 * To add a video:
 *  1. Export it as MP4 (H.264), portrait 720×1280 is ideal, and put it in /public/video/vlogs/<category>/
 *  2. Save a still from it as .webp in /public/images/vlogs/<category>/ (used as the thumbnail)
 *  3. Add an entry to `vlogs` below with the matching category id.
 * iPhone videos are HDR (.mov/HEVC): convert them first, or they look washed out in browsers (see README).
 */
export const vlogCategories = [
  {
    id: 'equipment',
    label: 'Equipment',
    title: 'Gym equipment',
    description: 'A walk around the training floor — the racks, machines and weights you’ll train with.',
    emptyText: 'Equipment videos are coming soon.',
  },
  {
    id: 'family',
    label: 'Family',
    title: 'Our gym family',
    description: 'The members and coaches who make A Square what it is — on the court as well as the gym floor.',
    emptyText: 'Videos of our gym family are coming soon.',
  },
  {
    id: 'workouts',
    label: 'Workouts',
    title: 'Workouts',
    description: 'Real sessions, drills and technique tips from the floor.',
    emptyText: 'Workout videos are coming soon.',
  },
];

// Builds an entry whose files follow the folder convention: video/vlogs/<category>/<id>.mp4 + images/vlogs/<category>/<id>.webp
const clip = (category, id, title, description, duration) => ({
  id,
  category,
  title,
  description,
  duration, // seconds, shown on the card
  image: `images/vlogs/${category}/${id}.webp`,
  video: { mp4: `video/vlogs/${category}/${id}.mp4` },
});
const equipment = (...args) => clip('equipment', ...args);
const family = (...args) => clip('family', ...args);

export const vlogs = [
  equipment('cardio-zone', 'Cardio Zone', 'Ellipticals and bikes for warm-ups and cardio sessions.', 6),
  equipment('bench-press-area', 'Bench Press Area', 'Flat and adjustable benches with a barbell rack.', 6),
  equipment('cable-station', 'Cable Station', 'Cable tower with a selectorised weight stack for pulldowns and cable work.', 6),
  equipment('leg-extension-machine', 'Leg Extension Machine', 'Leg extensions and curls to build strong, stable knees.', 3),
  equipment('squat-rack', 'Squat Rack', 'Barbell rack for squats, presses and pull-ups.', 1),
  equipment('dumbbell-rack', 'Dumbbell Rack', 'A full rack of rubber dumbbells, from light to heavy.', 4),
  equipment('heavy-dumbbells', 'Heavy Dumbbells', 'The heavier end of the rack for serious strength work.', 5),
  equipment('weight-plates', 'Weight Plates', 'Plates of every size for barbell lifts and loading machines.', 7),

  family('evening-badminton', 'Evening Badminton', 'Members unwinding with a game of badminton outside the gym.', 7),
  family('long-rally', 'Long Rally', 'A rally that just wouldn’t end — the whole court got involved.', 14),
  family('rally-time', 'Rally Time', 'Friendly competition after a hard session.', 4),
  family('the-serve', 'The Serve', 'Lining up the serve as the evening light fades.', 6),
  family('doubles-match', 'Doubles Match', 'Teaming up for doubles in the gym compound.', 3),
  family('ready-stance', 'Ready Stance', 'Low, balanced and ready for the return.', 3),
  family('quick-reflexes', 'Quick Reflexes', 'Fast hands at the net.', 3),
  family('all-smiles', 'All Smiles', 'Good games, good people — that’s the A Square family.', 4),

  // Workouts videos go here, e.g.
  // clip('workouts', 'deadlift-technique', 'Deadlift technique', 'Coach’s cues for a safe deadlift.', 20),
];

export const vlogsIn = (categoryId) => vlogs.filter((v) => v.category === categoryId);
