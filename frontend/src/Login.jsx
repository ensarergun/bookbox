import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        { email, password }
      );
      localStorage.setItem("user", JSON.stringify(res.data));
      window.location.href = "/";
    } catch (err) {
      alert("Giriş bilgileri hatalı!");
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
        <h2 style={{ marginBottom: "20px" }}>Giriş Yap</h2>
        <form
          onSubmit={handleLogin}
          style={{
            padding: 0,
            border: "none",
            boxShadow: "none",
            background: "transparent",
          }}
        >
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
            Giriş Yap
          </button>
        </form>
        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          Hesabın yok mu?{" "}
          <Link
            to="/register"
            style={{
              color: "var(--accent)",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            Kayıt Ol
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
