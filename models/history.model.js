import mongoose from "mongoose";

const historySchema = mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
    },
    movieId: {
      type: Number,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const History = mongoose.model("History", historySchema);
