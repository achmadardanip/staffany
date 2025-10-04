import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import ShiftEntity from "./default/entity/shift.js";
import WeekEntity from "./default/entity/week.js";
import UserEntity from "./default/entity/user.js";

dotenv.config();

const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: false, // Database schema already exists
  logging: process.env.NODE_ENV === "development",
  entities: [ShiftEntity, WeekEntity, UserEntity],
  migrations: [],
  subscribers: [],
});

export const dbConnection = {
  connection: null as DataSource | null,
  
  async getConnection(): Promise<DataSource> {
    if (!this.connection) {
      this.connection = await AppDataSource.initialize();
      console.log("Database connection established");
    }
    return this.connection;
  },
};

export default AppDataSource;
