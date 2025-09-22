import z from "zod";

export const formSchema = z.object({
  title: z.string().min(1, "Please enter a title"),
  content: z.string(),
  tags: z.string(),
});
