import { prisma } from '@/lib/prisma';
import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.SITE_URL || 'http://localhost:3000';

    const articles = await prisma.article.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
    });

    const staticPages = [
        { url: `${baseUrl}/ru`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 1 },
        { url: `${baseUrl}/en`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
        { url: `${baseUrl}/ru/services`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
        { url: `${baseUrl}/en/services`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
        { url: `${baseUrl}/ru/about`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
        { url: `${baseUrl}/en/about`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 },
        { url: `${baseUrl}/ru/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
        { url: `${baseUrl}/en/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
        { url: `${baseUrl}/ru/contact`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.6 },
        { url: `${baseUrl}/en/contact`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.5 },
    ];

    const articlePages = articles.flatMap((article) => [
        {
            url: `${baseUrl}/ru/blog/${article.slug}`,
            lastModified: article.updatedAt,
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        },
        {
            url: `${baseUrl}/en/blog/${article.slug}`,
            lastModified: article.updatedAt,
            changeFrequency: 'monthly' as const,
            priority: 0.5,
        },
    ]);

    return [...staticPages, ...articlePages];
}
