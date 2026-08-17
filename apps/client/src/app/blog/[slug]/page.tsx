import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getAllArticleSlugs } from '@/lib/keystatic';
import { readFile } from 'fs/promises';
import { join } from 'path';
import Markdoc from '@markdoc/markdoc';
import React from 'react';

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article || !article.published) {
    notFound();
  }

  // Read the markdown file directly
  // In production (Vercel), cwd is /vercel/path0/apps/client, so go up 2 levels to repo root
  const rootPath = process.env.NODE_ENV === 'production'
    ? join(process.cwd(), '../../')
    : process.cwd();
  const contentPath = join(rootPath, 'content', 'articles', slug, 'contentEn.mdoc');
  const contentString = await readFile(contentPath, 'utf-8');

  // Remove YAML frontmatter if present
  const cleanContent = contentString.replace(/^---\s*\n.*?\n---\s*\n/s, '');

  // Parse and render Markdoc
  const ast = Markdoc.parse(cleanContent);
  const content = Markdoc.transform(ast);
  const htmlContent = Markdoc.renderers.html(content);

  // Article schema for SEO
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.titleEn,
    "description": article.excerptEn,
    "datePublished": article.publishedDate,
    "dateModified": article.publishedDate,
    "author": {
      "@type": "Person",
      "name": "Moteib bin Nasser AlAjmi",
      "jobTitle": "Marshall Goldsmith Certified Executive Coach",
      "url": "https://www.mindshiftarabia.com/coach"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MINDSHIFT ARABIA",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.mindshiftarabia.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.mindshiftarabia.com/blog/${slug}`
    },
    "keywords": "leadership coaching, management, work-life balance, Saudi Arabia, executive coaching"
  };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="max-w-4xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[#8a9b7a] hover:text-[#0D1A12] font-semibold mb-8 transition-colors"
        >
          <span aria-hidden="true">←</span>
          Back to Blog
        </Link>

        <article className="rounded-[2rem] bg-white shadow-sm p-6 sm:p-8 md:p-12">
          <header className="mb-8 pb-8 border-b border-slate-200">
            <h1
              className="uppercase leading-[0.98] text-[#0D1A12] mb-4"
              style={{ fontFamily: 'var(--font-anton)', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              {article.titleEn}
            </h1>
            <time
              dateTime={article.publishedDate || undefined}
              className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] rounded-full text-[#0D1A12]"
              style={{ background: '#F5E6A3' }}
            >
              {new Date(article.publishedDate || Date.now()).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </header>

          <div
            className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-[#0D1A12] prose-p:text-slate-800 prose-a:text-[#8a9b7a] hover:prose-a:text-[#0D1A12] prose-strong:text-slate-900"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          <footer className="mt-12 pt-8 border-t border-slate-200">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#8a9b7a] hover:text-[#0D1A12] font-semibold transition-colors"
            >
              <span aria-hidden="true">←</span>
              Back to Blog
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: article.titleEn,
    description: article.excerptEn,
    alternates: {
      canonical: `/blog/${slug}`,
      languages: {
        'en': `/blog/${slug}`,
        'ar': `/ar/blog/${slug}`,
        'x-default': `/blog/${slug}`,
      },
    },
    openGraph: {
      title: article.titleEn,
      description: article.excerptEn,
      type: 'article',
      publishedTime: article.publishedDate,
      authors: ['Moteib bin Nasser AlAjmi'],
      url: `https://www.mindshiftarabia.com/blog/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}
