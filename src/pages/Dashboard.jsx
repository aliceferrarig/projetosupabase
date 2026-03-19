import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import { Toaster, toast } from "react-hot-toast";

export default function Dashboard() {
  const { user } = useAuth();
  const [resumo, setResumo] = useState({
    totalVendas: 0,
    qtdVendas: 0,
    qtdClientes: 0,
    qtdProdutos: 0,
    valorEstoque: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarDadosResumo();
  }, []);

  const carregarDadosResumo = async () => {
    try {
      setLoading(true);

      const { data: vendas, error: erroVendas } = await supabase
        .from("vendas")
        .select("valor_total");
      if (erroVendas) throw erroVendas;
      const totalFinanceiro = vendas.reduce(
        (acc, v) => acc + parseFloat(v.valor_total),
        0,
      );

      const { count: contagemClientes } = await supabase
        .from("clientes")
        .select("*", { count: "exact", head: true });

      const { data: produtos, error: erroProdutos } = await supabase
        .from("produtos")
        .select("preco, estoque");
      if (erroProdutos) throw erroProdutos;

      const totalEstoque = produtos.reduce(
        (acc, p) => acc + parseFloat(p.preco || 0) * (p.estoque || 0),
        0,
      );

      setResumo({
        totalVendas: totalFinanceiro,
        qtdVendas: vendas.length,
        qtdClientes: contagemClientes || 0,
        qtdProdutos: produtos.length,
        valorEstoque: totalEstoque,
      });
    } catch (error) {
      console.error("Erro ao carregar resumo:", error.message);
      toast.error("Erro ao atualizar indicadores.");
    } finally {
      setLoading(false);
    }
  };

  const secao1 = [
    {
      label: "Itens no Catálogo",
      valor: `${resumo.qtdProdutos} produtos`,
      accent: "#b74d7f",
      iconBg: "rgba(183,77,127,0.08)",
      icon: (
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#b74d7f" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      label: "Valor em Estoque",
      valor: resumo.valorEstoque.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
      accent: "#9c6e82",
      iconBg: "rgba(156,110,130,0.08)",
      icon: (
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#9c6e82" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
        </svg>
      ),
    },
    {
      label: "Clientes Cadastrados",
      valor: `${resumo.qtdClientes} pessoas`,
      accent: "#c8607a",
      iconBg: "rgba(200,96,122,0.08)",
      icon: (
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#c8607a" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const cardStyle = (accent) => ({
    background: "#fff",
    borderRadius: "14px",
    border: "1px solid #f0dae7",
    borderLeft: `3px solid ${accent}`,
    padding: "22px 20px",
  });

  const sectionLabelStyle = {
    fontSize: "9px",
    fontWeight: 600,
    letterSpacing: "0.18em",
    color: "#c8a0b4",
    textTransform: "uppercase",
    marginBottom: "14px",
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <div style={{ display: "flex", minHeight: "100vh", background: "#fdf7fa", fontFamily: "'Outfit', sans-serif" }}>
        <Sidebar />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#fff",
              color: "#3d1025",
              border: "1px solid #f0dae7",
              fontFamily: "'Outfit', sans-serif",
              fontSize: "13px",
              borderRadius: "10px",
            },
          }}
        />

        <main style={{ flex: 1, padding: "40px 36px" }}>

          {/* Header */}
          <div style={{ marginBottom: "36px" }}>
            <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.2em", color: "#b74d7f", textTransform: "uppercase", opacity: 0.7, marginBottom: "6px" }}>
              Visão Geral
            </p>
            <h1 style={{ fontSize: "22px", fontWeight: 600, color: "#3d1025", letterSpacing: "-0.3px", margin: 0 }}>
              Painel de Controle
            </h1>
            <p style={{ fontSize: "13px", color: "#c8a0b4", marginTop: "5px" }}>
              Bem-vindo(a) de volta,{" "}
              <span style={{ fontWeight: 500, color: "#b74d7f" }}>{user?.email}</span>
            </p>
          </div>

          {loading ? (
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#c8a0b4", fontSize: "13px" }}>
              <div style={{
                width: "14px", height: "14px",
                border: "2px solid #f0dae7",
                borderTop: "2px solid #b74d7f",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }} />
              Atualizando indicadores...
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>

              {/* Inventário e Base */}
              <div>
                <p style={sectionLabelStyle}>Inventário e Base</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                  {secao1.map((card) => (
                    <div key={card.label} style={cardStyle(card.accent)}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
                        <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.15em", color: "#c8a0b4", textTransform: "uppercase" }}>
                          {card.label}
                        </p>
                        <div style={{
                          width: "30px", height: "30px",
                          borderRadius: "8px",
                          background: card.iconBg,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          flexShrink: 0,
                        }}>
                          {card.icon}
                        </div>
                      </div>
                      <p style={{ fontSize: "20px", fontWeight: 600, color: "#3d1025", letterSpacing: "-0.3px" }}>
                        {card.valor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desempenho de Vendas */}
              <div>
                <p style={sectionLabelStyle}>Desempenho de Vendas</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px" }}>

                  {/* Faturamento */}
                  <div style={{ ...cardStyle("#4caf85"), position: "relative", overflow: "hidden" }}>
                    <div style={{
                      position: "absolute", top: "-20px", right: "-20px",
                      width: "80px", height: "80px",
                      borderRadius: "50%",
                      background: "rgba(76,175,133,0.06)",
                      pointerEvents: "none",
                    }} />
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
                      <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.15em", color: "#c8a0b4", textTransform: "uppercase" }}>
                        Faturamento Total
                      </p>
                      <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: "rgba(76,175,133,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#4caf85" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                    <p style={{ fontSize: "26px", fontWeight: 600, color: "#2d7a5a", letterSpacing: "-0.5px" }}>
                      {resumo.totalVendas.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </p>
                  </div>

                  {/* Volume */}
                  <div style={cardStyle("#b74d7f")}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
                      <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.15em", color: "#c8a0b4", textTransform: "uppercase" }}>
                        Volume de Vendas
                      </p>
                      <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: "rgba(183,77,127,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#b74d7f" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </div>
                    </div>
                    <p style={{ fontSize: "26px", fontWeight: 600, color: "#3d1025", letterSpacing: "-0.5px" }}>
                      {resumo.qtdVendas}
                    </p>
                    <p style={{ fontSize: "12px", color: "#c8a0b4", marginTop: "4px" }}>
                      transações registradas
                    </p>
                  </div>

                </div>
              </div>

            </div>
          )}
        </main>

        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </>
  );
}