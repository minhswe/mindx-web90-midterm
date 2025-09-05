import { throwError } from "../../common/configs/error.config.js";
import Post from "./post.model.js";

export const createPostService = async (req, postData) => {
  const { userId, content } = postData;

  if (!content || content.trim() === "") {
    throwError(400, "Content is required");
  }

  const newPost = new Post({
    userId,
    content,
  });

  await newPost.save();
  return newPost;
};

export const updatePostService = async (postId, userId, updateData) => {
  const { content } = updateData;

  const post = await Post.findById(postId);
  if (!post) {
    throwError(404, "Post not found");
  }

  if (post.userId.toString() !== userId) {
    throwError(403, "You are not allowed to update this post");
  }

  if (content) {
    post.content = content;
  }
  post.updatedAt = new Date();

  await post.save();
  return post;
};
