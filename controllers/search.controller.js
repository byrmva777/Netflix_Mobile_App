import { User } from "../models/user.model.js";
import { fetchFromTMDB } from "../services/tmdb.service.js";
import {
  checkFavourite,
  checkWatchLater,
} from "../services/userMovie.service.js";

export async function searchPerson(req, res) {
  const { query } = req.params;
  const { lang } = req.query;
  const language = lang || "en-US";

  try {
    const response = await fetchFromTMDB(
      `https://api.themoviedb.org/3/search/person?query=${query}&include_adult=false&language=${language}&page=1`
    );

    if (response.results.length === 0) {
      return res.status(404).send(null);
    }

    res.status(200).json({ success: true, content: response.results });
  } catch (error) {
    console.log("Error in searchPerson controller: ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function searchMovie(req, res) {
  const { query } = req.params;
  const { lang, userId } = req.query;
  const language = lang || "en-US";
  const perPage = 10;

  try {
    const response = await fetchFromTMDB(
      `https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=${language}&page=1`
    );

    if (response.results.length === 0) {
      return res.status(404).send(null);
    }

    const results = await Promise.all(
      response.results.slice(0, perPage).map(async (movie) => {
        const isFavourite = await checkFavourite(userId, movie.id);
        const isWatchLater = await checkWatchLater(userId, movie.id);
        return {
          ...movie,
          isFavourite,
          isWatchLater,
        };
      })
    );

    res.status(200).json({ success: true, content: results });
  } catch (error) {
    console.log("Error in searchMovie controller: ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function searchTv(req, res) {
  const { query } = req.params;
  const { lang, userId } = req.query;
  const language = lang || "en-US";
  const perPage = 10;

  try {
    const response = await fetchFromTMDB(
      `https://api.themoviedb.org/3/search/tv?query=${query}&include_adult=false&language=${language}&page=1`
    );

    if (response.results.length === 0) {
      return res.status(404).send(null);
    }

    const results = await Promise.all(
      response.results.slice(0, perPage).map(async (tv) => {
        const isFavourite = await checkFavourite(userId, tv.id);
        const isWatchLater = await checkWatchLater(userId, tv.id);
        return {
          ...tv,
          isFavourite,
          isWatchLater,
        };
      })
    );

    res.json({ success: true, content: results });
  } catch (error) {
    console.log("Error in searchTv controller: ", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function getSearchHistory(req, res) {
  try {
    res.status(200).json({ success: true, content: req.user.searchHistory });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function removeItemFromSearchHistory(req, res) {
  let { id } = req.params;

  id = parseInt(id);

  try {
    await User.findByIdAndUpdate(req.user._id, {
      $pull: {
        searchHistory: { id: id },
      },
    });

    res
      .status(200)
      .json({ success: true, message: "Item removed from search history" });
  } catch (error) {
    console.log(
      "Error in removeItemFromSearchHistory controller: ",
      error.message
    );
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}
