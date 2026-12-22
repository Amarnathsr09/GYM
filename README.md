# A Square CrossFit Gym — Website

The website for **A Square CrossFit Gym, Coimbatore**, built with **React 18, Vite 6, Tailwind CSS 4, Framer Motion and Lucide icons**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

Run these inside the folder that contains `package.json`. Requires Node.js 18 or newer.

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero with stats, disciplines band, 4 featured services, 4 workout plans, gym vlogs preview, coaches, testimonials, call/WhatsApp band |
| `/about` | About the gym, our story, mission & vision, fitness philosophy, why choose us, achievements |
| `/services` | 8 service cards, each with a **Learn more** dialog that enquires on WhatsApp |
| `/plans` | **Plans**: 13 posters (12 workout plans and the **Food Intake** guide) with filters (Upper body, Legs & core, Full body & splits, Cardio, Food intake) and a full-size viewer (old `/blog?tab=plans` links forward here) |
| `/gym-vlogs` | **Gym Vlogs**: video tabs for Equipment, Family and Workouts, with a full-screen player (`/facilities` still works and opens this page) |
| `/trainers` | Coach profiles (Ramesh, Ajin) |
| `/blog` | Blog: shows **Coming soon** until your articles are ready (sample articles are kept, switched off) |
| `/blog/:slug` | Individual article page (shows the coming-soon page while the blog is off) |
| `/contact` | Address, phone, WhatsApp, opening hours, directions and Google Map |

All pages share a sticky navbar (with a mobile menu), a footer, a floating WhatsApp button and a dumbbell mouse cursor.
"Join Now" goes to the Contact page. Enquiries are made by phone or WhatsApp, because the site has no form.
The Home page shows the first four services from `src/data/services.js` (change `HOME_COUNT` in `src/sections/home/FeaturedServices.jsx`), and the Services page lists them all.

## Folder structure

```
public/
  images/          hero, about, services, trainers, blog, plans/ (+ plans/thumbs/), headers/ (stills from your videos), vlogs/ (video thumbnails), brand/
  video/           intro.mp4 + intro.webm, vlogs/<category>/*.mp4
  _redirects, .htaccess   SPA routing for Netlify / Apache (also vercel.json in the root)
src/
  config/site.js   ← START HERE: name, logo, contact, WhatsApp, map, hours, socials, intro
  data/            services, vlogs, plans, trainers, blog, testimonials, stats, about, media, navigation
  components/
    intro/         IntroVideo
    layout/        Navbar (+ mobile menu), Footer, WhatsAppButton, PageTransition
    ui/            Button, Logo, SectionHeading, Reveal, SmartImage, Modal, Lightbox, CountUp, PageHeader…
    cards/         ServiceCard, TrainerCard, BlogCard, PlanCard, TestimonialCard, VlogCard
  sections/        home/, about/, services/, contact/, blog/, shared/ (page building blocks)
  assets/cursors/  dumbbell cursor drawings (SVG)
  pages/           one file per route
  lib/             router (tiny, no dependency), utils
  hooks/           body-scroll lock, focus trap, in-view, page title
  index.css        Tailwind import + design tokens (colours, fonts, animations)
```

## What's real and what's still sample

**Real (from your brief):** gym name and logo, intro video, address, phone/WhatsApp, Google Maps link, opening hours, hero stats (10+ years, 150+ members, 5+ coaches), 150+ transformations, the eight services, the coaches' names, roles and photos (shown in a logo-style yellow frame), the gym vlog videos, the 12 workout-plan posters and the Food Intake guide.

**Still to replace** (marked with small "sample" notes on the site while `sampleMode: true` in `src/config/site.js`):

| What | Where |
|---|---|
| Email address (hidden while empty) | `src/config/site.js` → `contact.email` |
| Social media links | `src/config/site.js` → `socials`; per coach in `src/data/trainers.js` |
| Coaches' experience, specialisations and bios | `src/data/trainers.js` |
| Testimonials (use real reviews, with permission) | `src/data/testimonials.js` |
| Workouts videos (the tab shows "Coming soon" until added) | `src/data/vlogs.js` — see *Gym Vlogs* below |
| Hero, service, About-section and blog images (placeholder illustrations) | `public/images/` (keep file names) and `src/data/media.js` |
| About-page story text | `src/data/about.js` |
| Blog articles (the Blog shows "Coming soon" until you switch it on) | `src/data/blog.js` — see *Blog* below |
| Exact map pin | Google Maps → your gym → Share → *Embed a map* → paste the `src` URL into `contact.mapEmbedUrl` |

When everything's real, set `sampleMode: false` to hide the sample notes.

## Intro video

- Your 10-second clip plays full-screen, muted, on the first visit to the Home page. It shows the logo in the corner, a progress bar and a **Skip intro** button (Esc also skips).
- It is shown whole and centred on black, so the "A Square Gym" emblem at the end is never cropped. The source is 464×352, so it's capped at twice that size to stay reasonably sharp. A 1920×1080 export would look crisper on large screens.
- `sessionStorage` stops it replaying during the same visit.
- MP4 is listed first, so every device uses its hardware H.264 decoder, and WebM is the fallback. The video still plays when the computer's "reduce motion" or "animation effects off" setting is on, because it's short, muted and skippable.
- Slow connections get up to 8 s to start the video. If playback freezes mid-way for 4 s, the intro moves on to the site. The final emblem frame (`images/intro-fallback.webp`) is shown only if the video genuinely can't play (missing file, or autoplay blocked, e.g. iPhone Low Power Mode). A 20 s safety cap means the intro never blocks the site.
- To replace it: overwrite `public/video/intro.mp4` (and `intro.webm`, or delete that line in `src/config/site.js`). Then update `images/intro-poster.webp` (first frame) and `images/intro-fallback.webp`.

