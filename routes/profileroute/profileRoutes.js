import express from "express";
import { protect } from "../../middleware/authmiddleware/authMiddleware.js";

import {
  getUserProfile,
  updateUserProfile,
  verifyUserPassword,
  logoutUser,
  switchAccountRole,
} from "../../controllers/profilecontroller/profileController.js";

const router = express.Router();


router.get("/", protect, getUserProfile);


router.put("/", protect, updateUserProfile);


router.post("/verify-password", protect, verifyUserPassword);


router.post("/logout", protect, logoutUser);


router.post("/switch-account", protect, switchAccountRole);

export default router;
