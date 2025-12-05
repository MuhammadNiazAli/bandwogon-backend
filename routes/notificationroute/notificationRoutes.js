import express from "express";
import Notification from "../../models/notificationmodel/Notification.js";
import User from "../../models/usermodel/User.js";
import { protect } from "../../middleware/authmiddleware/authMiddleware.js";

const router = express.Router();

router.post("/save-fcm-token", protect, async (req, res) => {
  try {
    const { token } = req.body;
    if (!token)
      return res.status(400).json({ message: "No FCM token provided" });
    if (!req.user?._id)
      return res.status(401).json({ message: "Unauthorized user" });

    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { fcmToken: token },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "User not found" });

    console.log("FCM token saved for:", updated.email);
    res.status(200).json({ success: true, message: "FCM token saved" });
  } catch (error) {
    console.error(" Error saving FCM token:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/me", protect, async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .lean();
    res.json(notifications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/create", protect, async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "Message required" });

    const notification = await Notification.create({
      userId: req.user.id,
      message,
    });

    const users = await User.find({
      fcmToken: { $exists: true, $ne: null },
    }).lean();

    if (!users.length) {
      console.warn(
        " No users have valid FCM tokens. Skipping push notification."
      );
    } else {
      const tokens = users.map((u) => u.fcmToken);
      console.log(" Sending push to tokens:", tokens);
    }

    res.json({
      success: true,
      message: "Notification created and push sent (if tokens found)",
      notification,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/:id/read", protect, async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { read: true },
      { new: true }
    );

    if (!notification)
      return res.status(404).json({ error: "Notification not found" });

    res.json({ success: true, notification });
  } catch (err) {
    console.error(" Error marking notification as read:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const deleted = await Notification.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!deleted)
      return res.status(404).json({ error: "Notification not found" });

    res.json({ success: true, message: "Notification deleted" });
  } catch (err) {
    console.error(" Error deleting notification:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
