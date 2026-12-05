import { NextFunction, Request, Response } from "express";
import { z, ZodType } from "zod";
import { AppError } from "../error/error";
// import { AppError } from '../error/error.js'
export function validate(schema: ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const error: string[] = [];
      const result = schema.safeParse(req.body);
      if (!result.success) {
        error.push(
          ...result.error.issues.map(
            (issue) =>
              `${issue.path.length ? "." + issue.path.join(".") : ""}: ${issue.message}`,
          ),
        );
        throw new AppError(error.join(" ._"), 400);
      }

      req.body = result.data;
      next();
    } catch (error) {
      next(error);
    }
  };
}
