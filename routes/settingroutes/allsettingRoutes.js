import express from "express";
import { protect } from "../../middleware/authmiddleware/authMiddleware.js";
import {
  getUserProfile,
  changeEmail,
  changePassword,
  verifyPassword,
  deleteAccount,
} from "../../controllers/allsetting/allsettingController.js";

const router = express.Router();

router.get("/", protect, getUserProfile);
router.put("/change-email", protect, changeEmail);
router.put("/change-password", protect, changePassword);
router.post("/verify-password", protect, verifyPassword);
router.delete("/delete-account", protect, deleteAccount);

export default router;
