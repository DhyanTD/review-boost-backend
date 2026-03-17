import { Router } from "express";
import { z } from "zod";
import { QRController } from "./qr.controller";
import { authMiddleware } from "../../shared/middleware/auth.middleware";
import { validate } from "../../shared/middleware/validate.middleware";

const controller = new QRController();

// Protected routes (dashboard)
const protectedRouter = Router();
protectedRouter.use(authMiddleware);

const createSchema = z.object({
  businessId: z.string().uuid("Invalid business ID"),
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
});

protectedRouter.post("/", validate(createSchema), controller.create);
protectedRouter.get("/", controller.getAll);
protectedRouter.get("/:id", controller.getById);

// Public routes (scan endpoint)
const publicRouter = Router();
publicRouter.get("/:slug", controller.getBySlug);

export { protectedRouter as qrRoutes, publicRouter as qrPublicRoutes };
