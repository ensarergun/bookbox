import { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [reviews, setReviews] = useState([]);
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/reviews`
        );
        setReviews(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchReviews();
  }, []);

  useEffect(() => {
    if (title.length < 3 || imageUrl) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    const delayDebounceFn = setTimeout(async () => {
      try {
        const res = await axios.get(
          `https://openlibrary.org/search.json?q=${title}&limit=5`
        );
        const books = res.data.docs || [];
        const formattedResults = books
          .map((book) => ({
            id: book.key,
            title: book.title,
            author: book.author_name ? book.author_name[0] : "Bilinmeyen Yazar",
            image: book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
              : "",
          }))
          .filter((book) => book.image !== "");
        setSearchResults(formattedResults);
      } catch (error) {
        console.error("Kitap araması başarısız oldu:", error);
      }
      setIsSearching(false);
    }, 600);
    return () => clearTimeout(delayDebounceFn);
  }, [title, imageUrl]);

  const handleSelectBook = (book) => {
    setTitle(book.title);
    setImageUrl(book.image);
    setSearchResults([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return alert("Lütfen bir yıldız puanı verin!");
    try {
      const currentUser = JSON.parse(localStorage.getItem("user"));
      const reviewData = {
        userId: currentUser ? currentUser.username : "Misafir",
        userAvatar:
          currentUser?.avatar ||
          "https://cdn-icons-png.flaticon.com/512/149/149071.png",
        title,
        category: "Kitap",
        rating,
        comment,
        imageUrl,
      };

      if (editingId) {
        const res = await axios.put(
          `${import.meta.env.VITE_API_URL}/api/reviews/${editingId}`,
          reviewData
        );
        setReviews(reviews.map((r) => (r._id === editingId ? res.data : r)));
        setEditingId(null);
      } else {
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/reviews`,
          reviewData
        );
        setReviews([res.data, ...reviews]);
      }
      setTitle("");
      setRating(0);
      setComment("");
      setImageUrl("");
      setSearchResults([]);
      setHover(0);
    } catch (err) {
      alert("İşlem sırasında hata oluştu");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/reviews/${id}`);
      setReviews(reviews.filter((r) => r._id !== id));
    } catch (err) {
      alert("Silinirken hata oluştu");
    }
  };

  const handleEditClick = (review) => {
    setEditingId(review._id);
    setTitle(review.title);
    setRating(review.rating);
    setComment(review.comment);
    setImageUrl(review.imageUrl || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <h2>
        {editingId ? "✏️ İncelemeyi Düzenle" : "📚 Kitap İncelemesi Ekle"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="autocomplete-wrapper">
          <input
            type="text"
            placeholder="Kitap Adı (Örn: Simyacı, 1984)"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setImageUrl("");
            }}
            required
          />
          {isSearching && (
            <div
              style={{
                position: "absolute",
                right: "15px",
                top: "15px",
                fontSize: "14px",
                color: "gray",
              }}
            >
              Aranıyor...
            </div>
          )}
          {searchResults.length > 0 && (
            <div className="autocomplete-dropdown">
              {searchResults.map((book) => (
                <div
                  key={book.id}
                  className="autocomplete-item"
                  onClick={() => handleSelectBook(book)}
                >
                  <img
                    src={book.image}
                    alt="afiş"
                    className="autocomplete-thumb"
                  />
                  <div>
                    <strong
                      style={{ display: "block", color: "var(--text-heading)" }}
                    >
                      {book.title}
                    </strong>
                    <span style={{ fontSize: "12px", color: "gray" }}>
                      {book.author}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {imageUrl && (
          <div className="selected-poster-preview">
            <img
              src={imageUrl}
              alt="Seçilen Afiş"
              style={{ width: "50px", borderRadius: "4px" }}
            />
            <span style={{ color: "green", fontWeight: "bold" }}>
              ✓ Kitap kapağı bulundu
            </span>
            <button
              type="button"
              onClick={() => setImageUrl("")}
              style={{
                marginLeft: "auto",
                background: "none",
                color: "red",
                padding: "0",
                cursor: "pointer",
                border: "none",
              }}
            >
              İptal
            </button>
          </div>
        )}
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              type="button"
              key={star}
              className={`star-btn ${star <= (hover || rating) ? "on" : "off"}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(rating)}
            >
              ★
            </button>
          ))}
        </div>
        <textarea
          placeholder="Kitap hakkındaki düşünceleriniz..."
          rows="4"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        ></textarea>
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button type="submit" className={editingId ? "btn-warning" : ""}>
            {editingId ? "Güncelle" : "İncelemeyi Yayınla"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setEditingId(null);
                setTitle("");
                setRating(0);
                setComment("");
                setImageUrl("");
                setSearchResults([]);
              }}
            >
              İptal Et
            </button>
          )}
        </div>
      </form>
      <hr />
      <h2>📋 Son İncelemeler</h2>
      {reviews.length === 0 ? <p>Henüz hiç inceleme yok.</p> : null}
      {reviews.map((r) => (
        <div key={r._id} className="review-card">
          <div className="review-content">
            {r.imageUrl && (
              <img src={r.imageUrl} alt="afiş" className="review-poster" />
            )}
            <div className="review-details">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <h3 style={{ margin: "0" }}>
                  {r.title}{" "}
                  <span style={{ color: "var(--star-on)", fontSize: "16px" }}>
                    {"★".repeat(r.rating)}
                  </span>
                </h3>
                <span className="badge">{r.category}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  margin: "10px 0 15px 0",
                }}
              >
                <img
                  src={
                    r.userAvatar ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="kullanici"
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1px solid var(--glass-border)",
                  }}
                />
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-main)",
                    margin: 0,
                  }}
                >
                  İnceleyen:{" "}
                  <strong style={{ color: "var(--text-heading)" }}>
                    {r.userId}
                  </strong>
                </p>
              </div>
              <p style={{ lineHeight: "1.6" }}>{r.comment}</p>
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button
                  onClick={() => handleEditClick(r)}
                  className="btn-warning"
                  style={{ padding: "6px 12px", fontSize: "14px" }}
                >
                  Düzenle
                </button>
                <button
                  onClick={() => handleDelete(r._id)}
                  className="btn-danger"
                  style={{ padding: "6px 12px", fontSize: "14px" }}
                >
                  Sil
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
