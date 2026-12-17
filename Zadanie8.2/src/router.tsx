import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./views/HomeView/HomeView";
import { Dodaj } from "./views/AddArticleView/AddArticleView";
import { Blog } from "./views/BlogView/BlogView";
import { ArticleView } from "./views/ArticleView/ArticleView";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/dodaj", element: <Dodaj /> },
      { path: "/blog", element: <Blog /> },
      { path: "article/:id", element: <ArticleView /> },
    ],
  },
]);
