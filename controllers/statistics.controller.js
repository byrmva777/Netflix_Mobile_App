import { Statistics } from "../models/statistics.model.js";

const TMDB_API_URL = process.env.TMDB_API_URL;

export const getAllStatistics = async (req, res) => {
  const statistics = await Statistics.find().populate("user");
  res.status(200).json(statistics);
};

export const getStatisticsById = async (req, res) => {
  const item = await Statistics.findById(req.params.id);
  if (!item) {
    res.status(404).json({ message: "Statistics not found" });
  }
  res.status(200).json(item);
};

export const getUserStatistics = async (req, res) => {
  const items = await Statistics.find({ user: req.params.userId });
  res.status(200).json(items);
};

export const getUserAllStatistics = async (req, res) => {
  const user = req.user._id;
  const { days = 30 } = req.query;

  const now = new Date();
  const targetDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  const movieStatistics = await Statistics.countDocuments({
    user: user,
    type: "movie",
    createdAt: { $gt: targetDate },
  });

  const tvShowStatistics = await Statistics.countDocuments({
    user: user,
    type: "tv",
    createdAt: { $gt: targetDate },
  });

  const actorStatistics = await Statistics.countDocuments({
    user: user,
    type: "actor",
    createdAt: { $gt: targetDate },
  });

  res.status(200).json({ movieStatistics, tvShowStatistics, actorStatistics });
};

export const getStatistics = async (req, res) => {
  const { days = 30 } = req.query;
  const user = req.user._id;

  const now = new Date();
  const targetDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  const movieStatistics = await Statistics.countDocuments({
    type: "movie",
    createdAt: { $gt: targetDate },
  });

  const tvShowStatistics = await Statistics.countDocuments({
    type: "tv",
    createdAt: { $gt: targetDate },
  });

  const actorStatistics = await Statistics.countDocuments({
    type: "actor",
    createdAt: { $gt: targetDate },
  });

  res.status(200).json({ movieStatistics, tvShowStatistics, actorStatistics });
};

export const addStatistics = async (req, res) => {
  const { type, filmId } = req.body;
  const user = req.user._id;

  if (!user || !filmId || !type) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const exists = await Statistics.findOne({ user, filmId });

  if (exists) {
    exists.createdAt = new Date();
    await exists.save();

    return res.status(200).json({
      message: "This item's created at updated successfully!",
      error: "AlreadyExists",
    });
  }

  const created = await Statistics.create({ user, filmId, type });
  return res
    .status(201)
    .json({ message: "Statistics added successfully!", item: created });
};

export const deleteStatistics = async (req, res) => {
  const { id } = req.params;
  const item = await Statistics.findById(id);

  if (!item) {
    res.status(404).json({ message: "Statistics Not Found" });
  }

  await item.deleteOne();
  res.status(200).json({ message: "Statistics deleted successfully!" });
};
