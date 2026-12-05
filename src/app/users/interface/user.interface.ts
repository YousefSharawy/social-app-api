import { Types } from "mongoose";

export interface IUser {
  userName: string;
  email: string;
  password: string;
  provider: number;
  gender?: number;
  isDeleted?: boolean;
  isVerified?: boolean;
  is2FactorAuthEnabled?: boolean;
  profilePicturePath: string;
  bio?: string;
  followers: Types.ObjectId[];
  following: Types.ObjectId[];
  isPrivate?: boolean;
  fcmToken? : string[],
}