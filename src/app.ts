import express from "express";
import helmet from "helmet";
import cors from "cors";

import { userRoutes } from "./modules/user";
import { businessRoutes } from "./modules/business";
import { qrRoutes, qrPublicRoutes } from "./modules/qr";
import { reviewRoutes } from "./modules/review";
import { analyticsRoutes } from "./modules/analytics";
import { errorMiddleware } from "./shared/middleware/error.middleware";

export function createApp(): express.Application {
  const app = express();

  // Global middleware
  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  // Health check
  app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Module routes
  app.use("/auth", userRoutes);
  app.use("/business", businessRoutes);
  app.use("/qr", qrRoutes);
  app.use("/r", qrPublicRoutes);
  app.use("/review", reviewRoutes);
  app.use("/analytics", analyticsRoutes);

  // Global error handler (must be last)
  app.use(errorMiddleware);

  return app;
}
