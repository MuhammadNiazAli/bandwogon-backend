import jwt from "jsonwebtoken";
import User from "../../models/usermodel/User.js";

export const protect = async (req, res, next) => {
  try {
    let token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please log in.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    res.status(403).json({
      success: false,
      message:
        err.name === "TokenExpiredError"
          ? "Session expired. Please log in again."
          : "Invalid token.",
    });
  }
};
