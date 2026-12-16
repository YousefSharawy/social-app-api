import { model, Schema } from "mongoose";
import { IMessage } from "../interface/message.interface";
import { OnModel } from "../../../lib/enum/enum";

const schema = new Schema<IMessage>(
  {
    text: { type: String, required: true },
    from: { type: Schema.Types.ObjectId, required: true },
    to: { type: Schema.Types.ObjectId, refPath: "onModel", required: true },
    onModel: { type: String, required: true, enum: OnModel },
  },
  {
    timestamps: true,
  },
);
export const MessageModel = model<IMessage>("MessageModel", schema);
