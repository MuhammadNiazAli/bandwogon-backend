import express from "express";
import admin from "../../config/firebaseAdmin.js";
import Show from "../../models/showmodel/Show.js";

const router = express.Router();

router.get("/past-shows", async (req, res) => {
  try {
    const shows = await Show.find().sort({ date: -1 });
    res.status(200).json(shows);
  } catch (err) {
    console.error("Error fetching shows:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/past-shows/:id/checkin", async (req, res) => {
  try {
    const show = await Show.findById(req.params.id);
    if (!show) return res.status(404).json({ message: "Show not found" });

    const user = req.body.user || "anonymous";
    if (show.checkedInUsers.includes(user))
      return res.status(400).json({ message: "Already checked in" });

    show.checkedInUsers.push(user);
    await show.save();

    res.status(200).json({ message: "Checked in successfully!" });
  } catch (err) {
    console.error("Check-in error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/past-shows/:id", async (req, res) => {
  try {
    const show = await Show.findByIdAndDelete(req.params.id);
    if (!show) return res.status(404).json({ message: "Show not found" });

    res.status(200).json({ message: "Show deleted successfully!" });
  } catch (err) {
    console.error("Delete show error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/past-shows/:id/notify", async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    const show = await Show.findById(id);
    if (!show) return res.status(404).json({ message: "Show not found" });

    const tokens = ["example_token_1", "example_token_2"];

    if (!tokens.length) {
      return res.status(400).json({ message: "No FCM tokens available" });
    }

    const payload = {
      notification: {
        title: ` Update: ${show.name}`,
        body: message || `Check out the latest update about ${show.name}!`,
      },
      tokens,
    };

    const response = await admin.messaging().sendEachForMulticast(payload);

    console.log(
      `Notifications sent: ${response.successCount}, failed: ${response.failureCount}`
    );

    res.status(200).json({
      message: `Notification sent to ${response.successCount} users.`,
      results: response.responses,
    });
  } catch (error) {
    console.error("Firebase notification error:", error);
    res.status(500).json({
      message: "Failed to send notifications",
      error: error.message,
    });
  }
});

export default router;
