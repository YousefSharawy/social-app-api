import { User } from "../model/user.model";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { injectable } from "tsyringe";
import { IUser } from "../interface/user.interface";

@injectable()
export class UserRepo extends AbstractRepository <IUser> {
  constructor(){
    super(User);
  }
   async findByEmail(email:string){
    return await User.findOne({email:email});
   }
}