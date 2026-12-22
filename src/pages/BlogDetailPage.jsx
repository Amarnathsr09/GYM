import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import BlogCard from '../components/cards/BlogCard.jsx';
import Button from '../components/ui/Button.jsx';
import SmartImage from '../components/ui/SmartImage.jsx';
import { blogLive, getPost, posts } from '../data/blog.js';
import { getTrainer } from '../data/trainers.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { Link } from '../lib/router.jsx';
import { EASE, asset, formatDate } from '../lib/utils.js';
import CtaBand from '../sections/shared/CtaBand.jsx';
import BlogPage from './BlogPage.jsx';
import NotFoundPage from './NotFoundPage.jsx';

/** Renders one block of article content. */
function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-12 font-display text-3xl font-medium uppercase leading-tight">{block.text}</h2>;
    case 'ul':
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-lg leading-relaxed text-bone/85">
              <Check aria-hidden="true" className="mt-1.5 size-5 shrink-0 text-brand" />
              {item}
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return <blockquote className="my-10 border-l-[3px] border-brand pl-6 font-display text-3xl uppercase leading-tight">{block.text}</blockquote>;
    case 'tip':
      return (
        <aside className="mt-10 rounded-2xl border border-brand/30 bg-brand/[0.06] p-6">
          <p className="font-semibold text-brand">Coach’s tip</p>
          <p className="mt-2 text-lg leading-relaxed">{block.text}</p>
        </aside>
      );
    default:
      return <p className="mt-6 text-lg leading-[1.8] text-bone/85">{block.text}</p>;
  }
}

export default function BlogDetailPage({ params }) {
  // While the blog is "coming soon", article links show the coming-soon page.
  if (!blogLive) return <BlogPage />;
  return <Article slug={params.slug} />;
}

function Article({ slug }) {
  const post = getPost(slug);
  usePageMeta(post?.title ?? 'Article not found', post?.excerpt);
  if (!post) return <NotFoundPage message="We couldn’t find that article. It may have been moved or renamed." />;

  const author = getTrainer(post.authorId);
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const show = (delay) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: EASE } });

  return (
    <>
      <article>
        <header className="container-x pt-32 md:pt-40">
          <div className="mx-auto max-w-4xl">
            <motion.div {...show(0)}>
              <Link to="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-mute transition-colors hover:text-brand">
                <ArrowLeft aria-hidden="true" className="size-4" /> All articles
              </Link>
            </motion.div>
            <motion.p {...show(0.05)} className="mt-6"><span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-ink">{post.category}</span></motion.p>
            <motion.h1 {...show(0.1)} className="mt-6 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-semibold uppercase leading-[0.98]">{post.title}</motion.h1>
            <motion.p {...show(0.15)} className="mt-6 text-xl leading-relaxed text-bone/75">{post.excerpt}</motion.p>
            <motion.div {...show(0.2)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-white/8 py-5">
              {author && (
                <div className="flex items-center gap-3">
                  <img src={asset(author.image)} alt="" width="48" height="48" className="size-12 rounded-full object-cover object-[50%_18%]" />
                  <div>
                    <p className="font-semibold">{author.name}</p>
                    <p className="text-sm text-mute">{author.designation}</p>
                  </div>
                </div>
              )}
              <p className="flex flex-wrap gap-x-2 text-sm text-mute sm:ml-auto">
                <span>Published <time dateTime={post.date}>{formatDate(post.date)}</time></span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime} min read</span>
              </p>
            </motion.div>
          </div>
        </header>

        <motion.div {...show(0.25)} className="container-x mt-10">
          <div className="mx-auto aspect-[16/8] max-w-6xl overflow-hidden rounded-3xl border border-white/8">
            <SmartImage src={post.image} alt="" priority width="1600" height="1000" className="h-full w-full object-cover" />
          </div>
        </motion.div>

        <div className="container-x">
          <div className="mx-auto max-w-[68ch] py-14 md:py-20">
            {post.body.map((block, i) => <Block key={i} block={block} />)}

            {author && (
              <div className="mt-16 flex flex-col gap-5 rounded-3xl border border-white/8 bg-graphite p-6 sm:flex-row sm:items-center sm:p-8">
                <img src={asset(author.image)} alt="" width="80" height="80" className="size-20 shrink-0 rounded-2xl object-cover object-[50%_18%]" />
                <div>
                  <p className="text-sm text-mute">Written by</p>
                  <p className="font-display text-2xl uppercase">{author.name}</p>
                  <p className="mt-1 text-mute">{author.designation} · {author.experience} coaching</p>
                </div>
                <div className="sm:ml-auto">
                  <Button to="/trainers" variant="outline" size="sm">Meet the coaches</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      <section aria-labelledby="related" className="section-y border-t border-white/8 bg-graphite">
        <div className="container-x">
          <h2 id="related" className="font-display text-4xl font-semibold uppercase">Keep reading</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => <BlogCard key={p.slug} post={p} index={i} />)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
