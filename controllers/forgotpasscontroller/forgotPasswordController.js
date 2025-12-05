import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../../models/usermodel/User.js";
import { sendEmail } from "../../utils/sendemail/sendEmail.js";

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    const resetLink = `${process.env.CLIENT_URL}/reset-password/${token}`;

    const message = `
      <h2>Password Reset Request</h2>
      <p>Hello ${user.name || "User"},</p>
      <p>Click below to reset your password:</p>
      <a href="${resetLink}" style="color:#2563eb;">Reset Password</a>
      <p><b>Note:</b> This link will expire in 15 minutes.</p>
    `;

    await sendEmail({
      to: user.email,
      subject: "Password Reset",
      html: message,
    });

    console.log(`Password reset email sent to: ${user.email}`);
    res.json({ message: " Reset link sent successfully!" });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    console.log("Raw token received in backend:", token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded?.id) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    await user.save();

    res.json({ message: " Password reset successful!" });
  } catch (err) {
    console.error("Reset error:", err.message);
    res.status(400).json({ message: "Invalid or expired token" });
  }
};
