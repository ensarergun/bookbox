const express = require("express");
const Review = require("../models/Review");
const router = express.Router();

// Ekleme (Create)
router.post("/", async (req, res) => {
  try {
    const newReview = new Review(req.body);
    const review = await newReview.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Okuma (Read) - EN YENİLER EN ÜSTTE
router.get("/", async (req, res) => {
  try {
    // .sort({ createdAt: -1 }) kodu verileri tarihe göre ters sıralar
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Düzenleme (Update)
router.put("/:id", async (req, res) => {
  try {
    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true } // Güncellenmiş veriyi geri döndürür
    );
    res.status(200).json(updatedReview);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Silme (Delete)
router.delete("/:id", async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.status(200).json("İnceleme silindi");
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
