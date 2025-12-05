import mongoose from "mongoose";

const showSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    bio: { type: String, required: true },

    artistImage: { type: String, default: "" },
    cardImage: { type: String, default: "" },
    image: { type: String, default: "" },

    location: { type: String, required: true },
    date: { type: Date, default: Date.now },
    time: { type: String, default: "" },

    checkedInUsers: [{ type: String }],
    usersToNotify: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

const Show = mongoose.models.Show || mongoose.model("Show", showSchema);
export default Show;
