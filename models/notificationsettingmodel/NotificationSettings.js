import mongoose from "mongoose";

const notificationSettingsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    playing: { type: Boolean, default: true },
    weekly: { type: Boolean, default: false },
    reminders: { type: Boolean, default: false },
    marketing: { type: Boolean, default: true },
    radius: { type: Number, default: 15 },
  },
  { timestamps: true }
);

notificationSettingsSchema.statics.ensureUserSettings = async function (
  userId
) {
  let settings = await this.findOne({ userId });
  if (!settings) {
    settings = await this.create({ userId });
  }
  return settings;
};

const NotificationSettings =
  mongoose.models.NotificationSettings ||
  mongoose.model("NotificationSettings", notificationSettingsSchema);

export default NotificationSettings;
