import { container } from "tsyringe"
import { UserService } from "../service/user.service"
import { TOKENS } from "../../../lib/di/tokens";

const userService = container.resolve<UserService>(TOKENS.UserService);
export const userResolver = async function(parent:any, args : {id:string}){
    return await userService.getMyProfile(args.id);
}