import mongoose from "mongoose";

const switchLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  fromRole: String,
  toRole: String,
  ip: String,
  userAgent: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("SwitchLog", switchLogSchema);
