import express from "express";
import { createShow, getAllShows } from "../../controllers/showcontroller/showController.js";
import { protect } from "../../middleware/authmiddleware/authMiddleware.js";

const router = express.Router();

router.post("/shows", protect, createShow);
router.get("/shows", getAllShows);

export default router;
