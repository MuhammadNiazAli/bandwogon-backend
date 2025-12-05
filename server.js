import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import "./config/passport.js";

import "./config/firebaseAdmin.js";

import authRoutes from "./routes/authroute/authRoutes.js";
import profileRoutes from "./routes/profileroute/profileRoutes.js";
import artistRoutes from "./routes/artistroute/artistRoutes.js";
import showRoutes from "./routes/showroute/showRoutes.js";
import mapRoutes from "./routes/maproute/mapRoutes.js";
import notificationRoutes from "./routes/notificationroute/notificationRoutes.js";
import notificationSettingsRoutes from "./routes/notificationsettingroute/notificationSettingsRoutes.js";
import userRoutes from "./routes/settingroutes/allsettingRoutes.js";
import hiddenArtistRoutes from "./routes/hiddenartistroute/hiddenArtistRoutes.js";
import savedShowRoutes from "./routes/saveshowroute/savedShowRoutes.js";
import artistswitchRoutes from "./routes/artistswichroute/artistswitchRoutes.js";
import showScheduleRoutes from "./routes/showschedule/showscheduleRoutes.js";
import pastShowRoutes from "./routes/pastshowroute/pastshowRoutes.js";
import forgotPasswordRoutes from "./routes/forgotpassraoute/forgotPasswordRoutes.js";
import resetPasswordRoutes from "./routes/resetpasswordroute/resetPasswordRoutes.js";
import oauthRoutes from "./routes/oauthroute/oauthRoutes.js";

const app = express();

console.log(
  "RESEND_API_KEY loaded:",
  process.env.RESEND_API_KEY ? "Yes" : "No"
);

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET || "supersecret",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/api/auth", authRoutes);
app.use("/api/users", profileRoutes);
app.use("/api", artistRoutes);
app.use("/api", showRoutes);
app.use("/api/map", mapRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/notification-settings", notificationSettingsRoutes);
app.use("/api/allsetting", userRoutes);
app.use("/api/hidden-artists", hiddenArtistRoutes);
app.use("/api/saved-shows", savedShowRoutes);
app.use("/api", artistswitchRoutes);
app.use("/api", showScheduleRoutes);
app.use("/api", pastShowRoutes);
app.use("/api", forgotPasswordRoutes);
app.use("/api", resetPasswordRoutes);
app.use("/oauth", oauthRoutes);

mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => console.log(" MongoDB connected successfully"))
  .catch((err) => console.error(" MongoDB connection error:", err.message));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(` Server running at http://localhost:${PORT}`)
);
