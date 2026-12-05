import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { FollowRequest } from "../model/follow.request.model";
import { IFollowRequest } from "../interface/follow.request.interface";

@injectable()
export class FollowRequestRepo extends AbstractRepository<IFollowRequest> {
  constructor() {
    super(FollowRequest);
  }
   async sendRequest  (senderId: string, receiverId: string) {
    return await FollowRequest.updateOne(
      {
        senderId,
        receiverId,
      },
      {
        $setOnInsert: { senderId, receiverId },
      },
      {
        upsert: true,
      },
    );
  };
   async cancelRequest  (senderId: string, receiverId: string) {
    return await FollowRequest.deleteOne(
      {
        senderId,
        receiverId,
      },
    );
  };
}
