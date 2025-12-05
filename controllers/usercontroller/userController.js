import bcrypt from "bcryptjs";
import User from "../../models/usermodel/User.js";

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, username, location, photo } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.name = name || user.name;
    user.username = username || user.username;
    user.location = location || user.location;
    user.photo = photo || user.photo;
    await user.save();

    res.json({ success: true, message: "Profile updated successfully", user });
  } catch (err) {
    next(err);
  }
};

export const verifyPassword = async (req, res, next) => {
  try {
    const { password } = req.body;
    const user = await User.findById(req.user._id);
    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res.status(400).json({ success: false, message: "Incorrect password" });

    res.json({ success: true, message: "Password verified" });
  } catch (err) {
    next(err);
  }
};
