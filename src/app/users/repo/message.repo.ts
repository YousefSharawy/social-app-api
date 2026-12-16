import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IMessage } from "../interface/message.interface";
import { MessageModel } from "../model/message.model";
@injectable()
export class MessageRepo extends AbstractRepository<IMessage> {
  constructor() {
    super(MessageModel);
  }
}
