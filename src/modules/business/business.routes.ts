import { Router } from "express";
import { z } from "zod";
import { BusinessController } from "./business.controller";
import { authMiddleware } from "../../shared/middleware/auth.middleware";
import { validate } from "../../shared/middleware/validate.middleware";

const router = Router();
const controller = new BusinessController();

const createSchema = z.object({
  name: z.string().min(1, "Name is required"),
  city: z.string().min(1, "City is required"),
  category: z.string().min(1, "Category is required"),
  googleReviewUrl: z.string().url("Must be a valid URL"),
  specialties: z.string().optional(),
  aiLanguage: z.string().optional().default("English"),
  aiTone: z.string().optional().default("friendly"),
});

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  city: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  googleReviewUrl: z.string().url().optional(),
  specialties: z.string().optional(),
  aiLanguage: z.string().optional(),
  aiTone: z.string().optional(),
});

router.use(authMiddleware);

router.get("/", controller.getAll);
router.post("/", validate(createSchema), controller.create);
router.get("/:id", controller.getById);
router.put("/:id", validate(updateSchema), controller.update);
router.delete("/:id", controller.delete);

export default router;
