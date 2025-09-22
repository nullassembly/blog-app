import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./components/app/AppLayout.tsx";
import Home from "./components/app/Home.tsx";
import Article from "./components/app/Article.tsx";
import {
  loadArticle,
  // loadArticles,
  loadCategoryArticles,
} from "./lib/loader.ts";
import AddArticle from "./components/app/AddArticle.tsx";
import UpdateArticle from "./components/app/UpdateArticle.tsx";
import Category from "./components/app/Category.tsx";
// limit categories params
// add preview or header
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        index: true,
        element: <Home />,
        // loader: loadArticles,
      },
      {
        path: "/about",
        element: (
          <div className="h-screen flex justify-center items-center">
            <h1 className="text-4xl">About Page!</h1>
          </div>
        ),
      },
      {
        path: "/post",
        element: <AddArticle />,
      },
      {
        path: "/update/:slug",
        element: <UpdateArticle />,
        loader: loadArticle,
      },
      {
        path: "/:slug",
        element: <Article />,
        loader: loadArticle,
      },
      {
        path: "/categories/:category",
        element: <Category />,
        loader: loadCategoryArticles,
      },
    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
