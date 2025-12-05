import mongoose from "mongoose";

const artistSchema = new mongoose.Schema(
  {
    profile: {
      type: String,
      trim: true,
      default: "/assets/artist/editprofile.png",
    },
    artistName: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    bio: { type: String, required: true, trim: true, maxlength: 1000 },
    shows: { type: String, trim: true, default: "0" },
    startMonth: { type: String, required: true, trim: true },
    startYear: { type: Number, required: true },
    genres: [{ type: String, trim: true }],
    socialLinks: {
      facebook: { type: String, trim: true },
      twitter: { type: String, trim: true },
      spotify: { type: String, trim: true },
      soundcloud: { type: String, trim: true },
      youtube: { type: String, trim: true },
    },
    paymentLinks: {
      venmo: { type: String, trim: true },
      cashapp: { type: String, trim: true },
    },
    adminAccounts: [
      {
        name: { type: String, required: true },
        username: { type: String },
        avatar: { type: String, default: "/assets/artist/admin.png" },
        approved: { type: Boolean, default: false },
      },
    ],
    addedUsers: [{ type: String, trim: true }],
    adminApproved: { type: Boolean, default: false },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Artist", artistSchema);
