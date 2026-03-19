import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login, user, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to="/" replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message || "E-mail ou senha inválidos.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    width: "100%",
    border: "1px solid #f0dae7",
    borderRadius: "10px",
    padding: "11px 14px",
    fontSize: "13px",
    color: "#3d1025",
    fontFamily: "'Outfit', sans-serif",
    outline: "none",
    background: "#fff",
    transition: "border 0.15s, box-shadow 0.15s",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontSize: "9px",
    fontWeight: 600,
    color: "#c8a0b4",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    marginBottom: "6px",
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fdf7fa 0%, #f7eaf2 50%, #fdf0f6 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        fontFamily: "'Outfit', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}>

        {/* Blobs decorativos */}
        <div style={{
          position: "absolute", top: "-100px", right: "-100px",
          width: "350px", height: "350px",
          background: "radial-gradient(circle, rgba(183,77,127,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "-100px", left: "-100px",
          width: "350px", height: "350px",
          background: "radial-gradient(circle, rgba(200,96,122,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ width: "100%", maxWidth: "360px", position: "relative" }}>

          {/* Card */}
          <div style={{
            background: "#fff",
            borderRadius: "18px",
            border: "1px solid #f0dae7",
            padding: "36px 32px",
            boxShadow: "0 20px 60px rgba(183,77,127,0.1)",
          }}>

            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <div style={{
                width: "44px", height: "44px",
                borderRadius: "12px",
                background: "#b74d7f",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "16px",
              }}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
              <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.2em", color: "#b74d7f", textTransform: "uppercase", opacity: 0.7, marginBottom: "6px" }}>
                Acesso ao sistema
              </p>
              <h1 style={{ fontSize: "20px", fontWeight: 600, color: "#3d1025", letterSpacing: "-0.3px", margin: 0 }}>
                Bem-vindo(a)
              </h1>
              <p style={{ fontSize: "13px", color: "#c8a0b4", marginTop: "5px" }}>
                Entre com suas credenciais para continuar
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

                {/* Erro */}
                {error && (
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "rgba(220,80,80,0.06)",
                    border: "1px solid rgba(220,80,80,0.2)",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    fontSize: "13px",
                    color: "#c0404a",
                  }}>
                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20" style={{ flexShrink: 0 }}>
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </div>
                )}

                {/* E-mail */}
                <div>
                  <label style={labelStyle}>E-mail</label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.border = "1px solid #b74d7f"; e.target.style.boxShadow = "0 0 0 3px rgba(183,77,127,0.08)"; }}
                    onBlur={(e) => { e.target.style.border = "1px solid #f0dae7"; e.target.style.boxShadow = "none"; }}
                  />
                </div>

                {/* Senha */}
                <div>
                  <label style={labelStyle}>Senha</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.border = "1px solid #b74d7f"; e.target.style.boxShadow = "0 0 0 3px rgba(183,77,127,0.08)"; }}
                    onBlur={(e) => { e.target.style.border = "1px solid #f0dae7"; e.target.style.boxShadow = "none"; }}
                  />
                </div>

                {/* Botão */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    width: "100%",
                    marginTop: "4px",
                    background: isSubmitting ? "#c8a0b4" : "#b74d7f",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "12px",
                    fontSize: "13px",
                    fontWeight: 500,
                    fontFamily: "'Outfit', sans-serif",
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    transition: "background 0.15s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    letterSpacing: "0.01em",
                  }}
                  onMouseEnter={(e) => { if (!isSubmitting) e.currentTarget.style.background = "#a03d6e"; }}
                  onMouseLeave={(e) => { if (!isSubmitting) e.currentTarget.style.background = "#b74d7f"; }}
                >
                  {isSubmitting ? (
                    <>
                      <div style={{
                        width: "13px", height: "13px",
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTop: "2px solid #fff",
                        borderRadius: "50%",
                        animation: "spin 0.8s linear infinite",
                      }} />
                      Entrando...
                    </>
                  ) : (
                    "Entrar"
                  )}
                </button>

              </div>
            </form>
          </div>

          {/* Rodapé discreto */}
          <p style={{ textAlign: "center", fontSize: "11px", color: "#c8a0b4", marginTop: "20px" }}>
            Meu Sistema © {new Date().getFullYear()}
          </p>
        </div>

        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </>
  );
}