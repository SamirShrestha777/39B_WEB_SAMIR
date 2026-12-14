import { Router } from "express";
import { register, login, logout, me, updateMe } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);
router.put("/me", requireAuth, updateMe);

export default router;
