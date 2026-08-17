import Link from 'next/link';
import { getPublishedArticles } from '@/lib/keystatic';

const TAG_COLORS = ['#F5E6A3', '#B9C9A8', '#A9C2D1', '#F0C9B8'];

export default async function BlogPage() {
  const articles = await getPublishedArticles();

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero */}
      <section
        className="relative w-screen mx-[calc(50%-50vw)] -mt-[84px] sm:-mt-[92px] rounded-b-[2.5rem] sm:rounded-b-[3rem] pt-32 sm:pt-44 pb-14 sm:pb-20 px-4 sm:px-8 text-center"
        style={{ background: '#0D1A12' }}
      >
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B9C9A8] mb-3">
          Blog
        </span>
        <h1
          className="uppercase leading-[0.95] text-[#F2EAD9]"
          style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2.5rem, 7vw, 5rem)' }}
        >
          Leadership Insights
        </h1>
        <p
          className="mt-5 max-w-2xl mx-auto text-lg sm:text-2xl text-[#F2EAD9]/80"
          style={{ fontFamily: 'var(--font-fraunces)', fontStyle: 'italic' }}
        >
          Transformative ideas and practical wisdom to elevate your leadership journey.
        </p>
      </section>

      {/* Articles */}
      <section>
        {articles.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-block p-10 rounded-[2rem] shadow-sm" style={{ background: '#F5E6A3' }}>
              <p className="text-[#0D1A12] text-xl font-semibold">New articles coming soon!</p>
              <p className="text-[#0D1A12]/70 mt-2">Check back for fresh leadership insights</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, i) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group"
              >
                <article className="h-full rounded-[2rem] bg-white shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="p-6 sm:p-8 h-full flex flex-col">
                    {/* Date Badge */}
                    <div className="mb-4">
                      <time
                        dateTime={article.entry.publishedDate || undefined}
                        className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] rounded-full text-[#0D1A12]"
                        style={{ background: TAG_COLORS[i % TAG_COLORS.length] }}
                      >
                        {new Date(article.entry.publishedDate || Date.now()).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </time>
                    </div>

                    {/* Title */}
                    <h2
                      className="uppercase text-[#0D1A12] mb-3 line-clamp-2 leading-[1.05]"
                      style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)' }}
                    >
                      {article.entry.titleEn}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-slate-600 text-base leading-relaxed mb-6 line-clamp-3 flex-grow">
                      {article.entry.excerptEn}
                    </p>

                    {/* Read More Link */}
                    <div className="flex items-center gap-2 text-[#8a9b7a] font-semibold group-hover:gap-3 transition-all duration-300">
                      <span>Read Article</span>
                      <span aria-hidden="true">→</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
