import { Router } from "express";
import { authMiddleware } from "../../common/middlewares/auth.middleware.js";
import validBodyRequest from "../../common/middlewares/validate-body.middleware.js";
import * as postController from "./post.controller.js";
import { createPostSchema, updatePostSchema } from "./post.schema.js";
const postRouter = Router();

postRouter.post("/", authMiddleware, validBodyRequest(createPostSchema), postController.createPostController);
postRouter.put("/:id", authMiddleware, validBodyRequest(updatePostSchema), postController.updatePostController);

export default postRouter;