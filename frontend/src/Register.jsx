import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
        username,
        email,
        password,
      });
      alert("Kayıt başarılı! Şimdi giriş yapabilirsiniz.");
      navigate("/login");
    } catch (err) {
      alert("Kayıt sırasında hata oluştu!");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
      }}
    >
      <div
        className="review-card"
        style={{ width: "100%", maxWidth: "400px", textAlign: "center" }}
      >
        <Link to="/" style={{ display: "inline-block", marginBottom: "20px" }}>
          <img
            src="/logo.png"
            alt="BookBox Logo"
            className="site-logo-img"
            style={{ height: "80px" }}
          />
        </Link>
        <h2 style={{ marginBottom: "20px" }}>Kayıt Ol</h2>
        <form
          onSubmit={handleRegister}
          style={{
            padding: 0,
            border: "none",
            boxShadow: "none",
            background: "transparent",
          }}
        >
          <input
            type="text"
            placeholder="Kullanıcı Adı"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="E-posta"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Şifre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" style={{ width: "100%" }}>
            Kayıt Ol
          </button>
        </form>
        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          Zaten hesabın var mı?{" "}
          <Link
            to="/login"
            style={{
              color: "var(--accent)",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            Giriş Yap
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
