import mongoose from "mongoose";

const showSchema = new mongoose.Schema(
  {
    artistName: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    coverImage: { type: String, required: true },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Show = mongoose.models.Show || mongoose.model("Show", showSchema);

export default Show;
