import { Favorite } from "../models/favorite.model.js";
import { WatchLater } from "../models/watchLater.model.js";

export async function checkFavourite(user, movieId) {
  if (!user) return false;
  const fav = await Favorite.findOne({ user, movieId });
  return !!fav;
}

export async function checkWatchLater(user, movieId) {
  if (!user) return false;
  const watch = await WatchLater.findOne({ user, movieId });
  return !!watch;
}
