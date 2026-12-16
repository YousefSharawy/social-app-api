import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IGroup } from "../interface/group.interface";
import { GroupModel } from "../model/group.model";
@injectable()
export class GroupRepo extends AbstractRepository<IGroup> {
  constructor() {
    super(GroupModel);
  }
}
