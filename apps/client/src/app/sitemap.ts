import { MetadataRoute } from 'next'
import { getPublishedArticles } from '@/lib/keystatic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.mindshiftarabia.com'

  // Get all published articles, keeping their real dates for lastModified
  const articles = await getPublishedArticles()

  // Static pages - English
  const staticPagesEn = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/programs`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/coach`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]

  // Static pages - Arabic
  const staticPagesAr = [
    {
      url: `${baseUrl}/ar`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/ar/programs`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ar/coach`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ar/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ar/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]

  // Blog articles - English
  const blogPagesEn = articles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.entry.publishedDate || Date.now()),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Blog articles - Arabic
  const blogPagesAr = articles.map((article) => ({
    url: `${baseUrl}/ar/blog/${article.slug}`,
    lastModified: new Date(article.entry.publishedDate || Date.now()),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [
    ...staticPagesEn,
    ...staticPagesAr,
    ...blogPagesEn,
    ...blogPagesAr,
  ]
}
