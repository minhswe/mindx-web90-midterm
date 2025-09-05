import { throwError } from "../../common/configs/error.config.js";
import { generateToken } from "../../common/utils/jwt.js";
import {
  hashPassword,
  comparePassword,
} from "../../common/utils/password-handler.js";
import User from "./user.model.js";

export const registeruserService = async (userData) => {
  const { username, email, password } = userData;

  const existingUser = await User.findOne({ username });
  if (existingUser) {
    throwError(400, "Username already exists");
  }

  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    throwError(400, "Email already exists");
  }

  const hashedPassword = hashPassword(password);
  const newUser = new User({ ...userData, password: hashedPassword });
  await newUser.save();
  const { password: _, ...userWithoutPassword } = newUser.toObject();
  return userWithoutPassword;
};

export const logInUserService = async (loginData) => {
  const { username, password } = loginData;

  const user = await User.findOne({ username });
  if (!user) {
    throwError(400, "Invalid username or password");
  }

  const isPasswordValid = comparePassword(password, user.password);
  if (!isPasswordValid) {
    throwError(400, "Invalid username or password");
  }

  const token = generateToken({ id: user._id });
  return { user: { ...user.toObject(), password: undefined }, token };
};
