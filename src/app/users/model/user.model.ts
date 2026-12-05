import { Schema, model } from "mongoose";
import { Gender, Provider } from "../../../lib/enum/enum";
import { IUser } from "../interface/user.interface";



const schema = new Schema<IUser>({
  userName: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 30,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    minlength: 11,
    toLowerCase: true,
  },
  password: {
    type: String,
    required: function (this) {
      return this.provider === Provider.LOCAL;
    },
    trim: true,
  },
  provider: {
    type: Number,
    enum: Provider,
    default: Provider.LOCAL,
  },
  gender: {
    type: Number,
    enum: Gender,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  is2FactorAuthEnabled: {
    type: Boolean,
    default: false,
  },
  profilePicturePath: String,
  bio: {
    type: String,
    default: "",
    maxlength: 100,
    trim: true,
  },
  followers: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  following: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  isPrivate: {
    type: Boolean,
    default: false,
  },
  fcmToken :[String],
});
export const User = model<IUser>("User", schema);
