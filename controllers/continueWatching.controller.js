// controllers/continueWatching.controller.js
import { ContinueWatching } from "../models/continueWatching.model.js";
import { fetchFromTMDB } from "../services/tmdb.service.js";

const TMDB_API_URL = process.env.TMDB_API_URL;

// GET /api/v1/continueWatching/allContinueWatching
export const getAllContinueWatching = async (req, res) => {
  const lang = req.query.lang || "en";
  const cws = await ContinueWatching.find().populate("user");

  const withDetails = await Promise.all(
    cws.map(async (item) => {
      const url = `${TMDB_API_URL}/movie/${item.movieId}?language=${lang}`;
      const data = await fetchFromTMDB(url);
      return { ...item.toObject(), movieDetails: data };
    })
  );

  res.status(200).json(withDetails);
};

export const getContinueWatchingById = async (req, res) => {
  const item = await ContinueWatching.findById(req.params.id);
  if (!item) {
    res.status(404).json({ message: "Continue Watching not found" });
  }
  res.status(200).json(item);
};

export const getContinueWatchingByUserIdAndFilmId = async (req, res) => {
  const { userId } = req.params;
  const { filmId } = req.query;
  const item = await ContinueWatching.findOne({ user: userId, filmId }).populate("user");
  if (!item)
    return res
      .status(404)
      .json({
        message: `Not found Continue Watching By ${userId} And ${filmId}`,
      });

  res.status(200).json(item);
};

export const getUserContinueWatching = async (req, res) => {
  const items = await ContinueWatching.find({ user: req.params.userId });
  res.status(200).json(items);
};

export const getUserContinueWatchingByType = async (req, res) => {
  const { userId } = req.params;
  const user = req.user._id;
  const { type, lang = "en", count = 20, page = 1 } = req.query;
  const mediaType = type === "movie" ? "movie" : "tv";

  const allItems = await ContinueWatching.find({ user, type }).sort({
    date: -1,
  });

  const withDetails = await Promise.all(
    allItems.map(async (item) => {
      const url = `${TMDB_API_URL}/${mediaType}/${item.filmId}?language=${lang}`;
      const data = await fetchFromTMDB(url);
      return { ...item.toObject(), movieDetails: data };
    })
  );

  const totalPages = Math.ceil(withDetails.length / count);
  const paginated = withDetails.slice((page - 1) * count, page * count);

  res.status(200).json({ content: paginated, totalPages });
};

export const addContinueWatching = async (req, res) => {
  const { filmId, type, percent, lastWatchedTime } = req.body;
  const user = req.user._id;

  if (!user || !filmId || !type || !percent || !lastWatchedTime) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  if (percent >= 90) {
    await ContinueWatching.deleteOne({ user, filmId });
    return res.status(400).json({ message: "Percent must be less than 90" });
  }

  const existing = await ContinueWatching.findOne({ user, filmId });
  if (existing) {
    if (
      !existing.lastWatchedTime ||
      lastWatchedTime > existing.lastWatchedTime
    ) {
      existing.percent = percent;
      existing.lastWatchedTime = lastWatchedTime;
      existing.lastWatchedDate = Date.now();
      await existing.save();
    }
    return res.json({ message: "Already in Continue Watching" });
  }

  const created = await ContinueWatching.create({
    user,
    filmId,
    type,
    percent,
    lastWatchedTime,
  });

  await created.save();
  return res
    .status(201)
    .json({ message: "Continue Watching added successfully!", item: created });
};

export const deleteContinueWatching = async (req, res) => {
  const { id } = req.params;
  const item = ContinueWatching.findById(id);
  if (!item) {
    res.status(404).json({ message: "Continue Watching Not Found" });
  }
  await item.deleteOne();
  res.status(200).json({ message: "Continue Watching deleted successfully!" });
};
