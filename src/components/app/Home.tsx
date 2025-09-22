import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarImage } from "../ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "../ui/breadcrumb";
import { Link, useLoaderData } from "react-router-dom";
import { ArrowUpRight, Frown } from "lucide-react";
import type { APIResponse, ArticleType } from "@/lib/types";
import { useAppData } from "./AppContext";

function Home() {
  const ctx = useAppData();
  const loaderData = useLoaderData<APIResponse<ArticleType[]>>();
  const data = loaderData?.data ? loaderData?.data : ctx.articles;
  return (
    <div className="mt-16">
      <div className="flex flex-col gap-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage className="text-blue-500">Home</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="max-w-4xl flex flex-col gap-4 mb-12">
          <h1 className="text-5xl font-semibold text-gray-800">
            Some Kind of a blog
          </h1>
          <p className="text-gray-600">
            This is work-in-progress blog app for my portfolio. not all features
            presented worked as intended.
          </p>
        </div>
      </div>
      {data?.length === 0 ? (
        <div className="text-gray-600 flex flex-col items-center gap-3 mt-6">
          <Frown size={112} />
          <div className="text-center flex flex-col gap-2">
            <h2 className="text-2xl font-semibold">No Posts available!</h2>
            <p className="text-sm text-gray-800">
              Create a post by clicking on "Post an Article" button on the
              top-right of the screen
            </p>
          </div>
        </div>
      ) : (
        <>
          <MainArticle data={ctx.articles?.[0]} />
          <div className="mt-24 mb-8">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-semibold">Feature Blog Posts:</h2>
              <Button variant={"default"}>More articles</Button>
            </div>
            <div>
              {data && data.length <= 1 ? (
                <div className="flex flex-col gap-4 items-center mt-8 text-gray-600">
                  <Frown size={96} />
                  <h2 className="text-lg">No Posts available!</h2>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-12">
                  {data?.slice(1, 4).map((atcl) => (
                    <ArticleCard data={atcl} key={atcl.slug} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
type MainArticleProps = {
  data: ArticleType | undefined;
};
const MainArticle = ({ data }: MainArticleProps) => {
  return (
    <div className="h-[500px] relative">
      <div className="bg-gradient-to-b from-transparent from-40% to-black/80 to-90% px-8 pb-4 absolute top-0 left-0 w-full h-full text-white flex flex-col gap-2 justify-end">
        <Link to={"/" + data?.slug}>
          <h2 className="text-2xl mb-6 font-semibold max-w-10/12 hover:underline">
            {data?.title}
          </h2>
        </Link>
        <div className="flex justify-between items-center">
          <div className="flex gap-16">
            <div className="flex flex-col justify-between gap-2">
              <p className="text-sm font-semibold">Written by</p>
              <div className="flex gap-4">
                <Avatar>
                  <AvatarImage src="/placeholder.jpeg" />
                </Avatar>
                <p>John Doe</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold">Published on</p>
              <p>21 September 2015</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 self-start">
            <p className="font-semibold text-sm">Tags:</p>
            <div className="flex gap-4">
              <Badge className="text-white" variant={"outline"}>
                <Link to={"/interviews"}>{data?.tags}</Link>
              </Badge>
            </div>
          </div>
        </div>
      </div>
      <img
        className="w-full h-full object-fit"
        src="/placeholder.jpeg"
        alt=""
      />
    </div>
  );
};

type ArticleCardProps = {
  data: ArticleType;
};
const ArticleCard = ({ data }: ArticleCardProps) => {
  return (
    <div className="flex flex-col gap-4">
      <Link to={data.slug}>
        <img
          className="w-full h-[200px] object-fit"
          src="/placeholder.jpeg"
          alt="article card photo"
        />
      </Link>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold">
            <Link to={data.slug}>{data.title}</Link>
          </h3>
          <ArrowUpRight className="cursor-pointer" />
        </div>

        <p className="text-sm line-clamp-4 text-gray-700">{data.content}</p>
      </div>
      <div className="flex gap-2 items-center">
        <Avatar>
          <AvatarImage src="/placeholder.jpeg" />
        </Avatar>
        <div className="flex gap-[2px] text-sm font-semibold">
          <p>John Doe</p>•<p>{data.created}</p>
        </div>
      </div>
    </div>
  );
};
