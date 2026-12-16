import { Types } from "mongoose";
import { OnModel } from "../../../lib/enum/enum";

export interface IMessage {
  text: string;
  from: Types.ObjectId;
  to?: Types.ObjectId;
  onModel : OnModel
  createdAt?: Date;
}
