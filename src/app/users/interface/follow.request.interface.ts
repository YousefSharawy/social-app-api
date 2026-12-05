import { Types } from "mongoose";

export interface IFollowRequest {
    senderId : string | Types.ObjectId,
    receiverId : string | Types.ObjectId,
    createdAt? : Date,
}