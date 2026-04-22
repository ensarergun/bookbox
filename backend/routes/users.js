const express = require("express");
const User = require("../models/User");
const router = express.Router();

router.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true } // BU ÇOK ÖNEMLİ: Güncellenmiş veriyi geri döndürür
    );
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
