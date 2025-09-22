import { client } from "@/lib/client_req";
import PostForm from "./PostForm";
import type { formSchema } from "@/lib/schema";
import type z from "zod";
import { useNavigate } from "react-router-dom";
import { useAppData } from "./AppContext";
import type { APIResponse, ArticleType } from "@/lib/types";

const AddArticle = () => {
  const nav = useNavigate();
  const ctx = useAppData();
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const response = await client.post<APIResponse<ArticleType>>(
        "/add",
        values
      );
      console.log(response);
      ctx.setArticles((prev) => [response.data.data, ...prev!]);
      nav("/");
    } catch (error) {
      console.error(error);
    }
  };
  return <PostForm handleSubmit={onSubmit} />;
};

export default AddArticle;
