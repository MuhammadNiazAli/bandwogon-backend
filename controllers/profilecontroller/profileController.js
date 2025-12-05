import User from "../../models/usermodel/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "name username location role photo email createdAt updatedAt"
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      success: true,
      user: {
        _id: user._id,
        name: user.name || "",
        username: user.username || "",
        location: user.location || "",
        role: user.role || "user",
        photo: user.photo || "/assets/profile/photo.png",
        email: user.email,
      },
    });
  } catch (err) {
    console.error("GET /api/users error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const { name, username, location, photo } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (username) {
      const existing = await User.findOne({ username });
      if (existing && existing._id.toString() !== user._id.toString()) {
        return res.status(400).json({ message: "Username already in use" });
      }
    }

    user.name = name || user.name;
    user.username = username || user.username;
    user.location = location || user.location;
    user.photo = photo || user.photo;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        _id: user._id,
        name: user.name,
        username: user.username,
        location: user.location,
        photo: user.photo || "/assets/profile/photo.png",
        role: user.role,
      },
    });
  } catch (err) {
    console.error("PUT /api/users error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const verifyUserPassword = async (req, res) => {
  try {
    const { password } = req.body;
    if (!password)
      return res.status(400).json({ message: "Password required" });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Incorrect password" });

    res
      .status(200)
      .json({ success: true, message: "Password verified successfully" });
  } catch (err) {
    console.error("POST /verify-password error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  res.status(200).json({ success: true, message: "Logged out successfully" });
};

export const switchAccountRole = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.role = user.role === "artist" ? "user" : "artist";
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(200).json({
      success: true,
      message: "Account switched successfully",
      role: user.role,
    });
  } catch (err) {
    console.error("POST /switch-account error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
