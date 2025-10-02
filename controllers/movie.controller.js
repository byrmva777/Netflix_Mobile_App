import { fetchFromTMDB } from "../services/tmdb.service.js";
import {
  checkFavourite,
  checkWatchLater,
} from "../services/userMovie.service.js";

// export async function getTrendingMovie(req, res) {
// 	try {
// 		const data = await fetchFromTMDB("https://api.themoviedb.org/3/trending/movie/day?language=en-US");

// 		res.json({ success: true, content: data.results.slice(0, 10) });
// 	} catch (error) {
// 		res.status(500).json({ success: false, message: "Internal Server Error" });
// 	}
// }

export async function getAllMovies(req, res) {
  const { page } = req.params || 1;
  const { lang, count, userId } = req.query;

  const perPage = count || 20;
  const pageNumber = parseInt(page) || 1;
  const language = lang || "en-US";

  try {
    const data = await fetchFromTMDB(
      `https://api.themoviedb.org/3/discover/movie?language=${language}&page=${pageNumber}`
    );

    const results = await Promise.all(
      data.results.slice(0, perPage).map(async (movie) => {
        const isFavourite = await checkFavourite(userId, movie.id);
        const isWatchLater = await checkWatchLater(userId, movie.id);
        return {
          ...movie,
          isFavourite,
          isWatchLater,
        };
      })
    );

    res.json({
      success: true,
      page: pageNumber,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      movies: results,
    });
  } catch (error) {
    console.error("Error in getAllMovies:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

// export async function getAllMovies(req, res) {
//   const { page } = req.params || 1;
//   const { lang,count } = req.query;

//   const perPage = count || 20;
//   const pageNumber = parseInt(page) || 1;
//   const language = lang || "en-US";

//   try {
//     const data = await fetchFromTMDB(
//       `https://api.themoviedb.org/3/discover/movie?language=${language}&page=${pageNumber}`
//     );

//     res.json({
//       success: true,
//       page: pageNumber,
//       totalPages: data.total_pages,
//       totalResults: data.total_results,
//       movies: data.results.slice(0, perPage),
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// }

export async function getTrendingMovies(req, res) {
  const { page } = req.params || 1;
  const { lang, count, userId } = req.query;

  const perPage = count || 10;
  const language = lang || "en-US";

  try {
    const data = await fetchFromTMDB(
      `https://api.themoviedb.org/3/trending/movie/day?language=${language}&page=${page}`
    );

    const results = await Promise.all(
      data.results.slice(0, perPage).map(async (movie) => {
        const isFavourite = await checkFavourite(userId, movie.id);
        const isWatchLater = await checkWatchLater(userId, movie.id);
        return {
          ...movie,
          isFavourite,
          isWatchLater,
        };
      })
    );

    res.json({
      success: true,
      page: page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      movies: results,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function getMovieTrailers(req, res) {
  const { id } = req.params;
  const { lang } = req.query;
  const language = lang || "en-US";

  try {
    const data = await fetchFromTMDB(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=${language}`
    );
    res.json({ success: true, trailers: data.results });
  } catch (error) {
    if (error.message.includes("404")) {
      return res.status(404).send(null);
    }

    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function getMovieDetails(req, res) {
  const { id } = req.params;
  const { lang } = req.query;
  const language = lang || "en-US";

  try {
    const data = await fetchFromTMDB(
      `https://api.themoviedb.org/3/movie/${id}?language=${language}`
    );
    res.status(200).json({ success: true, content: data });
  } catch (error) {
    if (error.message.includes("404")) {
      return res.status(404).send(null);
    }

    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function getSimilarMovies(req, res) {
  const { id } = req.params;
  const { lang, count, userId } = req.query;

  const language = lang || "en-US";
  const perPage = count || 20;

  try {
    const data = await fetchFromTMDB(
      `https://api.themoviedb.org/3/movie/${id}/similar?language=${language}&page=1`
    );

    const results = await Promise.all(
      data.results.slice(0, perPage).map(async (movie) => {
        const isFavourite = await checkFavourite(userId, movie.id);
        const isWatchLater = await checkWatchLater(userId, movie.id);
        return {
          ...movie,
          isFavourite,
          isWatchLater,
        };
      })
    );
    res.status(200).json({ success: true, similar: results });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

// export async function getMoviesByCategory(req, res) {
//   const { category } = req.params;
//   try {
//     const data = await fetchFromTMDB(
//       `https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`
//     );
//     res.status(200).json({ success: true, content: data.results });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// }

export async function getMoviesByCategory(req, res) {
  const { category, page, lang, userId } = req.query;

  const perPage = 20;
  const language = lang || "en-US";

  const pageNumber = parseInt(page) || 1;

  try {
    const data = await fetchFromTMDB(
      `https://api.themoviedb.org/3/movie/${category}?language=${language}&page=${pageNumber}`
    );

    const results = await Promise.all(
      data.results.slice(0, perPage).map(async (movie) => {
        const isFavourite = await checkFavourite(userId, movie.id);
        const isWatchLater = await checkWatchLater(userId, movie.id);
        return {
          ...movie,
          isFavourite,
          isWatchLater,
        };
      })
    );

    res.json({
      success: true,
      page: pageNumber,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      movies: results,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

export async function getMovieGenres(req, res) {
  const { lang } = req.query;
  const language = lang || "en-US";

  try {
    const movieGenres = await fetchFromTMDB(
      `https://api.themoviedb.org/3/genre/movie/list?language=${language}`
    );
    res.status(200).json({ success: true, genres: movieGenres.genres });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}

// export async function getMoviesByGenreName(req, res) {
//   const { genreName } = req.params;

//   try {
//     const genresData = await fetchFromTMDB(
//       "https://api.themoviedb.org/3/genre/movie/list?language=en-US"
//     );
//     const genres = genresData.genres;

//     const genre = genres.find(
//       (g) => g.name.toLowerCase() === genreName.toLowerCase()
//     );

//     if (!genre) {
//       return res
//         .status(404)
//         .json({ success: false, message: `Genre '${genreName}' not found` });
//     }

//     const moviesData = await fetchFromTMDB(
//       `https://api.themoviedb.org/3/discover/movie?with_genres=${genre.id}&language=en-US&page=1`
//     );

//     res
//       .status(200)
//       .json({ success: true, genre: genre.name, movies: moviesData.results });
//   } catch (error) {
//     console.error("Error fetching movies by genre:", error.message);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// }

export async function getMoviesByGenreName(req, res) {
  const { genreName, page, lang,userId } = req.query;
  const perPage = 20;
  const language = lang || "en-US";

  const pageNumber = parseInt(page) || 1;

  if (!genreName) {
    return res
      .status(400)
      .json({ success: false, message: "Genre name is required" });
  }

  try {
    const genresData = await fetchFromTMDB(
      `https://api.themoviedb.org/3/genre/movie/list?language=${language}`
    );
    const genres = genresData.genres;

    const genre = genres.find(
      (g) => g.name.toLowerCase() === genreName.toLowerCase()
    );

    if (!genre) {
      return res
        .status(404)
        .json({ success: false, message: `Genre '${genreName}' not found` });
    }

    const moviesData = await fetchFromTMDB(
      `https://api.themoviedb.org/3/discover/movie?with_genres=${genre.id}&language=${language}&page=${pageNumber}`
    );

    const results = await Promise.all(
      moviesData.results.slice(0, perPage).map(async (movie) => {
        const isFavourite = await checkFavourite(userId, movie.id);
        const isWatchLater = await checkWatchLater(userId, movie.id);
        return {
          ...movie,
          isFavourite,
          isWatchLater,
        };
      })
    );

    res.status(200).json({
      success: true,
      genre: genre.name,
      page: pageNumber,
      totalPages: moviesData.total_pages,
      totalResults: moviesData.total_results,
      movies: results,
    });
  } catch (error) {
    console.error("Error fetching movies by genre:", error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}
