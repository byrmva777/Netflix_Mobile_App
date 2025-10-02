import mongoose from "mongoose";

const ratingSchema = mongoose.Schema({
  comment: {
    type: String,
    required: true,
  },
  ratingCount: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
}, { timestamps: true });

export const Rating = mongoose.model("Rating", ratingSchema);
