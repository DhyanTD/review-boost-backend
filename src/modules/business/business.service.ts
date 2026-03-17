import { BusinessDao } from "./business.dao";
import { AppError } from "../../shared/utils/AppError";

const businessDao = new BusinessDao();

export class BusinessService {
  async getAll(userId: string) {
    return businessDao.findAllByUserId(userId);
  }

  async getById(id: string, userId: string) {
    const business = await businessDao.findByIdAndUserId(id, userId);
    if (!business) {
      throw new AppError("Business not found", 404);
    }
    return business;
  }

  async create(userId: string, data: {
    name: string;
    city: string;
    category: string;
    googleReviewUrl: string;
    specialties?: string;
    aiLanguage?: string;
    aiTone?: string;
  }) {
    return businessDao.create({ ...data, userId });
  }

  async update(id: string, userId: string, data: Partial<{
    name: string;
    city: string;
    category: string;
    googleReviewUrl: string;
    specialties: string;
    aiLanguage: string;
    aiTone: string;
  }>) {
    const business = await businessDao.findByIdAndUserId(id, userId);
    if (!business) {
      throw new AppError("Business not found", 404);
    }
    return businessDao.update(id, data);
  }

  async delete(id: string, userId: string) {
    const business = await businessDao.findByIdAndUserId(id, userId);
    if (!business) {
      throw new AppError("Business not found", 404);
    }
    await businessDao.delete(id);
  }
}
