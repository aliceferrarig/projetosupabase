import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { supabase } from "../lib/supabase";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";

export default function Vendas() {
  const [clientes, setClientes] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [clienteSelecionado, setClienteSelecionado] = useState("");
  const [produtoSelecionado, setProdutoSelecionado] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [carrinho, setCarrinho] = useState([]);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    buscarDadosGerais();
  }, []);

  const buscarDadosGerais = async () => {
    try {
      const { data: dadosClientes, error: erroClientes } = await supabase
        .from("clientes").select("*").order("nome", { ascending: true });
      if (erroClientes) throw erroClientes;
      setClientes(dadosClientes);
      const { data: dadosProdutos, error: erroProdutos } = await supabase
        .from("produtos").select("*").order("nome", { ascending: true });
      if (erroProdutos) throw erroProdutos;
      setProdutos(dadosProdutos);
    } catch (error) {
      toast.error("Erro ao carregar clientes e produtos.");
    }
  };

  const handleAdicionarAoCarrinho = (e) => {
    e.preventDefault();
    if (!produtoSelecionado || quantidade <= 0) {
      toast.error("Selecione um produto e uma quantidade válida.");
      return;
    }
    const produtoInfo = produtos.find((p) => p.id.toString() === produtoSelecionado);
    if (!produtoInfo) return;
    const precoNumber = parseFloat(produtoInfo.preco);
    const qtdNumber = parseInt(quantidade);
    setCarrinho([...carrinho, {
      produto_id: produtoInfo.id,
      nome: produtoInfo.nome,
      quantidade: qtdNumber,
      preco_unitario: precoNumber,
      subtotal: precoNumber * qtdNumber,
      idTemporario: Date.now(),
    }]);
    setProdutoSelecionado("");
    setQuantidade(1);
  };

  const handleRemoverDoCarrinho = (idTemp) => {
    setCarrinho(carrinho.filter((item) => item.idTemporario !== idTemp));
  };

  const valorTotalVenda = carrinho.reduce((total, item) => total + item.subtotal, 0);

  const handleFinalizarVenda = async () => {
    if (!clienteSelecionado) { toast.error("Por favor, selecione um cliente."); return; }
    if (carrinho.length === 0) { toast.error("Adicione pelo menos um produto ao carrinho."); return; }
    setSalvando(true);
    try {
      const { data: vendaCadastrada, error: erroVenda } = await supabase
        .from("vendas")
        .insert([{ cliente_id: clienteSelecionado, valor_total: valorTotalVenda }])
        .select().single();
      if (erroVenda) throw erroVenda;

      const itensParaSalvar = carrinho.map((item) => ({
        venda_id: vendaCadastrada.id,
        produto_id: item.produto_id,
        quantidade: item.quantidade,
        preco_unitario: item.preco_unitario,
        subtotal: item.subtotal,
      }));
      const { error: erroItens } = await supabase.from("itens_venda").insert(itensParaSalvar);
      if (erroItens) throw erroItens;

      await Swal.fire({
        title: "Venda Finalizada!",
        text: `Venda de ${valorTotalVenda.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} salva com sucesso.`,
        icon: "success",
        confirmButtonColor: "#b74d7f",
      });

      setClienteSelecionado("");
      setCarrinho([]);
    } catch (error) {
      toast.error("Ocorreu um erro ao salvar a venda.");
    } finally {
      setSalvando(false);
    }
  };

  const inputStyle = {
    width: "100%",
    border: "1px solid #f0dae7",
    borderRadius: "10px",
    padding: "10px 14px",
    fontSize: "13px",
    color: "#3d1025",
    fontFamily: "'Outfit', sans-serif",
    outline: "none",
    background: "#fff",
    transition: "border 0.15s, box-shadow 0.15s",
    boxSizing: "border-box",
    appearance: "none",
    WebkitAppearance: "none",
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

  const cardStyle = {
    background: "#fff",
    borderRadius: "14px",
    border: "1px solid #f0dae7",
    padding: "24px",
  };

  const stepBadge = (n) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "22px",
    height: "22px",
    borderRadius: "6px",
    background: "rgba(183,77,127,0.1)",
    color: "#b74d7f",
    fontSize: "10px",
    fontWeight: 600,
    flexShrink: 0,
  });

  const onFocus = (e) => { e.target.style.border = "1px solid #b74d7f"; e.target.style.boxShadow = "0 0 0 3px rgba(183,77,127,0.08)"; };
  const onBlur  = (e) => { e.target.style.border = "1px solid #f0dae7"; e.target.style.boxShadow = "none"; };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet" />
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
          <div style={{ marginBottom: "32px" }}>
            <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.2em", color: "#b74d7f", textTransform: "uppercase", opacity: 0.7, marginBottom: "6px" }}>
              PDV
            </p>
            <h1 style={{ fontSize: "22px", fontWeight: 600, color: "#3d1025", letterSpacing: "-0.3px", margin: 0 }}>
              Frente de Caixa
            </h1>
            <p style={{ fontSize: "13px", color: "#c8a0b4", marginTop: "4px" }}>
              Ponto de Venda
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", alignItems: "start" }}>

            {/* Coluna esquerda — 2/3 */}
            <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: "14px" }}>

              {/* Cliente */}
              <div style={cardStyle}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <span style={stepBadge()}>01</span>
                  <h2 style={{ fontSize: "14px", fontWeight: 600, color: "#3d1025", margin: 0 }}>Selecione o Cliente</h2>
                </div>
                <div style={{ position: "relative" }}>
                  <select
                    style={inputStyle}
                    value={clienteSelecionado}
                    onChange={(e) => setClienteSelecionado(e.target.value)}
                    onFocus={onFocus}
                    onBlur={onBlur}
                  >
                    <option value="">— Escolha um cliente —</option>
                    {clientes.map((c) => (
                      <option key={c.id} value={c.id}>{c.nome}</option>
                    ))}
                  </select>
                  <svg style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#c8a0b4" }} width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Produto */}
              <div style={cardStyle}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <span style={stepBadge()}>02</span>
                  <h2 style={{ fontSize: "14px", fontWeight: 600, color: "#3d1025", margin: 0 }}>Adicionar Produto</h2>
                </div>
                <form onSubmit={handleAdicionarAoCarrinho} style={{ display: "flex", alignItems: "flex-end", gap: "12px" }}>
                  <div style={{ flex: 1 }}>
                    <label style={labelStyle}>Produto</label>
                    <div style={{ position: "relative" }}>
                      <select
                        style={inputStyle}
                        value={produtoSelecionado}
                        onChange={(e) => setProdutoSelecionado(e.target.value)}
                        onFocus={onFocus}
                        onBlur={onBlur}
                      >
                        <option value="">— Escolha —</option>
                        {produtos.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.nome} — {parseFloat(p.preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                          </option>
                        ))}
                      </select>
                      <svg style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#c8a0b4" }} width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  <div style={{ width: "88px" }}>
                    <label style={labelStyle}>Qtd.</label>
                    <input
                      type="number"
                      min="1"
                      style={inputStyle}
                      value={quantidade}
                      onChange={(e) => setQuantidade(e.target.value)}
                      onFocus={onFocus}
                      onBlur={onBlur}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                      background: "#b74d7f",
                      color: "#fff",
                      border: "none",
                      borderRadius: "10px",
                      padding: "10px 16px",
                      fontSize: "13px",
                      fontWeight: 500,
                      fontFamily: "'Outfit', sans-serif",
                      cursor: "pointer",
                      transition: "background 0.15s",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#a03d6e"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "#b74d7f"}
                  >
                    <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Adicionar
                  </button>
                </form>
              </div>
            </div>

            {/* Carrinho */}
            <div style={{ ...cardStyle, display: "flex", flexDirection: "column", minHeight: "400px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px", paddingBottom: "14px", borderBottom: "1px solid #f0dae7" }}>
                <h2 style={{ fontSize: "14px", fontWeight: 600, color: "#3d1025", margin: 0 }}>Carrinho</h2>
                {carrinho.length > 0 && (
                  <span style={{
                    background: "rgba(183,77,127,0.1)",
                    color: "#b74d7f",
                    fontSize: "10px",
                    fontWeight: 600,
                    padding: "3px 10px",
                    borderRadius: "20px",
                  }}>
                    {carrinho.length} {carrinho.length === 1 ? "item" : "itens"}
                  </span>
                )}
              </div>

              <div style={{ flex: 1, overflowY: "auto", marginBottom: "16px", minHeight: "180px" }}>
                {carrinho.length === 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: "8px", color: "#c8a0b4" }}>
                    <svg width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p style={{ fontSize: "13px" }}>O carrinho está vazio.</p>
                  </div>
                ) : (
                  <ul style={{ display: "flex", flexDirection: "column", gap: "8px", listStyle: "none", padding: 0, margin: 0 }}>
                    {carrinho.map((item) => (
                      <li
                        key={item.idTemporario}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          background: "#fdf7fa",
                          border: "1px solid #f0dae7",
                          borderRadius: "10px",
                          padding: "10px 12px",
                        }}
                      >
                        <div>
                          <p style={{ fontSize: "13px", fontWeight: 500, color: "#3d1025", margin: 0 }}>{item.nome}</p>
                          <p style={{ fontSize: "11px", color: "#c8a0b4", margin: "2px 0 0" }}>
                            {item.quantidade}x {item.preco_unitario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                          </p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span style={{ fontSize: "13px", fontWeight: 600, color: "#7a2a50" }}>
                            {item.subtotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                          </span>
                          <button
                            onClick={() => handleRemoverDoCarrinho(item.idTemporario)}
                            style={{ background: "none", border: "none", cursor: "pointer", color: "#e07a9a", padding: "2px", transition: "color 0.15s" }}
                            onMouseEnter={(e) => e.currentTarget.style.color = "#b74d7f"}
                            onMouseLeave={(e) => e.currentTarget.style.color = "#e07a9a"}
                          >
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div style={{ borderTop: "1px solid #f0dae7", paddingTop: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <span style={{ fontSize: "12px", color: "#c8a0b4", fontWeight: 500 }}>Total da Venda</span>
                  <span style={{ fontSize: "20px", fontWeight: 600, color: "#2d7a5a", letterSpacing: "-0.3px" }}>
                    {valorTotalVenda.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </span>
                </div>
                <button
                  onClick={handleFinalizarVenda}
                  disabled={salvando || carrinho.length === 0}
                  style={{
                    width: "100%",
                    background: salvando || carrinho.length === 0 ? "#f0dae7" : "#4caf85",
                    color: salvando || carrinho.length === 0 ? "#c8a0b4" : "#fff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "13px",
                    fontSize: "13px",
                    fontWeight: 500,
                    fontFamily: "'Outfit', sans-serif",
                    cursor: salvando || carrinho.length === 0 ? "not-allowed" : "pointer",
                    transition: "background 0.15s",
                    letterSpacing: "0.01em",
                  }}
                  onMouseEnter={(e) => { if (!salvando && carrinho.length > 0) e.currentTarget.style.background = "#3a9a72"; }}
                  onMouseLeave={(e) => { if (!salvando && carrinho.length > 0) e.currentTarget.style.background = "#4caf85"; }}
                >
                  {salvando ? "Salvando Venda..." : "✓ Finalizar Venda"}
                </button>
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}