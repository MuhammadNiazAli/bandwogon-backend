import express from "express";
import HiddenArtist from "../../models/hiddenartistmodel/HiddenArtist.js";
import { protect } from "../../middleware/authmiddleware/authMiddleware.js";

const router = express.Router();


router.get("/", protect, async (req, res) => {
  try {
    const artists = await HiddenArtist.find({ userId: req.user._id });
    res.status(200).json(artists);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch hidden artists" });
  }
});


router.post("/", protect, async (req, res) => {
  try {
    const { name, genres, image } = req.body;

    const exists = await HiddenArtist.findOne({ userId: req.user._id, name });
    if (exists) return res.status(200).json(exists);

    const newArtist = new HiddenArtist({
      userId: req.user._id,
      name,
      genres,
      image,
    });
    await newArtist.save();
    res.status(201).json(newArtist);
  } catch (err) {
    res.status(500).json({ error: "Failed to add hidden artist" });
  }
});


router.delete("/:id", protect, async (req, res) => {
  try {
    const artist = await HiddenArtist.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!artist) return res.status(404).json({ error: "Artist not found" });

    await artist.deleteOne();
    res.status(200).json({ message: "Artist removed from hidden list" });
  } catch (err) {
    res.status(500).json({ error: "Failed to remove artist" });
  }
});

export default router;
