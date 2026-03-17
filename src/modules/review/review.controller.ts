import { Request, Response, NextFunction } from "express";
import { ReviewService } from "./review.service";

const reviewService = new ReviewService();

export class ReviewController {
  async generate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { qrSlug, rating } = req.body;
      const ipAddress = req.ip || req.socket.remoteAddress || "unknown";
      const result = await reviewService.generate(qrSlug, rating, ipAddress);
      res.json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }
}
