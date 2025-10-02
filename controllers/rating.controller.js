import { Rating } from "../models/rating.model.js";
import { User } from "../models/user.model.js";

// Get all ratings
export const getAllRatings = async (req, res) => {
  try {
    const ratings = await Rating.find().populate(
      "user",
      "username email image"
    );
    res.status(200).json({ Ratings: ratings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get rating by ID
export const getRatingById = async (req, res) => {
  try {
    const { id } = req.params;
    const rating = await Rating.findById(id).populate(
      "user",
      "username email image"
    );

    if (!rating) {
      return res
        .status(404)
        .json({ message: `Rating Not Found This Id ${id}` });
    }

    res.status(200).json({ Ratings: rating });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user ratings by userId param (public)
export const getUserRatings = async (req, res) => {
  try {
    const { userId } = req.params;
    const ratings = await Rating.find({ user: userId }).populate(
      "user",
      "username email image"
    );
    res.status(200).json({ Ratings: ratings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add rating
export const addRating = async (req, res) => {
  try {
    const { comment, ratingCount } = req.body;
    const userId = req.user._id;

    const rating = new Rating({
      comment,
      ratingCount,
      user: userId,
    });

    const savedRating = await rating.save();

    // User modeline rating ekle
    await User.findByIdAndUpdate(userId, {
      $push: { ratings: savedRating._id },
    });

    res
      .status(200)
      .json({ message: "Rating Added Successfully", rating: savedRating });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete rating by ID
export const deleteRatingById = async (req, res) => {
  try {
    const { id } = req.params;

    const rating = await Rating.findById(id);
    if (!rating) {
      return res
        .status(404)
        .json({ message: `Rating Not Found This Id ${id}` });
    }

    await Rating.findByIdAndDelete(id);

    // User modelinden sil
    await User.findByIdAndUpdate(rating.user, {
      $pull: { ratings: rating._id },
    });

    res.status(200).json({ message: "Rating Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update rating
export const updateRating = async (req, res) => {
  try {
    const { id } = req.params;
    const { comment, ratingCount } = req.body;

    const rating = await Rating.findById(id);
    if (!rating) {
      return res
        .status(404)
        .json({ message: `Rating Not Found This Id ${id}` });
    }

    rating.comment = comment;
    rating.ratingCount = ratingCount;

    await rating.save();
    res.status(200).json({ message: "Rating Updated Successfully", rating });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get average rating
export const getRatingAverage = async (req, res) => {
  try {
    const result = await Rating.aggregate([
      {
        $group: {
          _id: null,
          average: { $avg: "$ratingCount" },
        },
      },
    ]);

    const average = result[0]?.average || 0;
    res.status(200).json({ Average: average });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
