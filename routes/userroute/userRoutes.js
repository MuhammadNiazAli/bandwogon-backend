import express from "express";
import { getProfile, updateProfile, verifyPassword } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.post("/verify-password", protect, verifyPassword);

export default router;
