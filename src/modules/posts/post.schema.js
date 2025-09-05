import {z} from "zod";

export const createPostSchema = z.object({
  content: z.string().trim().min(1, "Content is required"),
});

export const updatePostSchema = z.object({
  content: z.string().trim().min(1, "Content is required"),
});