import "reflect-metadata";
import { config } from "dotenv";
config();

import { env } from "./shared/utils/env";
import { AppDataSource } from "./shared/database/data-source";
import { redis } from "./shared/redis/redis";
import { createApp } from "./app";

async function bootstrap(): Promise<void> {
  try {
    // Initialize database
    await AppDataSource.initialize();
    console.log("✅ Database connected");

    // Initialize Redis
    await redis.connect();

    // Create and start Express app
    const app = createApp();
    const port = parseInt(env.PORT, 10);

    app.listen(port, () => {
      console.log(`🚀 ReviewBoost QR server running on port ${port}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

bootstrap();
