import { useTranslations } from 'next-intl';

export default function AboutPage() {
    const t = useTranslations('about');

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
                    <h1
                        style={{
                            fontSize: 'var(--font-size-5xl)',
                            fontWeight: 700,
                            color: '#fff',
                            marginBottom: 'var(--space-4)',
                            letterSpacing: 'var(--letter-spacing-tight)',
                        }}
                    >
                        {t('title')}
                    </h1>
                    <p
                        style={{
                            fontSize: 'var(--font-size-xl)',
                            color: 'rgba(255,255,255,0.7)',
                            maxWidth: 600,
                            margin: '0 auto',
                        }}
                    >
                        {t('subtitle')}
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="about-grid">
                        <img
                            src="/images/profile.jpg"
                            alt="BridgeBooks"
                            className="about-image"
                        />
                        <div className="about-text">
                            <h2>{t('subtitle')}</h2>
                            <p>{t('story')}</p>

                            <h3
                                style={{
                                    fontSize: 'var(--font-size-xl)',
                                    fontWeight: 600,
                                    color: 'var(--color-primary)',
                                    marginBottom: 'var(--space-5)',
                                }}
                            >
                                {t('credentials')}
                            </h3>
                            <div className="credentials-list">
                                <div className="credential-item">
                                    <span className="check">✓</span>
                                    <span>{t('cert1')}</span>
                                </div>
                                <div className="credential-item">
                                    <span className="check">✓</span>
                                    <span>{t('cert2')}</span>
                                </div>
                                <div className="credential-item">
                                    <span className="check">✓</span>
                                    <span>{t('cert3')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
