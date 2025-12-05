import Show from "../../models/showmodel/Show.js";
import SavedShow from "../../models/saveshowmodel/SavedShow.js";
import Notification from "../../models/notificationmodel/Notification.js";
import User from "../../models/usermodel/User.js";
import admin from "../../config/firebaseAdmin.js";

export const createShow = async (req, res, next) => {
  try {
    const { name, bio, location, image, userId, office, date, clock } =
      req.body;

    if (!name || !bio || !location) {
      return res.status(400).json({
        success: false,
        message: "Name, bio, and location are required.",
      });
    }

    const newShow = await Show.create({
      name,
      bio,
      location,
      image,
      artistImage: req.user?.photo || "",
      usersToNotify: [],
    });

    let savedShow = null;
    if (userId) {
      const exists = await SavedShow.findOne({ userId, name });
      if (!exists) {
        savedShow = await SavedShow.create({
          userId,
          name,
          img: image || "",
          office: office || "Default Office",
          location,
          date: date || new Date().toISOString().split("T")[0],
          clock: clock || "00:00",
        });
      }
    }

    if (userId) {
      await Notification.create({
        userId,
        title: " New Show Created",
        message: `A new show "${name}" has been created successfully!`,
        type: "SHOW_CREATED",
        showId: newShow._id,
        image: image || "",
      });
    }

    const usersWithTokens = await User.find({ fcmToken: { $ne: null } });

    if (!usersWithTokens.length) {
      console.log(
        " No users have valid FCM tokens. Skipping push notification."
      );
      return res.status(201).json({
        success: true,
        message: "Show created (no users to notify).",
        show: newShow,
      });
    }

    const payload = {
      notification: {
        title: ` New Show: ${name}`,
        body: `${name} is happening at ${location}${
          date ? ` on ${new Date(date).toDateString()}` : ""
        }. Check it out!`,
      },
      data: {
        type: "NEW_SHOW",
        showId: newShow._id.toString(),
      },
    };

    const tokens = usersWithTokens.map((u) => u.fcmToken);
    const BATCH_SIZE = 500;
    let failedTokens = [];

    for (let i = 0; i < tokens.length; i += BATCH_SIZE) {
      const batch = tokens.slice(i, i + BATCH_SIZE);
      const response = await admin.messaging().sendEachForMulticast({
        tokens: batch,
        ...payload,
      });

      console.log(
        `Batch ${i / BATCH_SIZE + 1}: Success ${
          response.successCount
        }, Failed ${response.failureCount}`
      );

      response.responses.forEach((r, idx) => {
        if (!r.success) failedTokens.push(batch[idx]);
      });
    }

    if (failedTokens.length) {
      await User.updateMany(
        { fcmToken: { $in: failedTokens } },
        { $set: { fcmToken: null } }
      );
      console.log(`Cleaned up ${failedTokens.length} invalid FCM tokens.`);
    }

    const notifications = usersWithTokens.map((user) => ({
      userId: user._id,
      title: ` New Show: ${name}`,
      message: `${name} is happening at ${location}${
        date ? ` on ${new Date(date).toDateString()}` : ""
      }. Check it out!`,
      type: "NEW_SHOW",
      showId: newShow._id,
      image: image || "",
    }));

    await Notification.insertMany(notifications);

    return res.status(201).json({
      success: true,
      message: "Show created successfully and notifications sent.",
      show: newShow,
      savedShow,
      notifiedUsers: usersWithTokens.length,
    });
  } catch (error) {
    console.error("Error creating show:", error);
    next(error);
  }
};

export const getAllShows = async (req, res, next) => {
  try {
    const shows = await Show.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, shows });
  } catch (error) {
    console.error(" Error fetching shows:", error);
    next(error);
  }
};
