import { Types } from "mongoose";
import { NotificationType } from "../../../lib/enum/enum";

export interface INotification {
  recipientId: Types.ObjectId;
  senderId: Types.ObjectId;
  type: NotificationType;
  targetId?: Types.ObjectId;
  isRead: boolean;
  createdAt?: Date;
}