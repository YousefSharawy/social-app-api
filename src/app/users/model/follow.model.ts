import { model, Schema } from "mongoose";
import { IFollow } from "../interface/follow.interface";

const schema = new Schema<IFollow>(
  {
    followerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    followingId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);
schema.index({ followerId: 1, followingId: 1 }, { unique: true });
schema.index({ followingId: 1, createdAt: -1 });

export const Follow = model<IFollow>("Follow", schema);
