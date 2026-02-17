import ArticleForm from '@/components/ArticleForm';

export default function NewArticlePage() {
    return (
        <div>
            <div className="admin-header">
                <h1>Новая статья</h1>
            </div>
            <ArticleForm />
        </div>
    );
}
