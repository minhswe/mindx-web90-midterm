import { verifyToken } from "../utils/jwt.js";
import { throwError } from "../configs/error.config.js";

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return throwError(401, "No token provided");
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return throwError(401, "Invalid token");
  }
};
