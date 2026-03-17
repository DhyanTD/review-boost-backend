import { Request, Response, NextFunction } from "express";
import { BusinessService } from "./business.service";

const businessService = new BusinessService();

export class BusinessController {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const businesses = await businessService.getAll(req.user!.id);
      res.json({ success: true, data: businesses });
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const business = await businessService.getById(req.params.id.toString(), req.user!.id);
      res.json({ success: true, data: business });
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const business = await businessService.create(req.user!.id, req.body);
      res.status(201).json({ success: true, data: business });
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const business = await businessService.update(req.params.id.toString(), req.user!.id, req.body);
      res.json({ success: true, data: business });
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await businessService.delete(req.params.id.toString(), req.user!.id);
      res.json({ success: true, message: "Business deleted" });
    } catch (err) {
      next(err);
    }
  }
}
