import { client } from "@/lib/client_req";
import type { ArticleType } from "@/lib/types";
import { SquarePen, Trash } from "lucide-react";
import { useLayoutEffect } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import { useAppData } from "./AppContext";

const Article = () => {
  const data = useLoaderData<ArticleType>();
  const nav = useNavigate();
  const ctx = useAppData();
  useLayoutEffect(() => {
    document.querySelector("html")?.scrollTo(0, 0);
  }, []);
  const handleDelete = async () => {
    const response = await client.delete(`/delete/${data.id}`);
    if (response.status == 200) {
      ctx?.setArticles((prev) => {
        let updated = [...prev!];
        updated = updated.filter((article) => article.id !== data.id);
        return updated;
      });
      nav("/");
    }
  };
  return (
    <div className="flex flex-col gap-12 my-24">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center w-full">
          <h1 className="text-5xl font-semibold text-gray-800">{data.title}</h1>
          <div className="flex gap-4">
            <Trash className="hover:text-red-500" onClick={handleDelete} />
            <Link to={`/update/${data.slug}`}>
              <SquarePen className="hover:text-green-400" />
            </Link>
          </div>
        </div>
        <p className="max-w-4xl text-gray-600 line-clamp-2">{data.content}</p>
      </div>
      <div>
        <figure>
          <img
            className="w-full h-[400px] object-fit"
            src="/placeholder.jpeg"
            alt=""
          />
        </figure>
        <figcaption className="italic">
          Some cuck duck got his cock stuck
        </figcaption>
      </div>
      <div className="flex flex-col gap-12 w-3xl mx-auto text-gray-700 text-lg/8">
        {data.content}
      </div>
    </div>
  );
};

export default Article;
