import {createResponse} from '../../common/configs/response.config.js';
import asyncHandler from "../../common/utils/async-handler.js"
import { registeruserService, logInUserService } from "./user.service.js";

export const registerUser = asyncHandler(async (req, res) => {
  const newUser = await registeruserService(req.body);
  if (!newUser) {
    createResponse(res, 400, "User registration failed");
  }
  createResponse(res, 201, "User registered successfully", newUser);
});

export const logInUser = asyncHandler(async (req, res) => {
  const { user, token } = await logInUserService(req.body);
  if (!user || !token) {
    createResponse(res, 400, "Login failed");
  }
  createResponse(res, 200, "User logged in successfully", { user, token });
});

