import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [username, setUsername] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState(user?.avatar || "");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const updateData = { username, email, avatar };
      if (password) updateData.password = password;
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/users/${user._id}`,
        updateData
      );
      localStorage.setItem("user", JSON.stringify(res.data));
      alert("Profil başarıyla güncellendi!");
      window.location.href = "/";
    } catch (err) {
      alert("Hata: Resim boyutu çok büyük olabilir veya sunucu hatası.");
      console.error(err);
    }
  };

  if (!user)
    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
          color: "var(--text-main)",
        }}
      >
        Lütfen önce giriş yapın.
      </h2>
    );

  return (
    <div
      style={{ maxWidth: "500px", margin: "50px auto" }}
      className="review-card"
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "var(--text-heading)",
        }}
      >
        ⚙️ Profil Ayarları
      </h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <img
          src={
            avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="Profil Önizleme"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid var(--accent)",
            marginBottom: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          }}
        />
        <label
          style={{
            background: "var(--accent)",
            color: "white",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "600",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            transition: "all 0.2s",
          }}
        >
          Fotoğraf Seç (PNG/JPG)
          <input
            type="file"
            accept="image/png, image/jpeg, image/jpg"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
        </label>
      </div>
      <form
        onSubmit={handleUpdate}
        style={{
          padding: 0,
          border: "none",
          boxShadow: "none",
          background: "transparent",
        }}
      >
        <label
          style={{
            color: "var(--text-main)",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Kullanıcı Adı
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <label
          style={{
            color: "var(--text-main)",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          E-posta Adresi
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label
          style={{
            color: "var(--text-main)",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Yeni Şifre (Değiştirmeyecekseniz boş bırakın)
        </label>
        <input
          type="password"
          placeholder="Yeni şifrenizi girin..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button type="submit" className="btn-warning" style={{ flex: 1 }}>
            Bilgilerimi Kaydet
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/")}
          >
            İptal
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;
