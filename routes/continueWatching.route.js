// routes/continueWatching.route.js
import express from "express";
import {
  getAllContinueWatching,
  getContinueWatchingById,
  getContinueWatchingByUserIdAndFilmId,
  getUserContinueWatching,
  getUserContinueWatchingByType,
  addContinueWatching,
  deleteContinueWatching,
} from "../controllers/continueWatching.controller.js";

const router = express.Router();

router.get("/allContinueWatching", getAllContinueWatching);
router.get("/:id", getContinueWatchingById);
router.get(
  "/usersContinueWatching/:userId",
  getContinueWatchingByUserIdAndFilmId
);
router.get("/byUser/:userId", getUserContinueWatching);
router.get("/byType/:userId", getUserContinueWatchingByType);
router.post("/newContinueWatching", addContinueWatching);
router.delete("/:id", deleteContinueWatching);

export default router;
