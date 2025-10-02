import express from "express";
import {
  getAllRatings,
  getRatingById,
  getUserRatings,
  addRating,
  deleteRatingById,
  updateRating,
  getRatingAverage,
} from "../controllers/rating.controller.js";

const router = express.Router();

router.get("/allRatings", getAllRatings);
router.get("/ratingAverage", getRatingAverage);
router.get("/userRatings/:userId", getUserRatings);
router.get("/:id", getRatingById);

router.post("/newRating", addRating);
router.put("/:id", updateRating);
router.delete("/:id", deleteRatingById);

export default router;
