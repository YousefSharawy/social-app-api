import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { BlockList } from "../model/block.list.model";
import { IBlockList } from "../interface/block.list.interface";

@injectable()
export class BlockListRepo extends AbstractRepository<IBlockList> {
  constructor() {
    super(BlockList);
  }
}
