import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { uploadAnnouncementImage } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { create, getAllForAdmin, getPublished, remove, update } from "../controllers/announcementController.js";

const router = Router();
router.get("/", getPublished);
router.get("/manage", requireAuth, requireRole("ward_admin"), getAllForAdmin);
router.post("/", requireAuth, requireRole("ward_admin"), uploadAnnouncementImage, checkFileSignature, create);
router.put("/:id", requireAuth, requireRole("ward_admin"), uploadAnnouncementImage, checkFileSignature, update);
router.delete("/:id", requireAuth, requireRole("ward_admin"), remove);

export default router;
