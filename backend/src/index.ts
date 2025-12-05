import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes";
import { connectDB } from "./db";

dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

app.use(cors());

app.use(express.json());

app.get("/", (_req, res) => res.send({ ok: true, message: "Sequelize + TS + Postgres API (no auth)" }));

app.use("/api/users", userRoutes);

// error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: any) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal server error" });
});

async function start() {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server running on http://localhost:4000`);
  });
}

start().catch(err => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
