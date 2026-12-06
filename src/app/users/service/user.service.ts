import { readFileSync } from "fs";
import { ICloudProvider } from "../../../pkg/cloud/cloud.interface";
import { AppError } from "../../../pkg/error/error";
import {
  noPendingFollowRequest,
  userDoesNotExist,
  youRequestedToFollowThisUser,
} from "../error";
import mongoose, { Types } from "mongoose";
import { UpdateProfileDto } from "../dto/dto";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/tokens";
import { UserRepo } from "../repo/user.repo";
import { FollowRequestRepo } from "../repo/follow.request.repo";
import { BlockListRepo } from "../repo/block.list.repo";
@injectable()
export class UserService {
  constructor(
    @inject(TOKENS.UserRepo) private readonly userRepo: UserRepo,
    @inject(TOKENS.FollowRequestRepo)
    private readonly followRequestRepo: FollowRequestRepo,
    @inject(TOKENS.BlockListRepo) private readonly blockListRepo: BlockListRepo,
    @inject(TOKENS.CloudProvider)
    private readonly cloudProvider: ICloudProvider,
  ) {}

  uploadProfilePicture = async (file: Express.Multer.File, userID: string) => {
    file.buffer = readFileSync(file.path);
    const key = await this.cloudProvider.uploadFile(file, `users/${userID}`);
    await this.userRepo.update(
      {
        _id: userID,
      },
      {
        profilePicturePath: key,
      },
    );
  };
  deleteProfilePicture = async (userID: string) => {
    const user = await this.userRepo.getOne({ _id: userID });
    if (!user?.profilePicturePath) {
      throw new AppError("User has no Profile Picture", 404);
    }
    await this.cloudProvider.deleteFile(user?.profilePicturePath);
    await this.userRepo.update(
      { _id: userID },
      { $unset: { profilePicturePath: 1 } },
    );
  };
  generatePresignedUrl = async (
    file: Partial<Express.Multer.File>,
    userId: string,
  ) => {
    return await this.cloudProvider.generatePresignedUrl(
      file,
      `users/${userId}`,
    );
  };
  getMyProfile = async (id: string) => {
    const user = await this.userRepo.getOne(
      { _id: id, isDeleted: false },
      "email userName bio gender profilePicturePath isPrivate",
    );
    if (!user) throw userDoesNotExist;
    return user;
  };
  updateProfile = async (id: string, updateProfileDto: UpdateProfileDto) => {
    const updateUser = await this.userRepo.update(
      { _id: id, isDeleted: false },
      updateProfileDto,
      {
        new: true,
        runValidators: true,
        projection: "-password -__v",
      },
    );
    if (!updateUser) throw userDoesNotExist;
    return updateUser;
  };
  followUser = async (myId: string, targetId: string) => {
    if (!Types.ObjectId.isValid(targetId)) throw userDoesNotExist;
    if (myId === targetId) throw new AppError("You can't follow yourself", 400);
    const target = await this.userRepo.getOne(
      { _id: targetId, isDeleted: false },
      "_id isPrivate",
    );
    if (!target) throw userDoesNotExist;
    const blocked = await this.blockListRepo.getOne({
      $or: [
        { userId: myId, blockedId: target._id },
        { userId: target._id, blockedId: myId },
      ],
    });
    if (blocked) throw userDoesNotExist;
    const following = await this.userRepo.getOne({
      _id: myId,
      following: targetId,
    });
    if (following) throw new AppError("You already follow this user", 409);
    if (target.isPrivate) {
      const result = await this.followRequestRepo.sendRequest(myId, targetId);
      if (result.upsertedCount === 0) throw youRequestedToFollowThisUser;
      return { status: "requested" };
    }
    const session = await mongoose.startSession();
    try {
      await session.withTransaction(async () => {
        const me = await this.userRepo.update(
          { _id: myId, following: { $ne: targetId } },
          {
            $addToSet: { following: targetId },
          },
          {
            session,
          },
        );
        if (!me) throw new AppError("You already follow this user", 409);
        await this.userRepo.update(
          {
            _id: targetId,
          },
          {
            $addToSet: { followers: myId },
          },
          {
            session,
          },
        );
      });
    } finally {
      await session.endSession();
    }
    return { status: "following" };
  };
  unfollowUser = async (myId: string, targetId: string) => {
    if (!Types.ObjectId.isValid(targetId)) throw userDoesNotExist;
    if (myId === targetId)
      throw new AppError("You can't unfollow yourself", 400);
    const target = await this.userRepo.getOne(
      { _id: targetId, isDeleted: false },
      "_id",
    );
    if (!target) throw userDoesNotExist;

    const session = await mongoose.startSession();
    try {
      await session.withTransaction(async () => {
        const me = await this.userRepo.update(
          { _id: myId, following: targetId },
          { $pull: { following: targetId } },
          { session },
        );
        if (!me) throw new AppError("You don't follow this user", 400);
        await this.userRepo.update(
          { _id: targetId },
          { $pull: { followers: myId } },
          { session },
        );
      });
    } finally {
      await session.endSession();
    }
  };
  searchUsers = async (q: string) => {
    if (!q?.trim()) return [];
    const users = this.userRepo.getAll(
      {
        userName: { $regex: q, $options: "i" },
        isDeleted: false,
      },
      {},
      "userName bio profilePicturePath",
    );
    return users;
  };
  getUserSuggestions = async (userId: string) => {
    const user = await this.userRepo.getOne({ _id: userId, isDeleted: false });
    if (!user) throw userDoesNotExist;

    const users = await this.userRepo.getAll(
      {
        _id: { $nin: [...user.following, user._id] },
        isDeleted: false,
      },
      {},
      "userName profilePicturePath gender bio",
    );
    return users;
  };
  changeAccountPrivacy = async (userId: string) => {
    const userPrivacy = await this.userRepo.getOne(
      { _id: userId, isDeleted: false },
      "isPrivate",
    );
    if (!userPrivacy) throw userDoesNotExist;
    const updatedUser = await this.userRepo.update(
      { _id: userId, isDeleted: false },
      { isPrivate: !userPrivacy.isPrivate },
      {
        returnDocument: "after",
        projection: "isPrivate",
      },
    );
    return updatedUser;
  };
  cancelFollowRequest = async (myId: string, targetId: string) => {
    const deletedRequests = await this.followRequestRepo.cancelRequest(
      myId,
      targetId,
    );
    if (deletedRequests.deletedCount === 0) throw noPendingFollowRequest;
  };
}
