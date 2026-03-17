import { Request, Response, NextFunction } from "express";
import { redis } from "../redis/redis";
import { AppError } from "../utils/AppError";

interface RateLimitOptions {
  windowMs: number;
  max: number;
  keyPrefix: string;
}

export function redisRateLimiter(options: RateLimitOptions) {
  const { windowMs, max, keyPrefix } = options;
  const windowSeconds = Math.ceil(windowMs / 1000);

  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const key = `${keyPrefix}:${ip}`;

    try {
      const current = await redis.incr(key);

      if (current === 1) {
        await redis.expire(key, windowSeconds);
      }

      if (current > max) {
        throw new AppError("Too many requests. Please try again later.", 429);
      }

      next();
    } catch (err) {
      if (err instanceof AppError) throw err;
      // If Redis is down, let the request through
      next();
    }
  };
}