## Gym Vlogs

Videos are grouped into three categories, shown as tabs: **Equipment**, **Family** and **Workouts**. You can add more categories in `src/data/vlogs.js`.
Equipment holds the 8 clips filmed inside the gym, and Family holds 8 badminton clips. Workouts is ready for your next videos. Cards play silently on loop while on screen, and clicking one opens a full-screen player with sound controls.

**To add a video:**
1. Convert it to a web MP4 (portrait 720×1280). iPhone videos are HDR HEVC and look washed out in browsers, so convert them with [ffmpeg](https://ffmpeg.org):
   ```bash
   ffmpeg -i IMG_1234.mov -map 0:v:0 -map 0:a:0 -vf "scale=720:-2,zscale=tin=arib-std-b67:min=bt2020nc:pin=bt2020:rin=tv:t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p" -r 30 -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart my-video.mp4
   ```
   (Or ask Claude to convert them for you.)
2. Save it to `public/video/vlogs/<category>/` (e.g. `family/morning-batch.mp4`), and save a still as `public/images/vlogs/<category>/morning-batch.webp`.
3. Add a line to `vlogs` in `src/data/vlogs.js`, e.g. `clip('workouts', 'deadlift-technique', 'Deadlift technique', 'Coach’s cues for a safe deadlift.', 20)`, giving the category, file name, title, short description and length in seconds.

The page banners (About, Gym Vlogs, Trainers, Contact) are stills taken from these videos (`public/images/headers/`).

## Plans

The **Plans** page (main menu) shows the workout and nutrition posters. Each poster is shown whole; clicking one opens it full size, with arrows to flip through and an **Open full size** link (handy for zooming in on a phone). Filters group them into Upper body, Legs & core, Full body & splits, Cardio and Food intake. The newest poster is listed first. The Home page shows four of them. Choose which in `HOME_PLANS` in `src/sections/home/PlansPreview.jsx`.

**10 Best Tricep Exercises** opens the animated version made on 14 Dec 2026 (`images/plans/tricep-exercises-animated.webp`, 1200×2664). In it, each exercise moves through a full rep with the triceps glowing yellow. Its card uses the still poster and shows an **Animated** badge. To give another plan an animated version, add the file's path as the 7th value of its `plan(...)` line.

**Food Intake** (added 20 Dec 2026, shown under the *Food intake* filter) is the *Fuel Your Body Right* poster, reworked from the gym's wall chart in the same style. It shows 36 foods in four groups: before workout, after workout, muscle gain and running. The print version is A4 at 300 dpi (2480×3508).

**To add a plan:**
1. Save the poster twice as WebP: full size (about 1600 px wide) in `public/images/plans/<id>.webp`, and a small copy (about 720 px wide) in `public/images/plans/thumbs/<id>.webp`. Portrait A4 works best. Any image editor or [squoosh.app](https://squoosh.app) can do this.
2. Add a line to `plans` in `src/data/plans.js`, e.g.
   `plan('diet-chart', 'Diet Chart', 'High-protein meals for the week', 'Nutrition', 'nutrition', 0)`.
   This gives the file name, title, subtitle, tag, filter group and number of exercises (0 hides it, or use a label such as `'36 foods'`). New lines can go at the top so the newest plan shows first.

## Blog

The Blog currently shows a **Coming soon** page with the topics you'll cover and links to Plans and Gym Vlogs.
When your coaches' articles are ready, replace the sample posts in `src/data/blog.js` and set `blogLive = true` at the top of that file. The blog list, category filter and article pages then appear. The topics on the coming-soon page are in `upcomingTopics` in the same file.

## Dumbbell cursor

On computers with a mouse or trackpad, the pointer is a dumbbell: white across the page and yellow over anything clickable. Text fields keep the normal text cursor, and phones and tablets aren't affected because they have no cursor. It's a pure-CSS cursor (the *Dumbbell cursor* block in `src/index.css`), so it never lags and doesn't slow the page. The images are inlined in 1× and 2× sizes for sharp screens, and the drawings are in `src/assets/cursors/`. To turn it off, delete that block.

## Customising the look

The design tokens are in `src/index.css` (`@theme`):
`ink #101010`, `coal #202020`, `graphite #171717`, `bone #F5F5F5`, and `brand #FFE11B` (the yellow from the logo).
The fonts are **Oswald** (headings) and **Inter** (body), loaded from Google Fonts in `index.html`.

## Deployment

It's a static single-page app. After `npm run build`, upload the `dist/` folder.

- **Netlify:** works out of the box (`public/_redirects`).
- **Vercel:** works out of the box (`vercel.json`).
- **Apache / cPanel:** `.htaccess` is included, so make sure hidden files get uploaded.
- **Sub-folder hosting** (e.g. `example.com/gym/`): set `base: '/gym/'` in `vite.config.js`. The `.htaccess` `RewriteBase` needs to match.

## Accessibility and performance

- Semantic landmarks, a skip-to-content link, a visible focus style, labelled icon buttons and `aria-current` on the active nav link.
- The Gym Vlogs tabs follow the ARIA tabs pattern (arrow keys switch tabs). Dialogs (mobile menu, service details, video player, plan viewer) trap focus, close on Esc and return focus when closed.
- `prefers-reduced-motion` is respected: the gym vlog videos don't autoplay and Framer Motion transforms are switched off. The brand intro still plays (muted, with Skip intro and Esc).
- Images are lazy-loaded with fixed dimensions. Vlog videos only load once they're scrolled into view (or hovered, on the Home page).
