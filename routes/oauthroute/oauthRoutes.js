import express from "express";
import passport from "passport";
import {
  oauthCallback,
  getCurrentUser,
} from "../../controllers/oauthcontroller/oauthController.js";

const router = express.Router();

router.get(
  "/facebook",
  passport.authenticate("facebook", { scope: ["email", "public_profile"] })
);
router.get(
  "/facebook/callback",
  passport.authenticate("facebook", {
    failureRedirect: "/login",
    session: true,
  }),
  oauthCallback
);

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login", session: true }),
  oauthCallback
);

router.get("/apple", passport.authenticate("apple"));
router.post(
  "/apple/callback",
  passport.authenticate("apple", { failureRedirect: "/login", session: true }),
  oauthCallback
);

router.get("/me", getCurrentUser);

export default router;
