import { Types } from "mongoose";

export interface IGroup {
  name: string;
  roomId: Types.ObjectId;
  users: Types.ObjectId[];
  admins: Types.ObjectId[];
  createdAt?: Date;
  updatedAt?: Date;
}
