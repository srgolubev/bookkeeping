import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';

async function checkAuth() {
    const session = await getSession();
    return session.isLoggedIn;
}

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const article = await prisma.article.findUnique({ where: { id } });
    if (!article) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json(article);
}

export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    if (!(await checkAuth())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const data = await req.json();

    try {
        const article = await prisma.article.update({
            where: { id },
            data: {
                slug: data.slug,
                titleRu: data.titleRu,
                titleEn: data.titleEn,
                contentRu: data.contentRu,
                contentEn: data.contentEn,
                excerptRu: data.excerptRu,
                excerptEn: data.excerptEn,
                coverImage: data.coverImage,
                published: data.published,
                metaDescriptionRu: data.metaDescriptionRu,
                metaDescriptionEn: data.metaDescriptionEn,
                tags: data.tags,
            },
        });
        return NextResponse.json(article);
    } catch (error) {
        console.error('Update article error:', error);
        return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
    }
}

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    if (!(await checkAuth())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    try {
        await prisma.article.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Delete article error:', error);
        return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
    }
}
