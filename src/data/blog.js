/**
 * BLOG — currently shows a "Coming soon" page.
 * When your coaches' articles are ready, replace the sample posts below and set blogLive to true.
 */
export const blogLive = false;

/** Topics listed on the "Coming soon" page. */
export const upcomingTopics = ['Training tips', 'Nutrition', 'Recovery & mobility', 'Fat loss', 'Strength', 'Member stories'];

/**
 * Blog posts (SAMPLE articles — not shown while blogLive is false). Each post gets its own page at /blog/<slug>.
 * Body blocks: { type: 'p' | 'h2' | 'ul' | 'quote' | 'tip', text | items }
 * Thumbnails live in /public/images/blog/ (1600×1000 recommended).
 */
export const posts = [
  {
    slug: 'progressive-overload-explained',
    title: 'Progressive overload: the simple rule behind every strength gain',
    excerpt: 'Muscles adapt to what you ask of them — and then stop. Here’s how to keep asking for a little more, safely, week after week.',
    category: 'Training',
    date: '2026-11-18',
    readTime: 6,
    authorId: 'ramesh',
    image: 'images/blog/progressive-overload-explained.webp',
    body: [
      { type: 'p', text: 'Every strength programme that works — from a beginner’s first month to an advanced lifter’s competition prep — rests on one idea: gradually ask your body to do a little more than it did before. That’s progressive overload. Without it, training becomes exercise: pleasant, but going nowhere.' },
      { type: 'h2', text: 'More than just adding weight' },
      { type: 'p', text: 'Adding load is the obvious lever, but it isn’t the only one. You can also progress by doing more reps with the same weight, adding a set, slowing down the lowering phase, shortening rest, or simply performing the same lift with cleaner technique and a fuller range of motion.' },
      { type: 'ul', items: ['Load — add 1–2.5 kg when every rep of every set looks solid.', 'Reps — work up through a range (say 8 to 12) before adding weight.', 'Sets — add one working set per exercise every few weeks.', 'Quality — control the tempo and own the full range before chasing numbers.'] },
      { type: 'h2', text: 'Track it, or it didn’t happen' },
      { type: 'p', text: 'Progress hides in small numbers. Write down the exercise, weight, sets and reps for every session, in a notebook or an app. When you can see last week’s numbers, you know exactly what “a little more” means today.' },
      { type: 'quote', text: 'Small, boring increases repeated for months beat heroic sessions repeated for weeks.' },
      { type: 'h2', text: 'Respect recovery' },
      { type: 'p', text: 'Overload only works if you recover from it. Plan a lighter week every four to eight weeks, sleep seven to nine hours and eat enough protein. If your lifts stall for two or three sessions in a row, that’s usually a recovery problem, not a motivation problem.' },
      { type: 'tip', text: 'Pick three main lifts and aim to beat one number on each every week — a rep, a kilo or a cleaner set. That’s progress you can see.' },
    ],
  },
  {
    slug: 'protein-on-an-indian-diet',
    title: 'Hitting your protein target on an Indian diet',
    excerpt: 'Dal and roti alone rarely get you there. Simple, everyday ways to build protein into vegetarian and non-vegetarian meals.',
    category: 'Nutrition',
    date: '2026-11-04',
    readTime: 5,
    authorId: 'ajin',
    image: 'images/blog/protein-on-an-indian-diet.webp',
    body: [
      { type: 'p', text: 'Protein helps muscles repair, keeps you fuller for longer and helps you hold on to muscle while losing fat. Many traditional meals are rich in carbohydrates but light on protein, so a few small upgrades go a long way.' },
      { type: 'h2', text: 'How much do you need?' },
      { type: 'p', text: 'For people who strength train, a commonly recommended range is around 1.6 g of protein per kilogram of body weight per day, spread across three or four meals. A 70 kg person would aim for roughly 110 g. If you have a kidney condition or any medical concern, speak to your doctor before changing your intake.' },
      { type: 'h2', text: 'Easy protein wins' },
      { type: 'ul', items: ['Paneer, tofu and soya chunks — add them to sabzis, wraps and pulao.', 'Curd and hung curd — with breakfast or as a raita.', 'Eggs — two or three make a quick breakfast.', 'Chicken, fish and lean meat — a palm-sized portion per meal.', 'Dals, chana and rajma — pair with rice or roti.', 'Whey or plant protein — convenient, not compulsory.'] },
      { type: 'h2', text: 'Build every plate the same way' },
      { type: 'p', text: 'Start with a protein source, add vegetables, then fill the rest with rice, roti or millets depending on your goal. You don’t need to give up the food you love — just make protein the first thing on the plate, not the last.' },
      { type: 'tip', text: 'Add one protein-rich food to the meal where you currently have the least. For most people, that’s breakfast.' },
    ],
  },
  {
    slug: 'sleep-and-recovery',
    title: 'Why sleep is your most underrated training tool',
    excerpt: 'Training is the stimulus; sleep is where the progress actually happens. Here’s how to make your nights work harder.',
    category: 'Recovery',
    date: '2026-10-21',
    readTime: 4,
    authorId: 'ajin',
    image: 'images/blog/sleep-and-recovery.webp',
    body: [
      { type: 'p', text: 'You don’t get stronger during a workout — you get stronger recovering from it. During deep sleep your body repairs muscle tissue and restores the energy you used in training. Cut sleep short and you cut that process short.' },
      { type: 'h2', text: 'What poor sleep costs you' },
      { type: 'ul', items: ['Lower strength and endurance in your next session.', 'Stronger cravings and harder appetite control.', 'Slower reactions and a higher risk of injury.', 'Less motivation to train at all.'] },
      { type: 'h2', text: 'Simple habits that help' },
      { type: 'p', text: 'Aim for seven to nine hours and keep a consistent wake-up time, even at weekends. Dim the lights and put screens down 30–60 minutes before bed, keep the room cool and dark, and avoid caffeine after mid-afternoon. If you train late, finish with a calm cool-down rather than going straight from intervals to bed.' },
      { type: 'quote', text: 'The best recovery tool you own is already in your bedroom.' },
      { type: 'tip', text: 'For one week, note when you fall asleep and wake up. Most people find they sleep far less than they think.' },
    ],
  },
  {
    slug: 'hiit-or-steady-cardio',
    title: 'HIIT or steady cardio? How to choose for your goal',
    excerpt: 'Both build fitness. Neither is magic. Choose based on your goal, your schedule and how well you recover.',
    category: 'Training',
    date: '2026-10-07',
    readTime: 5,
    authorId: 'ramesh',
    image: 'images/blog/hiit-or-steady-cardio.webp',
    body: [
      { type: 'p', text: 'High-intensity interval training (HIIT) alternates short, hard efforts with recovery. Steady-state cardio keeps you at a comfortable, conversational pace for longer. Both improve heart health and burn energy — they just get there differently.' },
      { type: 'h2', text: 'When HIIT makes sense' },
      { type: 'ul', items: ['You’re short on time and can manage 20–30 focused minutes.', 'You want to improve top-end fitness and work capacity.', 'You recover well and aren’t already training hard most days.'] },
      { type: 'h2', text: 'When steady cardio makes sense' },
      { type: 'ul', items: ['You’re new to training or returning after a break.', 'You want an aerobic base for running, cycling or sport.', 'You lift heavy and want cardio that won’t eat into recovery.'] },
      { type: 'h2', text: 'The best answer: both, in balance' },
      { type: 'p', text: 'For most members we suggest one or two HIIT sessions a week alongside two or three easier cardio sessions. Keep hard days hard and easy days genuinely easy — the common mistake is turning every session into a medium-hard grind.' },
      { type: 'tip', text: 'On easy days you should be able to hold a conversation. If you can’t, slow down.' },
    ],
  },
  {
    slug: 'your-first-week-at-the-gym',
    title: 'Your first week at the gym: a calm, simple plan',
    excerpt: 'Walking into a new gym can feel intimidating. Here’s a simple plan for your first seven days.',
    category: 'Beginners',
    date: '2026-09-23',
    readTime: 4,
    authorId: 'ajin',
    image: 'images/blog/your-first-week-at-the-gym.webp',
    body: [
      { type: 'p', text: 'Everyone in the gym was a beginner once. Your goal in week one isn’t to exhaust yourself — it’s to learn the space, learn a few movements and leave feeling like you want to come back.' },
      { type: 'h2', text: 'A simple first week' },
      { type: 'ul', items: ['Day 1 — Tour the floor, meet a coach and do a short movement assessment.', 'Day 2 — Full-body session: squat, push, pull, hinge and carry, all with light weights.', 'Day 3 — Rest, or a 20–30 minute walk.', 'Day 4 — Repeat Day 2 and aim to move a little more smoothly.', 'Day 5 — 20 minutes of easy cardio, plus stretching.', 'Days 6–7 — Rest, sleep well and plan next week.'] },
      { type: 'h2', text: 'What to bring' },
      { type: 'p', text: 'Comfortable clothes, supportive shoes, a water bottle and a small towel. A notebook or phone to log your sessions helps more than you’d expect.' },
      { type: 'quote', text: 'Leave every session feeling like you could have done a little more. That’s how you keep coming back.' },
      { type: 'tip', text: 'Ask questions. Our coaches would much rather show you an exercise twice than watch you guess.' },
    ],
  },
  {
    slug: 'mobility-for-desk-workers',
    title: 'Ten minutes of mobility for people who sit all day',
    excerpt: 'Hours at a desk leave hips tight and shoulders rounded. This short routine helps undo the damage.',
    category: 'Mobility',
    date: '2026-09-09',
    readTime: 4,
    authorId: 'ramesh',
    image: 'images/blog/mobility-for-desk-workers.webp',
    body: [
      { type: 'p', text: 'Sitting isn’t harmful in itself, but sitting in one position for hours is. Hips stay bent, the upper back rounds forward and the muscles that should support you switch off. The fix isn’t a perfect chair — it’s regular movement.' },
      { type: 'h2', text: 'The ten-minute routine' },
      { type: 'ul', items: ['Cat–cow — 10 slow reps to move the whole spine.', 'World’s greatest stretch — 5 reps per side for hips and upper back.', 'Half-kneeling hip flexor stretch — 45 seconds per side.', 'Thoracic rotations on all fours — 8 reps per side.', 'Wall slides — 10 reps to wake up the shoulders.', 'Glute bridges — 15 reps to switch the glutes back on.'] },
      { type: 'h2', text: 'Make it a habit' },
      { type: 'p', text: 'Do the routine once a day — before work, at lunch or before training. During the workday, stand up and move for a minute or two every 30–45 minutes. Small, frequent movement beats one long stretch session on a Sunday.' },
      { type: 'tip', text: 'Set a quiet reminder for every 45 minutes. Stand up, refill your water and do five slow squats.' },
    ],
  },
];

export const categories = ['All', ...new Set(posts.map((post) => post.category))];
export const getPost = (slug) => posts.find((post) => post.slug === slug);
