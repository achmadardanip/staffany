import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import Shift from "./default/entity/shift";
import Week from "./default/entity/week";
import User from "./default/entity/user";

dotenv.config();

const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: process.env.NODE_ENV === "development",
  logging: process.env.NODE_ENV === "development",
  entities: [Shift, Week, User],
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
