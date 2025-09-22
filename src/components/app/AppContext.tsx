import { client } from "@/lib/client_req";
import type { ArticleType } from "@/lib/types";
import { createContext, useContext, useEffect, useState } from "react";

type AppContextType = {
  articles: ArticleType[] | null;
  setArticles: React.Dispatch<React.SetStateAction<ArticleType[] | null>>;
};

const AppContext = createContext<AppContextType | null>(null);

type AppProviderType = {
  children: React.ReactNode;
};
export const AppProvider = ({ children }: AppProviderType) => {
  const [articles, setArticles] = useState<ArticleType[] | null>(null);
  const loadData = async () => {
    const response = client.get("/articles");
    setArticles((await response).data.data);
  };
  useEffect(() => {
    loadData();
  }, []);

  const initialState: AppContextType = {
    articles,
    setArticles,
  };
  return (
    <AppContext.Provider value={initialState}>{children}</AppContext.Provider>
  );
};

export const useAppData = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppData must be used within AppContext!");
  return ctx;
};
