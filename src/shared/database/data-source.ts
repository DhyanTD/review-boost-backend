import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../utils/env";
import path from "path";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: env.DATABASE_URL,
  synchronize: true,
  logging: false,
  entities: [path.join(__dirname, "../../modules/**/*.entity.{ts,js}")],
  migrations: [path.join(__dirname, "../../migrations/**/*.{ts,js}")],
});
