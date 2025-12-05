import express from "express";
import { protect } from "../../middleware/authmiddleware/authMiddleware.js";
import {
  getMySettings,
  updateSettings,
} from "../../controllers/notificationsettingcontroller/notificationSettingsController.js";

const router = express.Router();


router.get("/me", protect, getMySettings);


router.put("/update", protect, updateSettings);

export default router;
