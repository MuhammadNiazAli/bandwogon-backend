import express from "express";
import {
  getUpcomingShows,
  addShow,
  updateShow,
  deleteShow,
} from "../../controllers/showschedulecontroller/showscheduleController.js";

const router = express.Router();

router.get("/shows/upcoming", getUpcomingShows);

router.post("/shows/add", addShow);

router.put("/shows/update/:id", updateShow);

router.delete("/shows/delete/:id", deleteShow);

export default router;
