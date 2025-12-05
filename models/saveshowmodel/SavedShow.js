import mongoose from "mongoose";

const savedShowSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true },
    img: { type: String, required: true },
    office: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: String, required: true },
    clock: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("SavedShow", savedShowSchema);
