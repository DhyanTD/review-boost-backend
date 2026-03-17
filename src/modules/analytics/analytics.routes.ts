import { Router } from "express";
import { AnalyticsController } from "./analytics.controller";
import { authMiddleware } from "../../shared/middleware/auth.middleware";

const router = Router();
const controller = new AnalyticsController();

router.use(authMiddleware);

router.get("/dashboard", controller.getDashboard);

export default router;
