import { NextFunction, Request, Response } from "express";
import { logger } from "../logger/logger.js";
import { AppError } from "./error.js";
export function globalErrorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  logger.error(err.message, {
    stack: err.stack,
    correlationId: req.correlationId,
  });
  if (err.name === "TokenExpiredError" || err.name === "JsonWebTokenError") {
    err = new AppError("Invalid or expired token", 401);
  }
  if (err.code === 11000) {
    err = new AppError("Already exists", 409);
  }
  if (err.name === "CastError") {
    err = new AppError("Invalid id", 400);
  }
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      message: err.message,
      success: false,
    });
  }
  return res
    .status(500)
    .json({ message: "Something went wrong", success: false });
}
