require("dotenv").config();

// TypeORM configuration
// Note: EntitySchema instances are registered programmatically in src/database/index.ts
module.exports = {
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: false, // Don't auto-sync (tables exist)
  logging: process.env.NODE_ENV === "development",
  entities: [], // Entities registered programmatically
  migrations: [
    process.env.NODE_ENV === "production"
      ? "dist/src/database/default/migration/**/*.js"
      : "src/database/default/migration/**/*.ts"
  ],
  cli: {
    migrationsDir:
      process.env.NODE_ENV === "production"
        ? "dist/src/database/default/migration"
        : "src/database/default/migration"
  }
};
