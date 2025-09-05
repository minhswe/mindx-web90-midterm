import express from "express";
import connectDB from "./src/common/configs/database.config.js";
import { HOST, PORT } from "./src/common/configs/environment.config.js";
import router from "./src/routes/index.js";
import { errorHandler } from "./src/common/middlewares/error.middleware.js";
import notFoundHandler from "./src/common/middlewares/not-found.middleware.js";
const app = express();

app.use(express.json());

connectDB();

app.use("/", router);

app.use(notFoundHandler);
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});

process.on("unhandledRejection", (error, promise) => {
	console.error(`Error: ${error.message}`);
	server.close(() => process.exit(1));
});