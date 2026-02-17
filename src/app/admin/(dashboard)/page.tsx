import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
    const articleCount = await prisma.article.count();
    const publishedCount = await prisma.article.count({ where: { published: true } });
    const draftCount = await prisma.article.count({ where: { published: false } });
    const submissionCount = await prisma.contactSubmission.count();

    const stats = [
        { label: 'Всего статей', value: articleCount, color: 'var(--color-accent)' },
        { label: 'Опубликовано', value: publishedCount, color: 'var(--color-success)' },
        { label: 'Черновики', value: draftCount, color: 'var(--color-text-light)' },
        { label: 'Заявки', value: submissionCount, color: '#3498db' },
    ];

    return (
        <div>
            <div className="admin-header">
                <h1>Дашборд</h1>
            </div>

            <div className="grid-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="card"
                        style={{ textAlign: 'center', padding: 'var(--space-8)' }}
                    >
                        <div
                            style={{
                                fontSize: 'var(--font-size-4xl)',
                                fontWeight: 700,
                                color: stat.color,
                                marginBottom: 'var(--space-2)',
                            }}
                        >
                            {stat.value}
                        </div>
                        <div style={{ color: 'var(--color-text-light)', fontSize: 'var(--font-size-sm)' }}>
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
