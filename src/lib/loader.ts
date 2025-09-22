import { client } from "./client_req";
import type { APIResponse, ArticleType } from "./types";

// export const loadArticles = async () => {
//   const response = await client.get<APIResponse<ArticleType[]>>("/articles");
//   if (response.status == 200) {
//     return response.data;
//   }
// };

export const loadArticle = async ({ params }: { params: any }) => {
  const response = await client.get(`/article/${params.slug}`);
  console.log(response);
  return response.data;
};

export const loadCategoryArticles = async ({ params }: { params: any }) => {
  const response = await client.get(`/category/${params.category}`);
  console.log(response);
  return response.data;
};
