import { container } from "tsyringe";
import { PostService } from "../service/post.service";
import { TOKENS } from "../../../lib/di/tokens";
import { CreatePostDTO } from "../dto";

const postService = container.resolve<PostService>(TOKENS.PostService);
export const addPostResolver = async function (
  parent: any,
  args: CreatePostDTO,
  context: any,
) {
  const post = await postService.createPost(context.user.id,args); 
  return {
    message: "Post created successfully",
    success: true,
    data: post,
  };
};