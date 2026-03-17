import { Router } from "express";
import { z } from "zod";
import { ReviewController } from "./review.controller";
import { validate } from "../../shared/middleware/validate.middleware";
import { redisRateLimiter } from "../../shared/middleware/rate-limiter.middleware";

const router = Router();
const controller = new ReviewController();

const generateSchema = z.object({
  qrSlug: z.string().min(1, "QR slug is required"),
  rating: z.number().int().min(1).max(5),
});

// 5 requests per minute per IP
const reviewRateLimiter = redisRateLimiter({
  windowMs: 60 * 1000,
  max: 5,
  keyPrefix: "rl:review",
});

router.post("/generate", reviewRateLimiter, validate(generateSchema), controller.generate);

export default router;
