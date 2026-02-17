'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useState, FormEvent } from 'react';

export default function ContactPage() {
    const t = useTranslations();
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('loading');

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            message: formData.get('message') as string,
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                setStatus('success');
                (e.target as HTMLFormElement).reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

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
                        {t('contact.title')}
                    </h1>
                    <p style={{ fontSize: 'var(--font-size-xl)', color: 'rgba(255,255,255,0.7)', maxWidth: 600, margin: '0 auto' }}>
                        {t('contact.subtitle')}
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">{t('contact.form.name')}</label>
                                <input type="text" id="name" name="name" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">{t('contact.form.email')}</label>
                                <input type="email" id="email" name="email" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">{t('contact.form.phone')}</label>
                                <input type="tel" id="phone" name="phone" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">{t('contact.form.message')}</label>
                                <textarea id="message" name="message" required />
                            </div>

                            {status === 'success' && (
                                <div className="form-message success">{t('contact.form.success')}</div>
                            )}
                            {status === 'error' && (
                                <div className="form-message error">{t('contact.form.error')}</div>
                            )}

                            <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'loading'}>
                                {status === 'loading' ? '...' : t('contact.form.submit')}
                            </button>
                        </form>

                        <div className="contact-info-cards">
                            <div className="contact-info-card">
                                <div className="contact-info-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>{t('contact.form.phone')}</h3>
                                    <p>{t('contact.info.phone')}</p>
                                </div>
                            </div>

                            <div className="contact-info-card">
                                <div className="contact-info-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>{t('contact.info.location')}</h3>
                                    <p>Brooklyn, New York</p>
                                </div>
                            </div>

                            <div className="contact-info-card">
                                <div className="contact-info-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                </div>
                                <div>
                                    <h3>{t('contact.info.hours')}</h3>
                                    <p>{t('contact.info.hours')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
