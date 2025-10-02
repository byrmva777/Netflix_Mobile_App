import express from "express";
import {
  getAllStatistics,
  getStatisticsById,
  getUserStatistics,
  getUserAllStatistics,
  getStatistics,
  addStatistics,
  deleteStatistics,
} from "../controllers/statistics.controller.js";

const router = express.Router();

router.get("/fullStatistics", getAllStatistics);
router.get("/byUser/:userId", getUserStatistics);
router.get("/userStatistics/:userId", getUserAllStatistics);
router.get("/allStatistics", getStatistics);
router.post("/newStatistics", addStatistics);
router.get("/:id", getStatisticsById);
router.delete("/:id", deleteStatistics);

export default router;