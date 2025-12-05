import express from "express";
import { verifyToken } from "../../middleware/authmiddleware/authMiddleware.js";

const router = express.Router();

router.get("/home", verifyToken, (req, res) => {
  res.json({
    message: "Welcome to the Home Page",
    user: req.user,
  });
});

router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "User Profile Access Granted",
    user: req.user,
  });
});

router.get("/settings", verifyToken, (req, res) => {
  res.json({
    message: "Settings Page Access Granted",
    user: req.user,
  });
});

export default router;
