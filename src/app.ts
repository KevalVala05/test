import express from "express";
import "reflect-metadata";
import authRoute from "./routes/auth.route";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());
app.use("/api/auth", authRoute);
app.use(errorHandler);

export default app;
