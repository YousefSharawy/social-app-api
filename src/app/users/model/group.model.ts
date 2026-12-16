import { model, Schema } from "mongoose";
import { IGroup } from "../interface/group.interface";

const schema = new Schema<IGroup>(
  {
    name: { type: String, required: true },
    roomId: { type: Schema.Types.ObjectId, required: true },
    users: [{ type: Schema.Types.ObjectId, ref: "User" }],
    admins: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  {
    timestamps: true,
  },
);
export const GroupModel = model<IGroup>("GroupModel", schema);
