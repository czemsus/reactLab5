import { Link } from "react-router-dom";
import "./ArticleCard.css";

interface ArticleCardProps {
  id: number;
  title: string;
}

export default function ArticleCard({ id, title }: ArticleCardProps) {
  return (
    <article className="article-card">
      <header className="article-header">
        <span className="article-id">#{id}</span>
        <h1 className="article-title">{title}</h1>
      </header>

      <div className="article-link">
        <Link to={`/article/${id}`}>Czytaj więcej →</Link>
      </div>
    </article>
  );
}
