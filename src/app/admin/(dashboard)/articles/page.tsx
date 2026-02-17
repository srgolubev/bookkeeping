import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function ArticlesPage() {
    const articles = await prisma.article.findMany({
        orderBy: { createdAt: 'desc' },
    });

    return (
        <div>
            <div className="admin-header">
                <h1>Статьи</h1>
                <Link href="/admin/articles/new" className="btn btn-primary">
                    + Новая статья
                </Link>
            </div>

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Заголовок</th>
                        <th>Slug</th>
                        <th>Статус</th>
                        <th>Дата</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {articles.length === 0 ? (
                        <tr>
                            <td colSpan={5} style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--color-text-light)' }}>
                                Нет статей. Создайте первую или сгенерируйте с помощью AI.
                            </td>
                        </tr>
                    ) : (
                        articles.map((article) => (
                            <tr key={article.id}>
                                <td style={{ fontWeight: 600 }}>{article.titleRu}</td>
                                <td style={{ color: 'var(--color-text-light)' }}>{article.slug}</td>
                                <td>
                                    <span className={`status-badge ${article.published ? 'published' : 'draft'}`}>
                                        {article.published ? 'Опубликовано' : 'Черновик'}
                                    </span>
                                </td>
                                <td style={{ color: 'var(--color-text-light)' }}>
                                    {new Date(article.createdAt).toLocaleDateString('ru-RU')}
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                                        <Link
                                            href={`/admin/articles/${article.id}/edit`}
                                            className="btn btn-outline"
                                            style={{ padding: 'var(--space-1) var(--space-3)', fontSize: 'var(--font-size-xs)' }}
                                        >
                                            Редактировать
                                        </Link>
                                        <DeleteButton id={article.id} />
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

function DeleteButton({ id }: { id: string }) {
    return (
        <form
            action={async () => {
                'use server';
                await prisma.article.delete({ where: { id } });
                const { revalidatePath } = await import('next/cache');
                revalidatePath('/admin/articles');
            }}
        >
            <button
                type="submit"
                style={{
                    padding: 'var(--space-1) var(--space-3)',
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-error)',
                    border: '1px solid var(--color-error)',
                    borderRadius: 'var(--border-radius-sm)',
                    background: 'transparent',
                    cursor: 'pointer',
                }}
            >
                Удалить
            </button>
        </form>
    );
}
