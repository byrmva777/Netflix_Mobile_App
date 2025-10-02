import { WatchLater } from "../models/watchLater.model.js";
import { fetchFromTMDB } from "../services/tmdb.service.js";

const TMDB_API_URL = process.env.TMDB_API_URL;

// GET /api/v1/watchlater/allWatchLaters
export const getAllWatchLaters = async (req, res) => {
  const lang = req.query.lang || "en";
  const watchLaters = await WatchLater.find().populate("user");

  const withDetails = await Promise.all(
    watchLaters.map(async (item) => {
      const url = `${TMDB_API_URL}/movie/${item.movieId}?language=${lang}`;
      const data = await fetchFromTMDB(url);
      return { ...item.toObject(), movieDetails: data };
    })
  );

  res.status(200).json(withDetails);
};

// GET /api/v1/watchlater/:id
export const getWatchLaterById = async (req, res) => {
  const item = await WatchLater.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error("Watch Later not found");
  }
  res.status(200).json(item);
};

// GET /api/v1/watchlater/byUser/:userId
export const getUserWatchLaters = async (req, res) => {
  const items = await WatchLater.find({ user: req.params.userId });
  res.status(200).json(items);
};

// GET /api/v1/watchlater/byType/:userId?type=movie&lang=en&page=1&count=20
export const getUserWatchLatersByType = async (req, res) => {
  const { userId } = req.params;
  const user = req.user._id;
  const { type, lang = "en", count = 20, page = 1 } = req.query;
  const mediaType = type === "movie" ? "movie" : "tv";

  const allItems = await WatchLater.find({ user: user, type });
  const withDetails = await Promise.all(
    allItems.map(async (item) => {
      const url = `${TMDB_API_URL}/${mediaType}/${item.movieId}?language=${lang}`;
      const data = await fetchFromTMDB(url);
      return { ...item.toObject(), movieDetails: data };
    })
  );

  const totalPages = Math.ceil(withDetails.length / count);
  const paginated = withDetails.slice((page - 1) * count, page * count);

  res.status(200).json({ content: paginated, totalPages });
};

// POST /api/v1/watchlater
export const addWatchLater = async (req, res) => {
  const { movieId, type } = req.body;
  const user = req.user._id;

  if (!user || !movieId || !type) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const exists = await WatchLater.findOne({ user, movieId });
  if (exists) {
    return res.status(400).json({
      message: "This item is already in your watch later list",
      error: "AlreadyExists",
    });
  }

  const created = await WatchLater.create({ user, movieId, type });
  return res
    .status(201)
    .json({ message: "Watch later added successfully!", item: created });
};

// DELETE /api/v1/watchlater/seen?userId=xxx&movieId=yyy
export const deleteWatchLaterByUserAndMovie = async (req, res) => {
  const { userId, movieId } = req.query;

  const item = await WatchLater.findOne({ user: userId, movieId });
  if (item) {
    await item.deleteOne();
  }
  res.status(200).json({ message: "Deleted if existed" });
};

// DELETE /api/v1/watchlater/:id
export const deleteWatchLater = async (req, res) => {
  const { id } = req.params;
  const item = await WatchLater.findById(id);
  if (!item) {
    res.status(404);
    throw new Error("Watch Later Not Found");
  }
  await item.deleteOne();
  res.status(200).json({ message: "Watch later deleted successfully!" });
};
