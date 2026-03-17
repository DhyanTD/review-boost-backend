import { QRDao } from "../qr/qr.dao";
import { BusinessDao } from "../business/business.dao";

const qrDao = new QRDao();
const businessDao = new BusinessDao();

export class AnalyticsService {
  async getDashboard(userId: string) {
    const [totalBusinesses, totalQRCodes, totalQRScans, reviewsGenerated, ratingDistribution] =
      await Promise.all([
        businessDao.countByUserId(userId),
        qrDao.countQRCodesByUserId(userId),
        qrDao.countScansByUserId(userId),
        qrDao.getReviewsGeneratedCount(userId),
        qrDao.getRatingDistribution(userId),
      ]);

    // Build full rating distribution (1-5 stars)
    const fullDistribution = [1, 2, 3, 4, 5].map((star) => {
      const found = ratingDistribution.find((r) => r.rating === star);
      return { rating: star, count: found ? found.count : 0 };
    });

    return {
      totalBusinesses,
      totalQRCodes,
      totalQRScans,
      reviewsGenerated,
      ratingDistribution: fullDistribution,
    };
  }
}
