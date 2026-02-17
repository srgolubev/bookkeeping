import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';

async function checkAuth() {
    const session = await getSession();
    return session.isLoggedIn;
}

export async function GET() {
    const articles = await prisma.article.findMany({
        orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(articles);
}

export async function POST(req: NextRequest) {
    if (!(await checkAuth())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const data = await req.json();

        const article = await prisma.article.create({
            data: {
                slug: data.slug,
                titleRu: data.titleRu,
                titleEn: data.titleEn || '',
                contentRu: data.contentRu,
                contentEn: data.contentEn || '',
                excerptRu: data.excerptRu || '',
                excerptEn: data.excerptEn || '',
                coverImage: data.coverImage || '',
                published: data.published || false,
                metaDescriptionRu: data.metaDescriptionRu || '',
                metaDescriptionEn: data.metaDescriptionEn || '',
                tags: data.tags || '',
            },
        });

        return NextResponse.json(article);
    } catch (error) {
        console.error('Create article error:', error);
        return NextResponse.json({ error: 'Failed to create article' }, { status: 500 });
    }
}
