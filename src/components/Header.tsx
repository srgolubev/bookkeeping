'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Header() {
    const t = useTranslations('nav');
    const pathname = usePathname();
    const params = useParams();
    const locale = params.locale as string;
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '/' as const, label: t('home') },
        { href: '/services' as const, label: t('services') },
        { href: '/about' as const, label: t('about') },
        { href: '/blog' as const, label: t('blog') },
        { href: '/contact' as const, label: t('contact') },
    ];

    return (
        <>
            <header className={`header ${scrolled ? 'scrolled' : ''}`}>
                <div className="header-inner">
                    <Link href="/" className="logo">
                        Bridge<span className="logo-accent">Books</span>
                    </Link>

                    <nav>
                        {navLinks.map((link) => (
                            <Link key={link.href} href={link.href}>
                                {link.label}
                            </Link>
                        ))}
                        <div className="lang-switch">
                            <a
                                href={`/ru${pathname}`}
                                className={locale === 'ru' ? 'active' : ''}
                            >
                                RU
                            </a>
                            <a
                                href={`/en${pathname}`}
                                className={locale === 'en' ? 'active' : ''}
                            >
                                EN
                            </a>
                        </div>
                    </nav>

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </header>

            <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
                {navLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
                <div className="lang-switch" style={{ marginTop: '1rem' }}>
                    <a
                        href={`/ru${pathname}`}
                        className={locale === 'ru' ? 'active' : ''}
                    >
                        RU
                    </a>
                    <a
                        href={`/en${pathname}`}
                        className={locale === 'en' ? 'active' : ''}
                    >
                        EN
                    </a>
                </div>
            </div>
        </>
    );
}
