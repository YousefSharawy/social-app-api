import { model, Schema } from "mongoose";
import { IBlockList } from "../interface/block.list.interface";

const schema = new Schema<IBlockList>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    blockedId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
);
schema.index({userId: 1 , blockedId : 1} , {unique : true});
export const BlockList = model<IBlockList>("BlockList", schema);