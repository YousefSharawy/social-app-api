import { Types } from "mongoose";

export interface IBlockList {
    userId : string | Types.ObjectId,
    blockedId : string | Types.ObjectId,
}