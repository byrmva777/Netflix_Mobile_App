import express from "express";
import {
  getAllFavourites,
  getFavouriteById,
  getUserFavourites,
  getUserFavouritesByType,
  toggleFavorite,
  deleteFavouriteById,
} from "../controllers/favorite.controller.js";

const router = express.Router();

router.get("/allFavourites", getAllFavourites);
router.get("/:id", getFavouriteById);
router.get("/byUser/:userId", getUserFavourites);
router.get("/byType/:userId", getUserFavouritesByType);
router.post("/newFavorite", toggleFavorite);
router.delete("/:id", deleteFavouriteById);

export default router;
