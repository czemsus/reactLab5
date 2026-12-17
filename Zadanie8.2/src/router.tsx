import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./views/Home";
import { Dodaj } from "./views/Dodaj";
import { Blog } from "./views/Blog";
import { ArticleView } from "./views/ArticleView";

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
