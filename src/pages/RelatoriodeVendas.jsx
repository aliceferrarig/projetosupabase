import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { supabase } from "../lib/supabase";
import { Toaster, toast } from "react-hot-toast";

export default function Relatorios() {
  const [vendas, setVendas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buscarRelatorioVendas();
  }, []);

  const buscarRelatorioVendas = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("vendas")
        .select(`id, valor_total, created_at, clientes ( nome )`)
        .order("created_at", { ascending: false });
      if (error) throw error;
      setVendas(data);
    } catch (error) {
      toast.error("Erro ao carregar dados do relatório.");
    } finally {
      setLoading(false);
    }
  };

  const totalAcumulado = vendas.reduce(
    (acc, v) => acc + parseFloat(v.valor_total),
    0,
  );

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
          <div className="no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" }}>
            <div>
              <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.2em", color: "#b74d7f", textTransform: "uppercase", opacity: 0.7, marginBottom: "6px" }}>
                Análise
              </p>
              <h1 style={{ fontSize: "22px", fontWeight: 600, color: "#3d1025", letterSpacing: "-0.3px", margin: 0 }}>
                Relatórios
              </h1>
              <p style={{ fontSize: "13px", color: "#c8a0b4", marginTop: "4px" }}>
                Histórico detalhado de vendas realizadas
              </p>
            </div>
            <button
              onClick={() => window.print()}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "#b74d7f",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "10px 18px",
                fontSize: "13px",
                fontWeight: 500,
                fontFamily: "'Outfit', sans-serif",
                cursor: "pointer",
                transition: "background 0.15s",
                letterSpacing: "0.01em",
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#a03d6e"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#b74d7f"}
            >
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Imprimir Relatório
            </button>
          </div>

          {/* Tabela */}
          <div style={{ background: "#fff", borderRadius: "14px", border: "1px solid #f0dae7", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #f0dae7" }}>
                  {["Data e Hora", "Cliente", "Valor da Venda"].map((col, i) => (
                    <th
                      key={col}
                      style={{
                        padding: "14px 20px",
                        fontSize: "9px",
                        fontWeight: 600,
                        color: "#c8a0b4",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        textAlign: i === 2 ? "right" : "left",
                        background: "#fdf7fa",
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="3" style={{ padding: "40px", textAlign: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", color: "#c8a0b4", fontSize: "13px" }}>
                        <div style={{
                          width: "14px", height: "14px",
                          border: "2px solid #f0dae7",
                          borderTop: "2px solid #b74d7f",
                          borderRadius: "50%",
                          animation: "spin 0.8s linear infinite",
                        }} />
                        Carregando dados...
                      </div>
                    </td>
                  </tr>
                ) : vendas.length === 0 ? (
                  <tr>
                    <td colSpan="3" style={{ padding: "40px", textAlign: "center", fontSize: "13px", color: "#c8a0b4" }}>
                      Nenhuma venda encontrada no período.
                    </td>
                  </tr>
                ) : (
                  vendas.map((venda, idx) => (
                    <tr
                      key={venda.id}
                      style={{
                        borderBottom: idx < vendas.length - 1 ? "1px solid #fdf0f6" : "none",
                        transition: "background 0.12s",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#fdf7fa"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                    >
                      <td style={{ padding: "14px 20px", fontSize: "13px", color: "#c8a0b4", whiteSpace: "nowrap" }}>
                        {new Date(venda.created_at).toLocaleString("pt-BR")}
                      </td>
                      <td style={{ padding: "14px 20px", fontSize: "13px", fontWeight: 500, color: "#3d1025", whiteSpace: "nowrap" }}>
                        {venda.clientes?.nome || "Cliente não identificado"}
                      </td>
                      <td style={{ padding: "14px 20px", fontSize: "13px", fontWeight: 600, color: "#2d7a5a", textAlign: "right", whiteSpace: "nowrap" }}>
                        {parseFloat(venda.valor_total).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Total acumulado */}
          {!loading && vendas.length > 0 && (
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "16px" }}>
              <div style={{
                background: "#fff",
                borderRadius: "14px",
                border: "1px solid #f0dae7",
                borderLeft: "3px solid #4caf85",
                padding: "18px 24px",
                textAlign: "right",
                minWidth: "220px",
              }}>
                <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.18em", color: "#c8a0b4", textTransform: "uppercase", marginBottom: "6px" }}>
                  Total acumulado
                </p>
                <p style={{ fontSize: "22px", fontWeight: 600, color: "#2d7a5a", letterSpacing: "-0.4px", margin: 0 }}>
                  {totalAcumulado.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                </p>
              </div>
            </div>
          )}
        </main>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes spin { to { transform: rotate(360deg); } }
          @media print {
            .no-print, aside { display: none !important; }
            main { margin: 0 !important; padding: 0 !important; width: 100% !important; }
            body { background: white !important; }
          }
        ` }} />
      </div>
    </>
  );
}