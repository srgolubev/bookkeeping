'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

const TipTapEditor = dynamic(() => import('@/components/TipTapEditor'), { ssr: false });

interface ArticleFormProps {
    initialData?: {
        id?: string;
        slug: string;
        titleRu: string;
        titleEn: string;
        contentRu: string;
        contentEn: string;
        excerptRu: string;
        excerptEn: string;
        metaDescriptionRu: string;
        metaDescriptionEn: string;
        tags: string;
        published: boolean;
    };
}

export default function ArticleForm({ initialData }: ArticleFormProps) {
    const router = useRouter();
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<'ru' | 'en'>('ru');

    const [formData, setFormData] = useState({
        slug: initialData?.slug || '',
        titleRu: initialData?.titleRu || '',
        titleEn: initialData?.titleEn || '',
        contentRu: initialData?.contentRu || '',
        contentEn: initialData?.contentEn || '',
        excerptRu: initialData?.excerptRu || '',
        excerptEn: initialData?.excerptEn || '',
        metaDescriptionRu: initialData?.metaDescriptionRu || '',
        metaDescriptionEn: initialData?.metaDescriptionEn || '',
        tags: initialData?.tags || '',
        published: initialData?.published || false,
    });

    const handleSubmit = async (e: FormEvent, publish?: boolean) => {
        e.preventDefault();
        setSaving(true);

        const data = { ...formData, published: publish ?? formData.published };
        const url = initialData?.id
            ? `/api/articles/${initialData.id}`
            : '/api/articles';
        const method = initialData?.id ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                router.push('/admin/articles');
                router.refresh();
            }
        } catch (error) {
            console.error('Save error:', error);
        } finally {
            setSaving(false);
        }
    };

    const generateSlug = (title: string) => {
        return title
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
    };

    return (
        <form onSubmit={(e) => handleSubmit(e)}>
            <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
                {/* Main content */}
                <div style={{ flex: 1 }}>
                    {/* Language tabs */}
                    <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                        <button
                            type="button"
                            onClick={() => setActiveTab('ru')}
                            className={`btn ${activeTab === 'ru' ? 'btn-primary' : 'btn-outline'}`}
                            style={{ padding: 'var(--space-2) var(--space-4)' }}
                        >
                            🇷🇺 Русский
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('en')}
                            className={`btn ${activeTab === 'en' ? 'btn-primary' : 'btn-outline'}`}
                            style={{ padding: 'var(--space-2) var(--space-4)' }}
                        >
                            🇺🇸 English
                        </button>
                    </div>

                    {/* Title */}
                    <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                        <label>Заголовок ({activeTab.toUpperCase()})</label>
                        <input
                            type="text"
                            value={activeTab === 'ru' ? formData.titleRu : formData.titleEn}
                            onChange={(e) => {
                                const field = activeTab === 'ru' ? 'titleRu' : 'titleEn';
                                setFormData({ ...formData, [field]: e.target.value });
                                if (activeTab === 'ru' && !initialData?.id) {
                                    setFormData((prev) => ({ ...prev, [field]: e.target.value, slug: generateSlug(e.target.value) }));
                                }
                            }}
                            placeholder={activeTab === 'ru' ? 'Заголовок статьи' : 'Article title'}
                            style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600 }}
                        />
                    </div>

                    {/* Content Editor */}
                    <div style={{ marginBottom: 'var(--space-4)' }}>
                        <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>
                            Контент ({activeTab.toUpperCase()})
                        </label>
                        <div className="editor-container">
                            <TipTapEditor
                                key={activeTab}
                                content={activeTab === 'ru' ? formData.contentRu : formData.contentEn}
                                onChange={(html) => {
                                    const field = activeTab === 'ru' ? 'contentRu' : 'contentEn';
                                    setFormData({ ...formData, [field]: html });
                                }}
                            />
                        </div>
                    </div>

                    {/* Excerpt */}
                    <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                        <label>Описание ({activeTab.toUpperCase()})</label>
                        <textarea
                            value={activeTab === 'ru' ? formData.excerptRu : formData.excerptEn}
                            onChange={(e) => {
                                const field = activeTab === 'ru' ? 'excerptRu' : 'excerptEn';
                                setFormData({ ...formData, [field]: e.target.value });
                            }}
                            placeholder="Краткое описание для карточки статьи"
                            rows={3}
                        />
                    </div>
                </div>

                {/* Sidebar */}
                <div style={{ width: 300, flexShrink: 0 }}>
                    <div className="card" style={{ position: 'sticky', top: 'var(--space-4)' }}>
                        <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                            <label>Slug</label>
                            <input
                                type="text"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                placeholder="article-url-slug"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                            <label>Meta Description ({activeTab.toUpperCase()})</label>
                            <textarea
                                value={activeTab === 'ru' ? formData.metaDescriptionRu : formData.metaDescriptionEn}
                                onChange={(e) => {
                                    const field = activeTab === 'ru' ? 'metaDescriptionRu' : 'metaDescriptionEn';
                                    setFormData({ ...formData, [field]: e.target.value });
                                }}
                                rows={3}
                                placeholder="SEO описание (до 160 символов)"
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                            <label>Теги</label>
                            <input
                                type="text"
                                value={formData.tags}
                                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                placeholder="бухгалтерия, налоги, nyc"
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={saving}
                                style={{ width: '100%' }}
                            >
                                {saving ? 'Сохранение...' : 'Сохранить черновик'}
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                disabled={saving}
                                style={{ width: '100%', background: 'var(--color-success)', boxShadow: 'none' }}
                                onClick={(e) => handleSubmit(e as unknown as FormEvent, true)}
                            >
                                Опубликовать
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
