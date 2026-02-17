import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import AdminLayoutClient from './AdminLayoutClient';
import '../../globals.css';

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getSession();

    if (!session.isLoggedIn) {
        redirect('/admin/login');
    }

    return (
        <html lang="ru">
            <body>
                <AdminLayoutClient>{children}</AdminLayoutClient>
            </body>
        </html>
    );
}
