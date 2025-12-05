// src/db.ts
import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { initUserModel } from "./models/User";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set in .env");
}

export const sequelize = new Sequelize(databaseUrl, {
  dialect: "postgres",
  logging: false,
});

initUserModel(sequelize);

export async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("Database connection established.");
    await sequelize.sync(); // create tables if not exists
    console.log("Models synchronized (tables created if needed).");
  } catch (err) {
    console.error("Unable to connect to the database:", err);
    throw err;
  }
}
