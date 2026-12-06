import { Schema, Types , model } from "mongoose";
import { NotificationType } from "../../../lib/enum/enum";
import { INotification } from "../interface/notification.interface";



const schema = new Schema<INotification>(
  {
    recipientId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: Object.values(NotificationType),
      required: true,
    },
    targetId: { type: Schema.Types.ObjectId }, 
    isRead: { type: Boolean, default: false },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);
export const Notification = model<INotification>("Notification", schema);