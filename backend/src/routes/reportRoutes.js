import { Router } from "express";
import {
    create,
    getAll,
    getMine,
    getNearby,
    getById,
    update,
    changeStatus,
    remove,
} from "../controllers/reportController.js";
import { requireAuth, requireRole, optionalAuth } from "../middleware/authMiddleware.js";

const router = Router();

// Public map and list
router.get("/", getAll);
router.get("/nearby", getNearby);

// Logged in. Keep /mine above /:id or "mine" would be read as an id
router.get("/mine", requireAuth, getMine);
router.post("/", requireAuth, create);

router.get("/:id", optionalAuth, getById);
router.put("/:id", requireAuth, update);
router.patch("/:id/status", requireAuth, requireRole("ward_admin"), changeStatus);
router.delete("/:id", requireAuth, remove);

export default router;
