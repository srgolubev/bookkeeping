'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GeneratePage() {
    const router = useRouter();
    const [prompt, setPrompt] = useState('');
    const [model, setModel] = useState<'claude' | 'gemini'>('claude');
    const [language, setLanguage] = useState<'ru' | 'en'>('ru');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{
        title: string;
        content: string;
        excerpt: string;
        metaDescription: string;
    } | null>(null);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        setLoading(true);
        setError('');
        setResult(null);

        try {
            const res = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, model, language }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Generation failed');
            }

            const data = await res.json();
            setResult(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    };

    const handleSaveAsArticle = async () => {
        if (!result) return;
        setSaving(true);

        const slug = result.title
            .toLowerCase()
            .replace(/[а-яё]/g, (c) => {
                const map: Record<string, string> = {
                    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo',
                    ж: 'zh', з: 'z', и: 'i', й: 'j', к: 'k', л: 'l', м: 'm',
                    н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u',
                    ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch',
                    ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
                };
                return map[c] || c;
            })
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

        const articleData = {
            slug: slug + '-' + Date.now().toString(36),
            titleRu: language === 'ru' ? result.title : '',
            titleEn: language === 'en' ? result.title : '',
            contentRu: language === 'ru' ? result.content : '',
            contentEn: language === 'en' ? result.content : '',
            excerptRu: language === 'ru' ? result.excerpt : '',
            excerptEn: language === 'en' ? result.excerpt : '',
            metaDescriptionRu: language === 'ru' ? result.metaDescription : '',
            metaDescriptionEn: language === 'en' ? result.metaDescription : '',
            published: false,
        };

        try {
            const res = await fetch('/api/articles', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(articleData),
            });

            if (res.ok) {
                const article = await res.json();
                router.push(`/admin/articles/${article.id}/edit`);
            }
        } catch (err) {
            console.error('Save error:', err);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>
            <div className="admin-header">
                <h1>🤖 AI-генерация статей</h1>
            </div>

            <div className="generate-form">
                {/* Model Selection */}
                <div style={{ marginBottom: 'var(--space-6)' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--space-3)', fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>
                        Модель
                    </label>
                    <div className="model-select">
                        <div
                            className={`model-option ${model === 'claude' ? 'selected' : ''}`}
                            onClick={() => setModel('claude')}
                        >
                            <h4>Claude Opus</h4>
                            <p>claude-opus-4-6 с thinking</p>
                        </div>
                        <div
                            className={`model-option ${model === 'gemini' ? 'selected' : ''}`}
                            onClick={() => setModel('gemini')}
                        >
                            <h4>Gemini Pro</h4>
                            <p>gemini-3-pro-preview с thinking</p>
                        </div>
                    </div>
                </div>

                {/* Language Selection */}
                <div style={{ marginBottom: 'var(--space-6)' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--space-3)', fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>
                        Язык статьи
                    </label>
                    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                        <button
                            type="button"
                            className={`btn ${language === 'ru' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setLanguage('ru')}
                            style={{ padding: 'var(--space-2) var(--space-4)' }}
                        >
                            🇷🇺 Русский
                        </button>
                        <button
                            type="button"
                            className={`btn ${language === 'en' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setLanguage('en')}
                            style={{ padding: 'var(--space-2) var(--space-4)' }}
                        >
                            🇺🇸 English
                        </button>
                    </div>
                </div>

                {/* Prompt */}
                <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                    <label>Промпт</label>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Опишите тему статьи, например: «5 налоговых ошибок, которые делают малые бизнесы в Нью-Йорке» или «Как выбрать систему бухгалтерского учёта для ресторана в NYC»"
                        rows={4}
                    />
                </div>

                {error && <div className="form-message error" style={{ marginBottom: 'var(--space-4)' }}>{error}</div>}

                <button
                    type="button"
                    className="btn btn-primary btn-lg"
                    onClick={handleGenerate}
                    disabled={loading || !prompt.trim()}
                >
                    {loading ? '⏳ Генерация...' : '🚀 Сгенерировать'}
                </button>
            </div>

            {/* Preview */}
            {result && (
                <div className="generate-preview">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
                        <h2 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 700 }}>Предпросмотр</h2>
                        <button
                            className="btn btn-primary"
                            onClick={handleSaveAsArticle}
                            disabled={saving}
                        >
                            {saving ? 'Сохранение...' : '💾 Сохранить как статью'}
                        </button>
                    </div>

                    <h3 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 700, marginBottom: 'var(--space-4)', color: 'var(--color-primary)' }}>
                        {result.title}
                    </h3>

                    <div
                        style={{
                            padding: 'var(--space-4)',
                            background: 'var(--color-bg-alt)',
                            borderRadius: 'var(--border-radius)',
                            marginBottom: 'var(--space-4)',
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--color-text-light)',
                        }}
                    >
                        <strong>Excerpt:</strong> {result.excerpt}
                        <br />
                        <strong>Meta:</strong> {result.metaDescription}
                    </div>

                    <div
                        className="article-content"
                        dangerouslySetInnerHTML={{ __html: result.content }}
                    />
                </div>
            )}
        </div>
    );
}
