require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Rotaları içe aktar
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const reviewRoutes = require("./routes/reviews");

const app = express();

// Middleware (Resim yüklemeleri için 50mb sınır eklendi)
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Veritabanı Bağlantısı (Artık .env dosyasından çekiyor)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Bağlantısı Başarılı!"))
  .catch((err) => console.log("MongoDB Hata:", err));

// Rotaları kullan
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/reviews", reviewRoutes);

// Sunucuyu Başlat (Artık .env dosyasından çekiyor)
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda çalışıyor.`);
});
