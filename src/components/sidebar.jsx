import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSair = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      navigate("/login");
    } catch (error) {
      console.error("Erro ao tentar sair:", error.message);
    }
  };

  const menuItems = [
    {
      label: "Início",
      path: "/",
      icon: (
        <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      label: "Produtos",
      path: "/produtos",
      icon: (
        <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      label: "Clientes",
      path: "/clientes",
      icon: (
        <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      label: "Vendas",
      path: "/vendas",
      icon: (
        <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      label: "Relatórios",
      path: "/relatorios",
      icon: (
        <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <aside
        style={{
          width: "220px",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#fdf7fa",
          borderRight: "1px solid #f0dae7",
          fontFamily: "'Outfit', sans-serif",
          position: "relative",
        }}
      >
        {/* Logo */}
        <div style={{
          padding: "28px 20px 22px",
          borderBottom: "1px solid #f0dae7",
        }}>
          <p style={{
            fontSize: "9px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            color: "#b74d7f",
            textTransform: "uppercase",
            marginBottom: "12px",
            opacity: 0.7,
          }}>
            Dashboard
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px",
              borderRadius: "10px",
              background: "#b74d7f",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span style={{
              fontSize: "15px",
              fontWeight: 500,
              color: "#3d1025",
              letterSpacing: "-0.2px",
            }}>
              Meu Sistema
            </span>
          </div>
        </div>

        {/* Label da seção */}
        <p style={{
          fontSize: "9px",
          fontWeight: 600,
          letterSpacing: "0.18em",
          color: "#c8a0b4",
          textTransform: "uppercase",
          padding: "18px 20px 8px",
        }}>
          Menu
        </p>

        {/* Nav */}
        <nav style={{
          flex: 1,
          padding: "0 10px",
          display: "flex",
          flexDirection: "column",
          gap: "2px",
        }}>
          {menuItems.map(({ label, path, icon }) => {
            const ativo = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "11px",
                  padding: "9px 12px",
                  borderRadius: "10px",
                  fontSize: "13px",
                  fontWeight: ativo ? 500 : 400,
                  color: ativo ? "#b74d7f" : "#9c6e82",
                  background: ativo ? "#fce8f2" : "transparent",
                  borderLeft: `2px solid ${ativo ? "#b74d7f" : "transparent"}`,
                  transition: "all 0.15s ease",
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => {
                  if (!ativo) {
                    e.currentTarget.style.color = "#7a2a50";
                    e.currentTarget.style.background = "#fdf0f6";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!ativo) {
                    e.currentTarget.style.color = "#9c6e82";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {icon}
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Divider */}
        <div style={{
          height: "1px",
          background: "#f0dae7",
          margin: "10px 14px",
        }} />

        {/* Logout */}
        <div style={{ padding: "10px 10px 24px" }}>
          <button
            onClick={handleSair}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: "11px",
              padding: "9px 12px",
              borderRadius: "10px",
              fontSize: "13px",
              fontWeight: 400,
              color: "#c8a0b4",
              background: "transparent",
              border: "none",
              fontFamily: "'Outfit', sans-serif",
              cursor: "pointer",
              transition: "all 0.15s ease",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#b74d7f";
              e.currentTarget.style.background = "#fce8f2";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#c8a0b4";
              e.currentTarget.style.background = "transparent";
            }}
          >
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sair do sistema
          </button>
        </div>
      </aside>
    </>
  );
}