'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();

    const navItems = [
        { href: '/admin', label: '📊 Дашборд', exact: true },
        { href: '/admin/articles', label: '📝 Статьи', exact: false },
        { href: '/admin/generate', label: '🤖 Генерация', exact: false },
        { href: '/admin/submissions', label: '📩 Заявки', exact: false },
    ];

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/admin/login');
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <h2>
                    Bridge<span style={{ color: 'var(--color-accent)' }}>Books</span>
                </h2>
                <nav>
                    {navItems.map((item) => {
                        const isActive = item.exact
                            ? pathname === item.href
                            : pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={isActive ? 'active' : ''}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
                <div style={{ marginTop: 'auto', paddingTop: 'var(--space-8)' }}>
                    <Link href="/ru" style={{ color: 'rgba(255,255,255,0.5)', fontSize: 'var(--font-size-sm)', display: 'block', marginBottom: 'var(--space-4)' }}>
                        ← На сайт
                    </Link>
                    <button
                        onClick={handleLogout}
                        style={{
                            color: 'rgba(255,255,255,0.5)',
                            fontSize: 'var(--font-size-sm)',
                            width: '100%',
                            textAlign: 'left',
                            padding: 'var(--space-3) var(--space-4)',
                            borderRadius: 'var(--border-radius-sm)',
                        }}
                    >
                        Выйти
                    </button>
                </div>
            </aside>
            <main className="admin-main">{children}</main>
        </div>
    );
}
