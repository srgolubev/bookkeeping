import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import ArticleForm from '@/components/ArticleForm';

export default async function EditArticlePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const article = await prisma.article.findUnique({ where: { id } });

    if (!article) {
        notFound();
    }

    return (
        <div>
            <div className="admin-header">
                <h1>Редактирование: {article.titleRu}</h1>
            </div>
            <ArticleForm
                initialData={{
                    id: article.id,
                    slug: article.slug,
                    titleRu: article.titleRu,
                    titleEn: article.titleEn,
                    contentRu: article.contentRu,
                    contentEn: article.contentEn,
                    excerptRu: article.excerptRu,
                    excerptEn: article.excerptEn,
                    metaDescriptionRu: article.metaDescriptionRu,
                    metaDescriptionEn: article.metaDescriptionEn,
                    tags: article.tags,
                    published: article.published,
                }}
            />
        </div>
    );
}
