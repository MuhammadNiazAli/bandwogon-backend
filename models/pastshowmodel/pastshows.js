import mongoose from "mongoose";

const showSchema = new mongoose.Schema({
  artistName: { type: String, required: true },
  artistImage: { type: String },
  cardImage: { type: String },
  location: { type: String },
  date: { type: String },
  time: { type: String },
  checkedInUsers: { type: [String], default: [] },
});

const Show = mongoose.model("Show", showSchema);
export default Show;
