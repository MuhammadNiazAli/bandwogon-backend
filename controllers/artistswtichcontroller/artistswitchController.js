import Notification from "../../models/notificationmodel/Notification.js";
import User from "../../models/usermodel/User.js";
import SwitchLog from "../../models/swtichlogmodel/switchLogModel.js";
import HiddenArtist from "../../models/hiddenartistmodel/HiddenArtist.js";

export const switchAccount = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized: No user found" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const oldRole = user.role || "user";
    const newRole = oldRole === "user" ? "artist" : "user";

    const now = new Date();
    if (user.lastRoleSwitch && now - user.lastRoleSwitch < 10000) {
      return res
        .status(429)
        .json({ message: "Please wait 10 seconds before switching again." });
    }

    user.role = newRole;
    user.lastRoleSwitch = now;
    await user.save();

    await SwitchLog.create({
      userId: user._id,
      fromRole: oldRole,
      toRole: newRole,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });

   
    const message =
      newRole === "artist"
        ? " You’ve successfully switched to your Artist account!"
        : " You’ve switched back to your User account.";

    await Notification.create({
      userId: user._id,
      message,
    });

    let artistData = [];
    if (newRole === "artist") {
      artistData = await HiddenArtist.find({ userId: user._id });
    }

    res.status(200).json({
      message: "Account switched successfully!",
      role: newRole,
      artistData,
    });
  } catch (err) {
    console.error("Switch error:", err);
    res.status(500).json({ message: "Server error while switching" });
  }
};
