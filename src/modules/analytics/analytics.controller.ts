import { Request, Response, NextFunction } from "express";
import { AnalyticsService } from "./analytics.service";

const analyticsService = new AnalyticsService();

export class AnalyticsController {
  async getDashboard(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await analyticsService.getDashboard(req.user!.id);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
}
