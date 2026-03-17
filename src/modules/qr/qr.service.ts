import { QRDao } from "./qr.dao";
import { BusinessDao } from "../business/business.dao";
import { generateSlug } from "../../shared/utils/slug.util";
import { cache } from "../../shared/redis/cache";
import { AppError } from "../../shared/utils/AppError";

const qrDao = new QRDao();
const businessDao = new BusinessDao();

export class QRService {
  async create(userId: string, data: { businessId: string; name: string; description?: string }) {
    // Verify business belongs to user
    const business = await businessDao.findByIdAndUserId(data.businessId, userId);
    if (!business) {
      throw new AppError("Business not found", 404);
    }

    // Generate unique slug
    let slug = generateSlug();
    let attempts = 0;
    while (await qrDao.slugExists(slug)) {
      slug = generateSlug();
      attempts++;
      if (attempts > 10) {
        slug = generateSlug(6); // Use longer slug if too many collisions
      }
    }

    return qrDao.create({
      businessId: data.businessId,
      name: data.name,
      description: data.description || "",
      slug,
    });
  }

  async getAll(userId: string) {
    const businesses = await businessDao.findAllByUserId(userId);
    const businessIds = businesses.map((b) => b.id);
    return qrDao.findAllByBusinessIds(businessIds);
  }

  async getById(id: string) {
    const qr = await qrDao.findById(id);
    if (!qr) {
      throw new AppError("QR code not found", 404);
    }
    return qr;
  }

  async getBySlug(slug: string) {
    // Check cache first
    const cacheKey = `qr:slug:${slug}`;
    const cached = await cache.get<{
      businessName: string;
      category: string;
      googleReviewUrl: string;
      specialties: string;
      aiLanguage: string;
      aiTone: string;
    }>(cacheKey);

    if (cached) return cached;

    const qr = await qrDao.findBySlug(slug);
    if (!qr || !qr.business) {
      throw new AppError("QR code not found", 404);
    }

    const result = {
      businessName: qr.business.name,
      category: qr.business.category,
      googleReviewUrl: qr.business.googleReviewUrl,
      specialties: qr.business.specialties,
      aiLanguage: qr.business.aiLanguage,
      aiTone: qr.business.aiTone,
    };

    // Cache for 1 hour
    await cache.set(cacheKey, result, 3600);

    return result;
  }
}
