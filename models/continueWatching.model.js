import mongoose from "mongoose";

const continueWatchingSchema = new mongoose.Schema(
  {
    filmId: { type: Number, required: true },
    type: { type: String, required: true },
    percent: { type: Number, default: 0 },
    lastWatchedTime: { type: Number, required: false },
    lastWatchedDate: { type: Date, default: Date.now },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const ContinueWatching = mongoose.model("ContinueWatching",continueWatchingSchema);
