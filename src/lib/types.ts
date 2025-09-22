export type APIResponse<T> = {
  status: boolean;
  data: T;
};

export type ArticleType = {
  id: number;
  title: string;
  content: string;
  tags: string;
  slug: string;
  created: string;
};
