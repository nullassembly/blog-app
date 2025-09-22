import type { formSchema } from "@/lib/schema";
import PostForm from "./PostForm";
import type z from "zod";
import { useLoaderData, useNavigate } from "react-router-dom";
import type { APIResponse, ArticleType } from "@/lib/types";
import { client } from "@/lib/client_req";
import { useAppData } from "./AppContext";
// use a loader
const UpdateArticle = () => {
  const data = useLoaderData<ArticleType>();
  const nav = useNavigate();
  const ctx = useAppData();
  const updatePost = async (values: z.infer<typeof formSchema>) => {
    const response = await client.patch<APIResponse<ArticleType>>(
      `/update/${data.id}`,
      values
    );
    if (response.status == 200) {
      ctx.setArticles((prev) => {
        let updated = [...prev!];
        updated = updated.map((article) => {
          if (article.id === data.id) {
            return response.data.data;
          }
          return article;
        });
        return updated;
      });
      nav("/");
    }
  };
  return <PostForm handleSubmit={updatePost} formType="update" data={data} />;
};

export default UpdateArticle;
