import Show from "../../models/showschedulemodel/showschedule.js";

export const getUpcomingShows = async (req, res) => {
  try {
    const shows = await Show.find().sort({ createdAt: -1 });
    res.status(200).json(shows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addShow = async (req, res) => {
  try {
    const newShow = new Show(req.body);
    await newShow.save();
    res.status(201).json({ message: "Show added successfully", show: newShow });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateShow = async (req, res) => {
  try {
    const updatedShow = await Show.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedShow)
      return res.status(404).json({ message: "Show not found" });
    res.status(200).json(updatedShow);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteShow = async (req, res) => {
  try {
    const deletedShow = await Show.findByIdAndDelete(req.params.id);
    if (!deletedShow)
      return res.status(404).json({ message: "Show not found" });
    res.status(200).json({ message: "Show deleted", deletedShow });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
