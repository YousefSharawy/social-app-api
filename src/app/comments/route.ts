import { Router } from "express";
import { guard } from "../../lib/auth/guard";
import container from "../../lib/di/container";
import { CommentController } from "./controller/comment.controller";
import { TOKENS } from "../../lib/di/tokens";
import { validate } from "../../pkg/validation/validation";
import { createCommentSchema, updateCommentSchema } from "./validation/comment.validation";

const commentRouter = Router();
commentRouter.use(guard);
const commentController = container.resolve<CommentController>(TOKENS.CommentController);
commentRouter.post("/:postId", validate(createCommentSchema), commentController.createComment);
commentRouter.get("/post/:postId", commentController.getPostComments);
commentRouter.get("/:id", commentController.getComment);
commentRouter.patch("/:id", validate(updateCommentSchema), commentController.updateComment);
commentRouter.delete("/:id", commentController.deleteComment);

export default commentRouter;
