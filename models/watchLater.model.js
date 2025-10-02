import mongoose from "mongoose";

const watchLaterSchema = mongoose.Schema(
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
  },
  { timestamps: true }
);

export const WatchLater = mongoose.model("WatchLater", watchLaterSchema);
