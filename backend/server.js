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
import { UPLOAD_ROOT } from "./src/config/paths.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import commentRoutes from "./src/routes/commentRoutes.js";
import announcementRoutes from "./src/routes/announcementRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware order: security and CORS headers first (including preflight),
// then request logging, JSON parsing and cookie parsing before the routes.
app.use(securityHeaders);
app.use(cors);
app.use(logger);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// Uploaded profile pictures and report evidence are stored locally in backend/uploads.
app.use("/uploads", express.static(UPLOAD_ROOT, {
  dotfiles: "deny",
  index: false,
  maxAge: "7d",
  immutable: true,
}));

app.get("/", (req, res) => {
  res.send("Hamro Sahar backend says hello! Snap, share, repair!");
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "Hamro Sahar",
    tagline: "Snap, share, repair!",
    sprint: 5,
    version: "v0.5.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/announcements", announcementRoutes);

app.use(notFound);
app.use(errorHandler);

if (process.env.VERCEL) {
  // Vercel runs the exported app, so only prepare the tables.
  await initDb();
} else {
  start();
}

export default app;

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
