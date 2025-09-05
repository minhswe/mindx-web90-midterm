import { Router } from "express";
import * as userController from "./user.controller.js";
import validBodyRequest from "../../common/middlewares/validate-body.middleware.js";
import { createUserSchema, logInSchema } from "./user.schema.js";
const userRouter = Router();

userRouter.post("/register", validBodyRequest(createUserSchema), userController.registerUser);
userRouter.post("/login", validBodyRequest(logInSchema), userController.logInUser);
export default userRouter;