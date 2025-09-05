import { Router } from "express";
import userRouter from "../modules/users/user.route.js";
import postRouter from "../modules/posts/post.route.js";
const router = Router();

router.use("/users", userRouter);
router.use("/posts", postRouter);

export default router;