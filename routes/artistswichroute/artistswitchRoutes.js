import express from "express";
import { switchAccount } from "../../controllers/artistswtichcontroller/artistswitchController.js";
import { protect } from "../../middleware/authmiddleware/authMiddleware.js";

const router = express.Router();

router.post("/artistswitch", protect, switchAccount);

export default router;
