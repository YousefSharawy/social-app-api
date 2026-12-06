import { Router } from "express";
import { guard } from "../../lib/auth/guard";
import container from "../../lib/di/container";
import { PostController } from "./controller/post.controller";
import { TOKENS } from "../../lib/di/tokens";
import { validate } from "../../pkg/validation/validation";
import {
  createPostSchema,
  updatePostSchema,
} from "./validation/post.validation";
import { withCache } from "../../lib/cache/with.cache";

const postRouter = Router();
postRouter.use(guard);
const postController = container.resolve<PostController>(TOKENS.PostController);
postRouter.post("/post", validate(createPostSchema), postController.createPost);
postRouter.get("/", withCache(), postController.getMyPosts);
postRouter.get("/:id", postController.getPost);
postRouter.patch("/:id", validate(updatePostSchema), postController.updatePost);
postRouter.delete("/:id", postController.deletePost);

export default postRouter;
