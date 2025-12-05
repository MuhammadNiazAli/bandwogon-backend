import jwt from "jsonwebtoken";

export const oauthCallback = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(400).json({ message: "User not found after OAuth" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "secret_key",
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "OAuth success",
      user,
      token,
    });
  } catch (error) {
    console.error("OAuth callback error:", error);
    res.status(500).json({ message: "OAuth callback failed", error });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    if (req.user) {
      return res.status(200).json({ user: req.user });
    }

    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret_key");
      return res.status(200).json({ user: decoded });
    }

    res.status(401).json({ message: "Not authenticated" });
  } catch (error) {
    console.error("getCurrentUser error:", error);
    res.status(500).json({ message: "Failed to get current user", error });
  }
};
