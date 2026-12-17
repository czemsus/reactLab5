import ArticleCard from "../components/ArticleCard";
import type { Article } from "./Dodaj";

function getArticles(): Article[] {
  const data: string | null = localStorage.getItem("articles");
  const articles: Article[] = data ? JSON.parse(data) : [];
  return articles;
}

export function Blog() {
  const articles: Article[] = getArticles();
  return (
    <>
      {articles.map((article, idx) => (
        <ArticleCard
          id={article.id}
          title={article.title}
          key={idx}
        ></ArticleCard>
      ))}
    </>
  );
}
