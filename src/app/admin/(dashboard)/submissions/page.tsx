import { prisma } from '@/lib/prisma';

export default async function SubmissionsPage() {
    const submissions = await prisma.contactSubmission.findMany({
        orderBy: { createdAt: 'desc' },
    });

    return (
        <div>
            <div className="admin-header">
                <h1>Заявки</h1>
            </div>

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Имя</th>
                        <th>Email</th>
                        <th>Телефон</th>
                        <th>Сообщение</th>
                        <th>Дата</th>
                    </tr>
                </thead>
                <tbody>
                    {submissions.length === 0 ? (
                        <tr>
                            <td colSpan={5} style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--color-text-light)' }}>
                                Нет заявок.
                            </td>
                        </tr>
                    ) : (
                        submissions.map((s) => (
                            <tr key={s.id}>
                                <td style={{ fontWeight: 600 }}>{s.name}</td>
                                <td>
                                    <a href={`mailto:${s.email}`} style={{ color: 'var(--color-accent)' }}>
                                        {s.email}
                                    </a>
                                </td>
                                <td>{s.phone || '—'}</td>
                                <td style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {s.message}
                                </td>
                                <td style={{ color: 'var(--color-text-light)' }}>
                                    {new Date(s.createdAt).toLocaleDateString('ru-RU')}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
