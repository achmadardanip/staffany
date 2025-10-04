import * as dotenv from "dotenv";
dotenv.config();

const DEFAULT_PORT = 3001;
const DEFAULT_BASE_API_PATH = "/api";

export const serverConfig = Object.freeze({
  SERVER_NAME: "Hapi",
  NODE_ENV: process.env.NODE_ENV || "development",
  BASE_REST_API_PATH: process.env.BASE_API_PATH || DEFAULT_BASE_API_PATH,
  PORT: process.env.PORT ? parseInt(process.env.PORT) : DEFAULT_PORT,
  WHITE_LISTED_ORIGINS: ["http://localhost:5000", "http://localhost:3000"],
});
