import { createResponse } from "../../common/configs/response.config.js";
import asyncHandler from "../../common/utils/async-handler.js";
import { createPostService, updatePostService } from "./post.service.js";

export const createPostController = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const postData = { ...req.body, userId };
  const newPost = await createPostService(req, postData);
  if (!newPost) {
    return createResponse(res, 400, "Failed to create post");
  }
  createResponse(res, 201, "Post created successfully", newPost);
});

export const updatePostController = asyncHandler(async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  const updateData = req.body;
  const updatedPost = await updatePostService(postId, userId, updateData);
  if (!updatedPost) {
    return createResponse(res, 400, "Failed to update post");
  }
  createResponse(res, 200, "Post updated successfully", updatedPost);
});
