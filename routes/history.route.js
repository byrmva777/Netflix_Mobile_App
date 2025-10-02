import express from "express";
import {
  getAllHistory,
  getHistoryById,
  getUserHistory,
  getUserHistoryByType,
  addHistory,
  deleteHistory,
} from "../controllers/history.controller.js";

const router = express.Router();

router.get("/allHistory", getAllHistory);
router.get("/:id", getHistoryById);
router.get("/byUser/:userId", getUserHistory);
router.get("/byType/:userId", getUserHistoryByType);
router.post("/newHistory", addHistory);
router.delete("/:id", deleteHistory);

export default router;