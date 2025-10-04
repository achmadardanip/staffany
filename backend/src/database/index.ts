import "reflect-metadata";
import * as dotenv from "dotenv";
import { DataSource } from "typeorm";
import ShiftEntity from "./default/entity/shift";
import WeekEntity from "./default/entity/week";
import moduleLogger from "../shared/functions/logger";

// Load environment variables before constructing DataSource
dotenv.config();

const logger = moduleLogger("database");

// Create DataSource with EntitySchema definitions
const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: false, // Tables already exist
  logging: process.env.NODE_ENV === "development",
  entities: [ShiftEntity, WeekEntity], // EntitySchema instances
  migrations: [],
});

let initialized = false;

export const getConnection = async (): Promise<DataSource> => {
  if (initialized && AppDataSource.isInitialized) {
    return AppDataSource;
  }

  try {
    logger.info("Initializing database connection...");
    await AppDataSource.initialize();
    initialized = true;
    logger.info("Database connection established");
    return AppDataSource;
  } catch (error) {
    logger.error("Database connection failed", error);
    throw error;
  }
};

export const dbConnection = {
  getConnection,
};

export default AppDataSource;
