import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Badge } from "../ui/badge";
import { client } from "@/lib/client_req";
import { formSchema } from "@/lib/schema";
import type { ArticleType } from "@/lib/types";

const tags = [
  {
    value: "economics",
    label: "Economics",
    color: "bg-blue-100 text-blue-800",
  },
  {
    value: "art",
    label: "Art",
    color: "bg-green-100 text-green-800",
  },
  {
    value: "entertainment",
    label: "Entertainment",
    color: "bg-purple-100 text-purple-800",
  },
  {
    value: "lifestyle",
    label: "Lifestyle",
    color: "bg-yellow-100 text-yellow-800",
  },
];
type PostFormProps = {
  handleSubmit: (values: z.infer<typeof formSchema>) => void;
  formType?: "add" | "update";
  data?: ArticleType;
};
const PostForm = ({ handleSubmit, formType = "add", data }: PostFormProps) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: data?.title || "",
      content: data?.content || "",
      tags: data?.tags || "",
    },
  });
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    handleSubmit(values);
  };
  return (
    <div className="max-w-2xl mx-auto mt-8">
      <h2 className="text-3xl font-semibold mb-6">
        {formType === "add" ? "Post an article" : "Update an article"}
      </h2>
      <Form {...form}>
        <form
          className="flex flex-col gap-4"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <Textarea {...field} rows={6} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <div className="flex flex-col gap-3">
                    <label htmlFor="tags">Tags</label>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="select a tag"></SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {tags.map((tag, index) => (
                          <SelectItem key={index} value={tag.value}>
                            <Badge className={tag.color} variant={"secondary"}>
                              {tag.label}
                            </Badge>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Input disabled type="file" />
          <div className="flex justify-end gap-8">
            <Button variant={"secondary"}>Reset</Button>
            <Button type="submit" variant={"default"}>
              {formType === "add" ? "Post Article" : "Update Article"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default PostForm;
