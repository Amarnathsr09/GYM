import { useEffect, useState } from 'react';
import BlogCard from '../components/cards/BlogCard.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import { blogLive, categories, posts } from '../data/blog.js';
import { media } from '../data/media.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { useRouter } from '../lib/router.jsx';
import BlogComingSoon from '../sections/blog/BlogComingSoon.jsx';
import CtaBand from '../sections/shared/CtaBand.jsx';

export default function BlogPage() {
  usePageMeta('Blog', 'Training, nutrition and recovery advice from our coaches — coming soon.');
  const { query, navigate } = useRouter();
  const [category, setCategory] = useState('All');

  // Plans used to live at /blog?tab=plans; they have their own page now.
  useEffect(() => {
    if (query.get('tab') === 'plans') navigate('/plans', { replace: true });
  }, [query, navigate]);

  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const filtered = category === 'All' ? sorted : sorted.filter((post) => post.category === category);
  const [featured, ...rest] = filtered;

  return (
    <>
      <PageHeader crumb="Blog" title="From the coaches" intro="Practical advice on training, nutrition and recovery from the people who coach on our floor." image={media.headers.blog} />
      <section aria-label="Blog" className="section-y">
        <div className="container-x">
          {!blogLive ? (
            <BlogComingSoon />
          ) : (
            <>
              <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={category === item}
                    className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${category === item ? 'border-brand bg-brand/12 text-brand' : 'border-white/12 text-bone/80 hover:border-brand hover:text-brand'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {featured && (
                <div className="mt-10">
                  <BlogCard key={featured.slug} post={featured} featured />
                </div>
              )}
              {rest.length > 0 && (
                <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post, i) => <BlogCard key={post.slug} post={post} index={i} />)}
                </div>
              )}
            </>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
