import { History } from "../models/history.model.js";
import { fetchFromTMDB } from "../services/tmdb.service.js";

const TMDB_API_URL = process.env.TMDB_API_URL;

export const getAllHistory = async (req, res) => {
  const lang = req.query.lang || "en";
  const watchLaters = await History.find().populate("user");

  const withDetails = await Promise.all(
    watchLaters.map(async (item) => {
      const url = `${TMDB_API_URL}/movie/${item.movieId}?language=${lang}`;
      const data = await fetchFromTMDB(url);
      return { ...item.toObject(), movieDetails: data };
    })
  );

  res.status(200).json(withDetails);
};

export const getHistoryById = async (req, res) => {
  const item = await History.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error("History not found");
  }
  res.status(200).json(item);
};

export const getUserHistory = async (req, res) => {
  const items = await History.find({ user: req.params.userId });
  res.status(200).json(items);
};

export const getUserHistoryByType = async (req, res) => {
  const { userId } = req.params;
  const user = req.user._id;
  const { type, lang = "en", count = 20, page = 1 } = req.query;
  const mediaType = type === "movie" ? "movie" : "tv";

  const allItems = await History.find({ user: user, type }).sort({ date: -1 });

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

export const addHistory = async (req, res) => {
  const { movieId, type } = req.body;
  const user = req.user._id;

  if (!user || !movieId || !type) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const exists = await History.findOne({ user, movieId });
  if (exists) {
    exists.date = Date.now();
    await exists.save();

    return res.status(200).json({
      message: "This item is already in your watch later list",
      error: "AlreadyExists",
    });
  }

  const created = await History.create({ user, movieId, type });
  return res
    .status(201)
    .json({ message: "Watch later added successfully!", item: created });
};

export const deleteHistory = async (req, res) => {
  const { id } = req.params;
  const item = await History.findById(id);
  if (!item) {
    res.status(404);
    throw new Error("History Not Found");
  }
  await item.deleteOne();
  res.status(200).json({ message: "History deleted successfully!" });
};
