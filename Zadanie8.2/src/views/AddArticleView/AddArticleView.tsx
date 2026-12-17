import { useState } from "react";
import "./Dodaj.css";
import { useNavigate, type NavigateFunction } from "react-router-dom";

export interface Article {
  id: number;
  title: string;
  content: string;
}

function getNextID(): number {
  const data = localStorage.getItem("articles");
  const articles: Article[] = data ? JSON.parse(data) : [];

  if (articles.length === 0) {
    return 1;
  }

  return Math.max(...articles.map((a) => a.id)) + 1;
}

export function Dodaj() {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const navigate: NavigateFunction = useNavigate();

  const nextId: number = getNextID();

  function handleSubmit(e: React.FormEvent): void {
    e.preventDefault();

    const newArticle: Article = {
      id: nextId,
      title: title,
      content: content,
    };

    const data = localStorage.getItem("articles");
    const articles: Article[] = data ? JSON.parse(data) : [];

    articles.push(newArticle);
    localStorage.setItem("articles", JSON.stringify(articles));

    navigate("/blog");
  }

  return (
    <div className="form-container">
      <h2>Dodaj nowy artykuł</h2>

      <form className="article-form">
        <div className="form-group">
          <label htmlFor="title">Tytuł</label>
          <input
            id="title"
            type="text"
            placeholder="Wpisz tytuł artykułu..."
            required
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Treść</label>
          <textarea
            id="content"
            placeholder="Wpisz treść artykułu..."
            required
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <button type="submit" className="submit-btn" onClick={handleSubmit}>
          DODAJ
        </button>
      </form>
    </div>
  );
}
