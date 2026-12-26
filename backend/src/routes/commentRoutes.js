import { Router } from "express";
import { requireAuth, optionalAuth } from "../middleware/authMiddleware.js";
import { addForReport, edit, getForReport, remove } from "../controllers/commentController.js";

const router = Router();

router.get("/reports/:reportId", optionalAuth, getForReport);
router.post("/reports/:reportId", requireAuth, addForReport);
router.put("/:commentId", requireAuth, edit);
router.delete("/:commentId", requireAuth, remove);

export default router;
