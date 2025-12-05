import mongoose from "mongoose";

const oauthUserSchema = new mongoose.Schema(
  {
    provider: {
      type: String,
      enum: ["google", "facebook", "apple"],
      required: true,
    },
    providerId: {
      type: String,
      required: true,
      unique: true,
    },
    name: String,
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    avatar: String,
  },
  { timestamps: true }
);

const OauthUser = mongoose.model("OauthUser", oauthUserSchema);
export default OauthUser;
