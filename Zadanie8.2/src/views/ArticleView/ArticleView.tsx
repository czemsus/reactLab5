import { useParams, Link } from "react-router-dom";
import type { Article } from "../AddArticleView/AddArticleView";

export function ArticleView() {
  const { id } = useParams<{ id: string }>();

  const data = localStorage.getItem("articles");
  const articles: Article[] = data ? JSON.parse(data) : [];

  const article = articles.find((a) => a.id === Number(id));

  if (!article) {
    return (
      <div>
        <h2>Nie znaleziono artykułu o ID: {id}</h2>
        <Link to="/blog">← Wróć do bloga</Link>
      </div>
    );
  }

  return (
    <article className="article-card">
      <header className="article-header">
        <span className="article-id">#{article.id}</span>
        <h1 className="article-title">{article.title}</h1>
      </header>

      <div className="article-content">
        <p>{article.content}</p>
      </div>

      <Link to="/blog">← Wróć do listy artykułów</Link>
    </article>
  );
}
