import { Router } from "express";
import { updateAvatar, deleteAvatar } from "../controllers/profileController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.put("/avatar", requireAuth, uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", requireAuth, deleteAvatar);

export default router;
