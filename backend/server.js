import "dotenv/config";
import express from "express";
import authRoutes from "./src/routes/authRoutes.js";
import reportRoutes from "./src/routes/reportRoutes.js";
import { logger } from "./src/middleware/logger.js";
import { cors } from "./src/middleware/cors.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { securityHeaders } from "./src/middleware/securityHeaders.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware order: security and CORS headers first (including preflight),
// then request logging, JSON parsing and cookie parsing before the routes.
app.use(securityHeaders);
app.use(cors);
app.use(logger);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Hamro Sahar backend says hello! Snap, share, repair!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "Hamro Sahar",
    tagline: "Snap, share, repair!",
    sprint: 1,
    version: "v0.1.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server started at ${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server:", error.message);
    process.exit(1);
  }
}
start();
