import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { prisma } from '@/lib/prisma';

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;

    const articles = await prisma.article.findMany({
        where: { published: true },
        orderBy: { createdAt: 'desc' },
    });

    return <BlogContent locale={locale} articles={articles} />;
}

function BlogContent({ locale, articles }: {
    locale: string; articles: Array<{
        slug: string;
        titleRu: string;
        titleEn: string;
        excerptRu: string;
        excerptEn: string;
        createdAt: Date;
        coverImage: string;
    }>
}) {
    const t = useTranslations('blog');

    return (
        <>
            <section
                className="section"
                style={{
                    paddingTop: 'calc(var(--header-height) + var(--space-16))',
                    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)',
                }}
            >
                <div className="container text-center">
                    <h1 style={{ fontSize: 'var(--font-size-5xl)', fontWeight: 700, color: '#fff', marginBottom: 'var(--space-4)' }}>
                        {t('title')}
                    </h1>
                    <p style={{ fontSize: 'var(--font-size-xl)', color: 'rgba(255,255,255,0.7)', maxWidth: 600, margin: '0 auto' }}>
                        {t('subtitle')}
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    {articles.length === 0 ? (
                        <div className="text-center" style={{ padding: 'var(--space-16) 0' }}>
                            <p style={{ fontSize: 'var(--font-size-lg)', color: 'var(--color-text-light)' }}>
                                {t('noPosts')}
                            </p>
                        </div>
                    ) : (
                        <div className="grid-3">
                            {articles.map((article) => (
                                <Link key={article.slug} href={`/blog/${article.slug}` as '/blog'}>
                                    <div className="card blog-card">
                                        {article.coverImage ? (
                                            <img src={article.coverImage} alt="" className="blog-card-image" />
                                        ) : (
                                            <div className="blog-card-image" />
                                        )}
                                        <div className="blog-card-content">
                                            <div className="blog-card-date">
                                                {new Date(article.createdAt).toLocaleDateString(locale === 'ru' ? 'ru-RU' : 'en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                })}
                                            </div>
                                            <h3>{locale === 'ru' ? article.titleRu : (article.titleEn || article.titleRu)}</h3>
                                            <p>{locale === 'ru' ? article.excerptRu : (article.excerptEn || article.excerptRu)}</p>
                                            <span className="blog-card-link">{t('readMore')} →</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
