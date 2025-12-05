import express from "express";
import SavedShow from "../../models/saveshowmodel/SavedShow.js";
import { protect } from "../../middleware/authmiddleware/authMiddleware.js";

const router = express.Router();


router.get("/", protect, async (req, res) => {
  try {
    const savedShows = await SavedShow.find({ userId: req.user._id });
    res.status(200).json(savedShows);
  } catch (err) {
    console.error("Error fetching saved shows:", err);
    res.status(500).json({ error: "Server error" });
  }
});


router.post("/", protect, async (req, res) => {
  try {
    const { name, img, office, location, date, clock } = req.body;

    if (!name || !img || !office || !location || !date || !clock) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const existing = await SavedShow.findOne({
      userId: req.user._id,
      name,
      date,
    });

    if (existing) {
      return res.status(400).json({ message: "Show already saved" });
    }

    const newShow = new SavedShow({
      userId: req.user._id,
      name,
      img,
      office,
      location,
      date,
      clock,
    });

    await newShow.save();
    res.status(201).json({
      message: "Show saved successfully",
      show: newShow,
    });
  } catch (err) {
    console.error("Error saving show:", err);
    res.status(500).json({ error: "Server error" });
  }
});


router.delete("/:id", protect, async (req, res) => {
  try {
    const show = await SavedShow.findById(req.params.id);

    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    if (show.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await show.deleteOne();
    res.status(200).json({ message: "Show removed successfully" });
  } catch (err) {
    console.error("Error deleting show:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
