import { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate, Navigate } from "react-router-dom"; // Navigate EKLENDİ
import Register from "./Register";
import Login from "./Login";
import Home from "./Home";
import Profile from "./Profile";
import "./App.css";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "system");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") {
      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      root.setAttribute("data-theme", systemPrefersDark ? "dark" : "light");
    } else {
      root.setAttribute("data-theme", theme);
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // ÇIKIŞ YAPINCA GİRİŞ EKRANINA YÖNLENDİRİYORUZ
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // --- KORUMALI ROTA (GÜVENLİK GÖREVLİSİ) ---
  // Eğer kullanıcı giriş yapmamışsa onu zorla /login sayfasına atar.
  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <div>
      <nav className="glass-nav">
        <Link to="/" className="logo">
          <img src="/logo.png" alt="BookBox Logo" className="site-logo-img" />
        </Link>

        <div style={{ display: "flex", alignItems: "center" }}>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="theme-selector"
          >
            <option value="light">☀️ Açık</option>
            <option value="dark">🌙 Koyu</option>
            <option value="system">💻 Sistem</option>
          </select>

          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <img
                src={
                  user.avatar ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="avatar"
                style={{
                  width: "35px",
                  height: "35px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid var(--accent)",
                }}
              />
              <span style={{ fontWeight: "500", letterSpacing: "0.5px" }}>
                Hoş geldin,{" "}
                <strong style={{ color: "var(--accent)" }}>
                  {user.username}
                </strong>
              </span>

              <button
                onClick={() => navigate("/profile")}
                className="btn-profile"
              >
                👤 Profil
              </button>
              <button onClick={handleLogout} className="btn-danger">
                Çıkış Yap
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/register">Kayıt Ol</Link>
              <Link to="/login" className="login-btn">
                Giriş Yap
              </Link>
            </div>
          )}
        </div>
      </nav>

      <div className="container">
        <Routes>
          {/* SADECE GİRİŞ YAPANLARIN GÖREBİLECEĞİ SAYFALAR (Korumalı) */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* GİRİŞ YAPANLARIN GÖRMESİNE GEREK OLMAYAN SAYFALAR */}
          {/* Eğer kullanıcı zaten giriş yaptıysa, login/register sayfalarına gitmeye çalışırsa onu ana sayfaya atarız */}
          <Route
            path="/register"
            element={user ? <Navigate to="/" /> : <Register />}
          />
          <Route
            path="/login"
            element={user ? <Navigate to="/" /> : <Login />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
