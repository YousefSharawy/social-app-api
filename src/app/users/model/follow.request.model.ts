import { model, Schema } from "mongoose";
import { IFollowRequest } from "../interface/follow.request.interface";

const schema = new Schema<IFollowRequest>(
  {
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    receiverId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  {
    timestamps: {
      createdAt: true,
    },
  },
);
schema.index({senderId: 1 , receiverId : 1} , {unique : true});
export const FollowRequest = model<IFollowRequest>("FollowRequest", schema);