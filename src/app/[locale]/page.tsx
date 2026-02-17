import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { prisma } from '@/lib/prisma';

async function getLatestArticles(locale: string) {
    const articles = await prisma.article.findMany({
        where: { published: true },
        orderBy: { createdAt: 'desc' },
        take: 3,
    });
    return articles.map((a) => ({
        slug: a.slug,
        title: locale === 'ru' ? a.titleRu : (a.titleEn || a.titleRu),
        excerpt: locale === 'ru' ? a.excerptRu : (a.excerptEn || a.excerptRu),
        date: a.createdAt,
    }));
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;

    return <HomeContent locale={locale} />;
}

async function HomeContent({ locale }: { locale: string }) {
    const articles = await getLatestArticles(locale);

    return (
        <>
            <HeroSection />
            <ServicesSection />
            <WhySection />
            {articles.length > 0 && <BlogPreviewSection articles={articles} />}
            <CTASection />
        </>
    );
}

function HeroSection() {
    const t = useTranslations('hero');
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content animate-fade-in-up">
                    <h1>
                        {t('title').split(' ').slice(0, 1).join(' ')}{' '}
                        <span className="accent">{t('title').split(' ').slice(1, 2).join(' ')}</span>{' '}
                        {t('title').split(' ').slice(2).join(' ')}
                    </h1>
                    <p>{t('subtitle')}</p>
                    <div className="hero-buttons">
                        <Link href="/contact" className="btn btn-primary btn-lg">
                            {t('cta')}
                        </Link>
                        <Link href="/services" className="btn btn-secondary btn-lg">
                            {t('learnMore')}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ServicesSection() {
    const t = useTranslations('services');
    const items = [
        {
            key: 'item1',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
            ),
        },
        {
            key: 'item2',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
            ),
        },
        {
            key: 'item3',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
            ),
        },
        {
            key: 'item4',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
            ),
        },
        {
            key: 'item5',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
            ),
        },
    ];

    return (
        <section className="section">
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--space-8)' }}>
                    <h2 className="section-title">{t('title')}</h2>
                    <p className="section-subtitle mx-auto">{t('description')}</p>
                </div>
                <h3 className="text-center" style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600, marginBottom: 'var(--space-8)', color: 'var(--color-accent)' }}>
                    {t('includes')}
                </h3>
                <div className="grid-3" style={{ maxWidth: 900, margin: '0 auto' }}>
                    {items.map((item) => (
                        <div key={item.key} className="card service-card">
                            <div className="service-icon">{item.icon}</div>
                            <h3>{t(`${item.key}.title`)}</h3>
                            <p>{t(`${item.key}.description`)}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function WhySection() {
    const t = useTranslations('why');
    const items = [
        {
            key: 'experience',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            ),
        },
        {
            key: 'bilingual',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            ),
        },
        {
            key: 'local',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            ),
        },
        {
            key: 'personal',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </svg>
            ),
        },
    ];

    return (
        <section className="section-alt">
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--space-12)' }}>
                    <h2 className="section-title">{t('title')}</h2>
                </div>
                <div className="grid-2">
                    {items.map((item) => (
                        <div key={item.key} className="why-card">
                            <div className="why-icon">{item.icon}</div>
                            <div>
                                <h3>{t(`${item.key}.title`)}</h3>
                                <p>{t(`${item.key}.description`)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function BlogPreviewSection({
    articles,
}: {
    articles: { slug: string; title: string; excerpt: string; date: Date }[];
}) {
    const t = useTranslations('blog');

    return (
        <section className="section">
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--space-12)' }}>
                    <h2 className="section-title">{t('latestPosts')}</h2>
                </div>
                <div className="grid-3">
                    {articles.map((article) => (
                        <Link key={article.slug} href={`/blog/${article.slug}` as '/blog'}>
                            <div className="card blog-card">
                                <div className="blog-card-image" />
                                <div className="blog-card-content">
                                    <div className="blog-card-date">
                                        {new Date(article.date).toLocaleDateString()}
                                    </div>
                                    <h3>{article.title}</h3>
                                    <p>{article.excerpt}</p>
                                    <span className="blog-card-link">{t('readMore')} →</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

function CTASection() {
    const t = useTranslations('cta');
    return (
        <section className="cta-section">
            <div className="container">
                <h2>{t('title')}</h2>
                <p>{t('subtitle')}</p>
                <Link href="/contact" className="btn btn-primary btn-lg" style={{ position: 'relative' }}>
                    {t('button')}
                </Link>
            </div>
        </section>
    );
}
