import { Router } from "express";
import { register, login, logout, me, updateMe } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { forgotPassword, resetPassword } from "../controllers/passwordController.js";
import { googleLogin } from "../controllers/googleController.js";
const router = Router();

router.post("/register", uploadAvatar, checkFileSignature, register);
router.post("/login", login);
router.post("/google", googleLogin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/logout", logout);
router.get("/me", requireAuth, me);
router.put("/me", requireAuth, updateMe);

export default router;
