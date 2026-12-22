import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getTrainer } from '../../data/trainers.js';
import { Link } from '../../lib/router.jsx';
import { formatDate } from '../../lib/utils.js';
import Reveal from '../ui/Reveal.jsx';
import SmartImage from '../ui/SmartImage.jsx';

/** Blog listing card. The "Read more" link stretches over the whole card. */
export default function BlogCard({ post, index = 0, featured = false }) {
  const author = getTrainer(post.authorId);
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={`group relative flex h-full overflow-hidden rounded-2xl border border-white/8 bg-graphite transition-colors duration-300 hover:border-brand/40 ${featured ? 'flex-col lg:flex-row' : 'flex-col'}`}
      >
        <div className={`relative overflow-hidden ${featured ? 'aspect-[16/10] lg:aspect-auto lg:w-[58%]' : 'aspect-[16/10]'}`}>
          <SmartImage src={post.image} alt="" width="1600" height="1000" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-ink">{post.category}</span>
        </div>
        <div className={`flex flex-1 flex-col ${featured ? 'p-7 lg:p-10' : 'p-6'}`}>
          <p className="flex flex-wrap items-center gap-x-2 text-sm text-mute">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime} min read</span>
          </p>
          <h3 className={`mt-3 font-display font-medium uppercase leading-[1.08] ${featured ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}>{post.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-mute">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-mute">
              By <span className="font-medium text-bone">{author?.name ?? 'Our coaches'}</span>
            </p>
            <Link
              to={`/blog/${post.slug}`}
              aria-label={`Read more: ${post.title}`}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand after:absolute after:inset-0 after:rounded-2xl"
            >
              Read more
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}
