import "reflect-metadata";
import express from "express";
import { router } from "./route";
import { correlationId } from "./pkg/correlation/correlationid";
import cookieParser from "cookie-parser";
import { globalErrorHandler } from "./pkg/error/error.handler";
import { AppError } from "./pkg/error/error";
export function createApp() {
  const app = express();
  app.use(express.json());
  app.use(correlationId);
  app.use(cookieParser());
  app.use("/api", router);
  app.use((req, res, next) => {
    next(new AppError("Route not found", 404));
  });
  app.use(globalErrorHandler);
  return app;
}
