import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import cors from "cors";

import authRoutes from "./routes/auth.route.js";
import movieRoutes from "./routes/movie.route.js";
import tvRoutes from "./routes/tv.route.js";
import searchRoutes from "./routes/search.route.js";
import ratingRoutes from "./routes/rating.route.js";
import emailRoutes from "./routes/email.route.js";
import favoriteRoutes from "./routes/favorite.route.js";
import watchLaterRoutes from "./routes/watchLater.route.js";
import historyRoutes from "./routes/history.route.js";
import statisticsRoutes from "./routes/statistics.route.js";
import continueWatchingRoutes from "./routes/continueWatching.route.js"

import { ENV_VARS } from "./config/envVars.js";
import { connectDB } from "./config/db.js";
import { protectRoute } from "./middleware/protectRoute.js";

const app = express();

const PORT = ENV_VARS.PORT;
const __dirname = path.resolve();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/email", emailRoutes);
app.use("/api/v1/movie",protectRoute, movieRoutes);
app.use("/api/v1/tv",protectRoute, tvRoutes);
app.use("/api/v1/search", protectRoute, searchRoutes);
app.use("/api/v1/rating", protectRoute, ratingRoutes);
app.use("/api/v1/favorite", protectRoute, favoriteRoutes);
app.use("/api/v1/watchLater",protectRoute, watchLaterRoutes);
app.use("/api/v1/history",protectRoute, historyRoutes);
app.use("/api/v1/statistics",protectRoute, statisticsRoutes);
app.use("/api/v1/continueWatching",protectRoute, continueWatchingRoutes);

if (ENV_VARS.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

app.listen(PORT, () => {
  console.log("Server started at http://localhost:" + PORT);
  connectDB();
});
