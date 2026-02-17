import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function Footer() {
    const t = useTranslations();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>
                            Bridge<span style={{ color: 'var(--color-accent)' }}>Books</span>
                        </h3>
                        <p>{t('footer.description')}</p>
                    </div>

                    <div>
                        <h4>{t('footer.quickLinks')}</h4>
                        <div className="footer-links">
                            <Link href="/services">{t('nav.services')}</Link>
                            <Link href="/about">{t('nav.about')}</Link>
                            <Link href="/blog">{t('nav.blog')}</Link>
                            <Link href="/contact">{t('nav.contact')}</Link>
                        </div>
                    </div>

                    <div>
                        <h4>{t('footer.contactUs')}</h4>
                        <div className="footer-links">
                            <span>{t('contact.info.phone')}</span>
                            <span>{t('contact.info.location')}</span>
                            <span>{t('contact.info.hours')}</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© {new Date().getFullYear()} BridgeBooks. {t('footer.rights')}</span>
                </div>
            </div>
        </footer>
    );
}
