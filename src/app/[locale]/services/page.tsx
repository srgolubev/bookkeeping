import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function ServicesPage() {
    const t = useTranslations('services');
    const tCta = useTranslations('cta');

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
        <>
            <section
                className="section"
                style={{
                    paddingTop: 'calc(var(--header-height) + var(--space-16))',
                    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)',
                }}
            >
                <div className="container text-center">
                    <h1 style={{ fontSize: 'var(--font-size-5xl)', fontWeight: 700, color: '#fff', marginBottom: 'var(--space-4)', letterSpacing: 'var(--letter-spacing-tight)' }}>
                        {t('title')}
                    </h1>
                    <p style={{ fontSize: 'var(--font-size-xl)', color: 'rgba(255,255,255,0.7)', maxWidth: 600, margin: '0 auto' }}>
                        {t('subtitle')}
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="text-center" style={{ marginBottom: 'var(--space-8)' }}>
                        <p className="section-subtitle mx-auto" style={{ fontSize: 'var(--font-size-lg)' }}>{t('description')}</p>
                    </div>

                    <h2 className="text-center" style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 700, marginBottom: 'var(--space-10)', color: 'var(--color-accent)' }}>
                        {t('includes')}
                    </h2>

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

            <section className="cta-section">
                <div className="container">
                    <h2 style={{ fontSize: 'var(--font-size-3xl)' }}>
                        {tCta('title')}
                    </h2>
                    <p>
                        {tCta('subtitle')}
                    </p>
                    <Link href="/contact" className="btn btn-primary btn-lg" style={{ position: 'relative' }}>
                        {tCta('button')}
                    </Link>
                </div>
            </section>
        </>
    );
}
