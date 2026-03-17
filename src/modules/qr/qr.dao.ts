import { Repository } from "typeorm";
import { AppDataSource } from "../../shared/database/data-source";
import { QRCode } from "./qr.entity";
import { QRScan } from "./qr-scan.entity";

export class QRDao {
  private qrRepo: Repository<QRCode>;
  private scanRepo: Repository<QRScan>;

  constructor() {
    this.qrRepo = AppDataSource.getRepository(QRCode);
    this.scanRepo = AppDataSource.getRepository(QRScan);
  }

  // QRCode operations
  async findAllByBusinessIds(businessIds: string[]): Promise<QRCode[]> {
    if (businessIds.length === 0) return [];
    return this.qrRepo
      .createQueryBuilder("qr")
      .where("qr.businessId IN (:...ids)", { ids: businessIds })
      .leftJoinAndSelect("qr.business", "business")
      .orderBy("qr.createdAt", "DESC")
      .getMany();
  }

  async findById(id: string): Promise<QRCode | null> {
    return this.qrRepo.findOne({ where: { id }, relations: ["business"] });
  }

  async findBySlug(slug: string): Promise<QRCode | null> {
    return this.qrRepo.findOne({ where: { slug }, relations: ["business"] });
  }

  async create(data: Partial<QRCode>): Promise<QRCode> {
    const qr = this.qrRepo.create(data);
    return this.qrRepo.save(qr);
  }

  async slugExists(slug: string): Promise<boolean> {
    const count = await this.qrRepo.count({ where: { slug } });
    return count > 0;
  }

  // QRScan operations
  async createScan(data: Partial<QRScan>): Promise<QRScan> {
    const scan = this.scanRepo.create(data);
    return this.scanRepo.save(scan);
  }

  async countScans(): Promise<number> {
    return this.scanRepo.count();
  }

  async countScansByUserId(userId: string): Promise<number> {
    return this.scanRepo
      .createQueryBuilder("scan")
      .innerJoin("scan.qrCode", "qr")
      .innerJoin("qr.business", "business")
      .where("business.userId = :userId", { userId })
      .getCount();
  }

  async countQRCodesByUserId(userId: string): Promise<number> {
    return this.qrRepo
      .createQueryBuilder("qr")
      .innerJoin("qr.business", "business")
      .where("business.userId = :userId", { userId })
      .getCount();
  }

  async getReviewsGeneratedCount(userId: string): Promise<number> {
    return this.scanRepo
      .createQueryBuilder("scan")
      .innerJoin("scan.qrCode", "qr")
      .innerJoin("qr.business", "business")
      .where("business.userId = :userId", { userId })
      .andWhere("scan.reviewGenerated = true")
      .getCount();
  }

  async getRatingDistribution(userId: string): Promise<{ rating: number; count: number }[]> {
    const result = await this.scanRepo
      .createQueryBuilder("scan")
      .select("scan.rating", "rating")
      .addSelect("COUNT(*)", "count")
      .innerJoin("scan.qrCode", "qr")
      .innerJoin("qr.business", "business")
      .where("business.userId = :userId", { userId })
      .groupBy("scan.rating")
      .orderBy("scan.rating", "ASC")
      .getRawMany();

    return result.map((r: { rating: number; count: string }) => ({
      rating: Number(r.rating),
      count: Number(r.count),
    }));
  }
}
