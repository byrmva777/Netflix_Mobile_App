import mongoose from "mongoose";

const statisticsSchema = mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
    },
    filmCount: {
      type: Number,
      required: true,
      default: 1,
    },
    filmId: {
      type: Number,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export const Statistics = mongoose.model("Statistics", statisticsSchema);
