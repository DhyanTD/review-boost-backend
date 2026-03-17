import { Repository } from "typeorm";
import { AppDataSource } from "../../shared/database/data-source";
import { Business } from "./business.entity";

export class BusinessDao {
  private repo: Repository<Business>;

  constructor() {
    this.repo = AppDataSource.getRepository(Business);
  }

  async findAllByUserId(userId: string): Promise<Business[]> {
    return this.repo.find({ where: { userId }, order: { createdAt: "DESC" } });
  }

  async findById(id: string): Promise<Business | null> {
    return this.repo.findOne({ where: { id } });
  }

  async findByIdAndUserId(id: string, userId: string): Promise<Business | null> {
    return this.repo.findOne({ where: { id, userId } });
  }

  async create(data: Partial<Business>): Promise<Business> {
    const business = this.repo.create(data);
    return this.repo.save(business);
  }

  async update(id: string, data: Partial<Business>): Promise<Business | null> {
    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }

  async countByUserId(userId: string): Promise<number> {
    return this.repo.count({ where: { userId } });
  }
}
