import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { Metadata } from 'next';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
    const { locale, slug } = await params;
    const article = await prisma.article.findUnique({ where: { slug } });
    if (!article) return {};

    const title = locale === 'ru' ? article.titleRu : (article.titleEn || article.titleRu);
    const description = locale === 'ru' ? article.metaDescriptionRu : (article.metaDescriptionEn || article.metaDescriptionRu);

    return { title, description };
}

export default async function ArticlePage({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>;
}) {
    const { locale, slug } = await params;
    const article = await prisma.article.findUnique({ where: { slug } });

    if (!article || !article.published) {
        notFound();
    }

    const title = locale === 'ru' ? article.titleRu : (article.titleEn || article.titleRu);
    const content = locale === 'ru' ? article.contentRu : (article.contentEn || article.contentRu);

    return (
        <>
            <div className="article-header">
                <div className="container">
                    <h1>{title}</h1>
                    <div className="article-date">
                        {new Date(article.createdAt).toLocaleDateString(
                            locale === 'ru' ? 'ru-RU' : 'en-US',
                            { year: 'numeric', month: 'long', day: 'numeric' }
                        )}
                    </div>
                </div>
            </div>

            <div
                className="article-content"
                dangerouslySetInnerHTML={{ __html: content }}
            />

            <div className="container" style={{ paddingBottom: 'var(--space-16)' }}>
                <Link href="/blog" className="btn btn-outline">
                    {locale === 'ru' ? '← Назад к блогу' : '← Back to Blog'}
                </Link>
            </div>
        </>
    );
}
