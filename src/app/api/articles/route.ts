import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';
import { translateArticle } from '@/lib/ai';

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

        // Determine source language and auto-translate if needed
        const hasRu = data.titleRu && data.contentRu;
        const hasEn = data.titleEn && data.contentEn;

        if (hasRu && !hasEn) {
            try {
                const translated = await translateArticle(
                    { title: data.titleRu, content: data.contentRu, excerpt: data.excerptRu || '', metaDescription: data.metaDescriptionRu || '' },
                    'ru', 'en'
                );
                data.titleEn = translated.title;
                data.contentEn = translated.content;
                data.excerptEn = translated.excerpt;
                data.metaDescriptionEn = translated.metaDescription;
            } catch (e) {
                console.error('Auto-translate RU→EN failed:', e);
            }
        } else if (hasEn && !hasRu) {
            try {
                const translated = await translateArticle(
                    { title: data.titleEn, content: data.contentEn, excerpt: data.excerptEn || '', metaDescription: data.metaDescriptionEn || '' },
                    'en', 'ru'
                );
                data.titleRu = translated.title;
                data.contentRu = translated.content;
                data.excerptRu = translated.excerpt;
                data.metaDescriptionRu = translated.metaDescription;
            } catch (e) {
                console.error('Auto-translate EN→RU failed:', e);
            }
        }

        const article = await prisma.article.create({
            data: {
                slug: data.slug,
                titleRu: data.titleRu || '',
                titleEn: data.titleEn || '',
                contentRu: data.contentRu || '',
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
