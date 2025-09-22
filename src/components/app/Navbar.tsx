import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import { useAppData } from "./AppContext";
import type { ArticleType } from "@/lib/types";
import { Frown } from "lucide-react";
const categories = [
  "Art",
  "Entertainment",
  "Sports",
  "Fashion",
  "Politics",
  "Technology",
];
const Navbar = () => {
  const ctx = useAppData();
  return (
    <div className="flex justify-between py-4 mx-24">
      <Link
        className="font-[Montserrat] font-semibold text-lg tracking-wider"
        to={"/"}
      >
        BlogIt
      </Link>
      <div>
        <NavigationMenu viewport={false}>
          <NavigationMenuList>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link to={"/"}>Home</Link>
            </NavigationMenuLink>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="cursor-pointer">
                <NavigationMenuLink asChild>
                  <Link to={"/latest"}>Latest</Link>
                </NavigationMenuLink>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                {ctx.articles?.length == 0 ? (
                  <div className="flex flex-col items-center justify-center gap-2 text-gray-600 md:w-[300px] lg:w-[400px] h-[200px]">
                    <Frown size={64} />
                    <h2>No Posts available</h2>
                  </div>
                ) : (
                  <ul className="grid gap-2 md:w-[400px] lg:w-[600px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3 rounded-lg">
                      <NavigationMenuLink asChild>
                        <ListItemLeft article={ctx?.articles?.[0]} />
                      </NavigationMenuLink>
                    </li>
                    <div className="grid grid-rows-3">
                      {ctx?.articles?.slice(1, 4).map((art) => (
                        <ListItem href="#" title={art.title} key={art.slug}>
                          {art.content}
                        </ListItem>
                      ))}
                    </div>
                  </ul>
                )}
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="cursor-pointer">
                Categories
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] gap-4">
                  {categories.map((cat, index) => (
                    <li className={`${cat}__${index}`}>
                      <NavigationMenuLink asChild key={cat}>
                        <Link to={`/categories/${cat.toLowerCase()}`}>{`${cat
                          .charAt(0)
                          .toUpperCase()}${cat.slice(1)}`}</Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link to="/about">About</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <Link to={"post"}>
        <Button className="cursor-pointer" variant={"default"}>
          Post an Article!
        </Button>
      </Link>
    </div>
  );
};

export default Navbar;

type ListItemLeftProps = {
  article: ArticleType | undefined;
};
const ListItemLeft = ({ article }: ListItemLeftProps) => {
  return (
    <div className="max-h-[300px] h-full w-full flex flex-col object-fit">
      <img
        className="w-full h-full max-h-[300px] min-h-[150px] rounded-md"
        src="/placeholder.jpeg"
        alt="latest article photo"
      />
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold text-gray-900">
          <a className="hover:underline cursor-pointer" href="#">
            {article?.title}
          </a>
        </h3>
        <p className="text-gray-600 text-sm/4 line-clamp-3">
          {article?.content}
        </p>
      </div>
    </div>
  );
};
const ListItem = ({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) => {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <a className="grid grid-cols-[.5fr_1fr] gap-2" href={href}>
          <img
            className="w-full h-full rounded-md object-fit"
            src="/placeholder.jpeg"
            alt=""
          />
          <div className="flex flex-col gap-1">
            <div className="text-md text-gray-900 font-semibold leading-none font-medium">
              {title}
            </div>
            <p className="text-muted-foreground line-clamp-3 text-sm leading-snug">
              {children}
            </p>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
};
