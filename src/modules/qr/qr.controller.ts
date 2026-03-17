import { Request, Response, NextFunction } from "express";
import { QRService } from "./qr.service";

const qrService = new QRService();

export class QRController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const qr = await qrService.create(req.user!.id, req.body);
      res.status(201).json({ success: true, data: qr });
    } catch (err) {
      next(err);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const qrCodes = await qrService.getAll(req.user!.id);
      res.json({ success: true, data: qrCodes });
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const qr = await qrService.getById(req.params.id.toString());
      res.json({ success: true, data: qr });
    } catch (err) {
      next(err);
    }
  }

  async getBySlug(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await qrService.getBySlug(req.params.slug.toString());
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
}
