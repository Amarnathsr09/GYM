/**
 * PLANS — workout plan posters shown on the Plans page (main menu) and previewed on Home.
 *
 * To add a plan:
 *  1. Save the full image in /public/images/plans/<id>.webp (about 1600 px wide)
 *     and a small copy in /public/images/plans/thumbs/<id>.webp (about 720 px wide).
 *  2. Add a line below: plan('<id>', 'Title', 'Subtitle', 'Tag', 'group', exercises)
 *     `group` must be one of the ids in planGroups.
 *  To play an animated version (animated WebP or GIF) in the full-size viewer, add its path as a
 *  7th value — see the tricep plan below. The card keeps the still thumbnail and shows an "Animated" badge.
 */
export const planGroups = [
  { id: 'all', label: 'All plans' },
  { id: 'upper', label: 'Upper body' },
  { id: 'lower', label: 'Legs & core' },
  { id: 'full', label: 'Full body & splits' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'nutrition', label: 'Food intake' },
];

const plan = (id, title, subtitle, tag, group, exercises, animated) => ({
  id,
  title,
  description: subtitle,
  tag,
  group,
  exercises, // number of exercises (0 hides it), or a short label such as '36 foods'
  animated: !!animated, // shows an "Animated" badge on the card
  image: animated ?? `images/plans/${id}.webp`, // full size (viewer)
  thumb: `images/plans/thumbs/${id}.webp`, // grid thumbnail
});

export const plans = [
  plan('nutrition-food-guide', 'Food Intake', 'Fuel your body right: pre-workout, post-workout, muscle gain and running', 'Food intake · Nutrition', 'nutrition', '36 foods'),
  // The viewer plays the animated version (each exercise moves through a full rep, triceps glowing yellow).
  plan('tricep-exercises', '10 Best Tricep Exercises', 'For bigger, stronger arms', 'Arm day · Triceps', 'upper', 10, 'images/plans/tricep-exercises-animated.webp'),
  plan('grow-bigger-biceps', 'Grow Bigger Biceps', 'Short head · long head · brachialis', 'Arm day · Biceps', 'upper', 7),
  plan('core-training', 'Core Training', 'Stronger abs, obliques and lower back', 'Core · Abs', 'lower', 9),
  plan('when-to-do-cardio', 'When U Should Do Cardio', 'Get the most from cardio and weights', 'Cardio · Weights', 'cardio', 0),
  plan('complete-back-workout', 'Complete Back Workout', 'Wider lats, thicker back', 'Back day', 'upper', 6),
  plan('bodyweight-workout', 'Bodyweight Workout', '10–15 reps · 30 sec rest · repeat 3 times', 'Home or gym', 'full', 9),
  plan('shoulder-exercises', 'Great Shoulder Exercises', 'Rounder, stronger shoulders', 'Shoulder day', 'upper', 6),
  plan('push-pull-legs-split', 'Workout Split', 'Push · Pull · Legs', '3-day split', 'full', 18),
  plan('best-back-exercises', 'The Best Back Exercises', '3–5 sets · 6–15 reps · 1–3 times per week', 'Back day', 'upper', 7),
  plan('chest-destroyer', 'Chest Destroyer', 'Upper, middle and lower chest', 'Chest day', 'upper', 8),
  plan('killer-leg-day', 'Killer Leg Day', 'Quads, glutes and hamstrings', 'Leg day', 'lower', 12),
  plan('full-body-split', '35 Minutes Full Body Split', 'Monday · Wednesday · Friday', '3 days a week', 'full', 12),
];

export const plansIn = (groupId) => (groupId === 'all' ? plans : plans.filter((p) => p.group === groupId));
