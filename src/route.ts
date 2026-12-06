import { Router } from "express";
import { authRouter } from "./app/auth/route";
import { userRouter } from "./app/users/route";
import postRouter from "./app/posts/route";
import commentRouter from "./app/comments/route";
import { createHandler } from "graphql-http/lib/use/express";
import { GQLHandler } from "./graphql/graphql";
import { guard } from "./lib/auth/guard";


export const router = Router();

router.use('/auth',authRouter);
router.use('/user',userRouter);
router.use('/comments', commentRouter);
router.use('/posts',postRouter);
router.all('/graphql',guard,GQLHandler);