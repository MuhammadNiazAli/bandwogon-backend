import NotificationSettings from "../../models/notificationsettingmodel/NotificationSettings.js";

export const getMySettings = async (req, res) => {
  try {
    const userId = req.user.id;

    let settings = await NotificationSettings.findOne({ userId });

    if (!settings) {
      settings = await NotificationSettings.create({ userId });
    }

    res.status(200).json(settings);
  } catch (err) {
    console.error("Error fetching notification settings:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const userId = req.user.id;
    const updates = req.body;

    const settings = await NotificationSettings.findOneAndUpdate(
      { userId },
      { $set: updates },
      { new: true, upsert: true }
    );

    res.status(200).json(settings);
  } catch (err) {
    console.error("Error updating notification settings:", err);
    res.status(500).json({ message: "Server error" });
  }
};
