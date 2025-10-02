import { Favorite } from "../models/favorite.model.js";
import { fetchFromTMDB } from "../services/tmdb.service.js";

const TMDB_API_URL = process.env.TMDB_API_URL;

export const getAllFavourites = async (req, res) => {
  try {
    const favourites = await Favorite.find().populate("user");

    const results = await Promise.all(
      favourites.map(async (fav) => {
        const movieDetails = await fetchFromTMDB(
          `${TMDB_API_URL}/movie/${fav.movieId}?language=${
            req.query.lang || "en"
          }`
        );

        return {
          ...fav.toObject(),
          movieDetails,
        };
      })
    );

    res.status(200).json(results);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching favourites", error: err.message });
  }
};

export const getFavouriteById = async (req, res) => {
  try {
    const fav = await Favorite.findById(req.params.id).populate("user");
    if (!fav) return res.status(404).json({ message: "Favourite not found" });

    res.status(200).json(fav);
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
};

export const getUserFavourites = async (req, res) => {
  try {
    const favs = await Favorite.find({ user: req.params.userId });
    res.status(200).json(favs);
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
};

export const getUserFavouritesByType = async (req, res) => {
  try {
    const { userId } = req.params;
    const { type, lang = "en", count = 20, page = 1 } = req.query;
    const user = req.user._id;

    const allFavs = await Favorite.find({ user, type });
    const mediaType = type === "movie" ? "movie" : "tv";

    const results = await Promise.all(
      allFavs.map(async (fav) => {
        const movieDetails = await fetchFromTMDB(
          `${TMDB_API_URL}/${mediaType}/${fav.movieId}?language=${lang}`
        );

        return {
          ...fav.toObject(),
          movieDetails,
        };
      })
    );

    const totalPages = Math.ceil(results.length / count);
    const start = (page - 1) * count;
    const content = results.slice(start, start + parseInt(count));
    console.log("Content: ", content);
    res.status(200).json({ content, totalPages });
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
};

export const toggleFavorite = async (req, res) => {
  try {
    const { movieId, type } = req.body;
    const userId = req.user._id;

    if (!userId || !movieId || !type) {
      return res
        .status(400)
        .json({ message: "Invalid request body", error: "Required" });
    }

    const existing = await Favorite.findOne({ user: userId, movieId });

    if (existing) {
      await Favorite.findByIdAndDelete(existing._id);
      return res
        .status(200)
        .json({ message: "Favourite deleted successfully!" });
    }

    const newFav = new Favorite({
      type,
      movieId,
      user: userId,
    });

    await newFav.save();

    res.status(200).json({ message: "Favourite added successfully!" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error toggling favourite", error: err.message });
  }
};

export const deleteFavouriteById = async (req, res) => {
  try {
    const { id } = req.params;
    const fav = await Favorite.findById(id);
    if (!fav) {
      return res.status(404).json({ message: "Favourite not found" });
    }

    await fav.deleteOne();
    res.status(200).json({ message: "Favourite deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
};
