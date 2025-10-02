import express from "express";
import {
  getAllWatchLaters,
  getWatchLaterById,
  getUserWatchLaters,
  getUserWatchLatersByType,
  addWatchLater,
  deleteWatchLaterByUserAndMovie,
  deleteWatchLater,
} from "../controllers/watchLater.controller.js";

const router = express.Router();

router.get("/allWatchLaters", getAllWatchLaters);
router.get("/:id", getWatchLaterById);
router.get("/byUser/:userId", getUserWatchLaters);
router.get("/byType/:userId", getUserWatchLatersByType);
router.post("/newWatchLater", addWatchLater);
router.delete("/seen", deleteWatchLaterByUserAndMovie);
router.delete("/:id", deleteWatchLater);

export default router;