const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    userAvatar: { type: String, default: "" }, // YENİ: Profil resmi linki
    title: { type: String, required: true },
    category: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String },
    imageUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", ReviewSchema);
