import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { supabase } from "../lib/supabase";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [termoBusca, setTermoBusca] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [clienteEditandoId, setClienteEditandoId] = useState(null);
  const [novoCliente, setNovoCliente] = useState({
    nome: "",
    email: "",
    telefone: "",
  });

  useEffect(() => {
    buscarClientes();
  }, []);

  const buscarClientes = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("clientes")
        .select("*")
        .order("nome", { ascending: true });
      if (error) throw error;
      setClientes(data);
    } catch (error) {
      toast.error("Erro ao carregar a lista de clientes.");
    } finally {
      setLoading(false);
    }
  };

  const handleAbrirModalNovo = () => {
    setClienteEditandoId(null);
    setNovoCliente({ nome: "", email: "", telefone: "" });
    setIsModalOpen(true);
  };

  const handleAbrirModalEditar = (cliente) => {
    setClienteEditandoId(cliente.id);
    setNovoCliente({
      nome: cliente.nome,
      email: cliente.email || "",
      telefone: cliente.telefone || "",
    });
    setIsModalOpen(true);
  };

  const handleSalvarCliente = async (e) => {
    e.preventDefault();
    setSalvando(true);
    try {
      const dados = {
        nome: novoCliente.nome,
        email: novoCliente.email,
        telefone: novoCliente.telefone,
      };
      if (clienteEditandoId) {
        const { error } = await supabase
          .from("clientes")
          .update(dados)
          .eq("id", clienteEditandoId);
        if (error) throw error;
        toast.success("Cliente atualizado com sucesso!");
      } else {
        const { error } = await supabase.from("clientes").insert([dados]);
        if (error) throw error;
        toast.success("Novo cliente cadastrado!");
      }
      setIsModalOpen(false);
      buscarClientes();
    } catch (error) {
      toast.error("Ocorreu um erro ao salvar o cliente.");
    } finally {
      setSalvando(false);
    }
  };

  const handleExcluirCliente = async (id) => {
    const result = await Swal.fire({
      title: "Tem certeza?",
      text: "Essa ação não poderá ser desfeita!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#b74d7f",
      cancelButtonColor: "#c8a0b4",
      confirmButtonText: "Sim, excluir!",
      cancelButtonText: "Cancelar",
    });
    if (!result.isConfirmed) return;
    try {
      const { error } = await supabase.from("clientes").delete().eq("id", id);
      if (error) throw error;
      toast.success("Cliente excluído com sucesso!");
      buscarClientes();
    } catch (error) {
      toast.error("Erro ao tentar excluir o cliente.");
    }
  };

  const clientesFiltrados = clientes.filter((c) =>
    c.nome.toLowerCase().includes(termoBusca.toLowerCase()),
  );

  const inputStyle = {
    width: "100%",
    border: "1px solid #f0dae7",
    borderRadius: "10px",
    padding: "10px 14px",
    fontSize: "13px",
    color: "#3d1025",
    fontFamily: "'Outfit', sans-serif",
    outline: "none",
    transition: "border 0.15s, box-shadow 0.15s",
    background: "#fff",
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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" }}>
            <div>
              <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.2em", color: "#b74d7f", textTransform: "uppercase", opacity: 0.7, marginBottom: "6px" }}>
                Cadastro
              </p>
              <h1 style={{ fontSize: "22px", fontWeight: 600, color: "#3d1025", letterSpacing: "-0.3px", margin: 0 }}>
                Clientes
              </h1>
              <p style={{ fontSize: "13px", color: "#c8a0b4", marginTop: "4px" }}>
                Cadastre, edite e remova clientes
              </p>
            </div>
            <button
              onClick={handleAbrirModalNovo}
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Novo Cliente
            </button>
          </div>

          {/* Busca */}
          <div style={{ marginBottom: "20px" }}>
            <div style={{ position: "relative", maxWidth: "380px" }}>
              <svg
                style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#c8a0b4" }}
                width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Pesquisar pelo nome..."
                style={{ ...inputStyle, paddingLeft: "36px" }}
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
                onFocus={(e) => { e.target.style.border = "1px solid #b74d7f"; e.target.style.boxShadow = "0 0 0 3px rgba(183,77,127,0.08)"; }}
                onBlur={(e) => { e.target.style.border = "1px solid #f0dae7"; e.target.style.boxShadow = "none"; }}
              />
            </div>
          </div>

          {/* Tabela */}
          <div style={{ background: "#fff", borderRadius: "14px", border: "1px solid #f0dae7", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #f0dae7" }}>
                  {["Nome", "E-mail", "Telefone", "Ações"].map((col, i) => (
                    <th
                      key={col}
                      style={{
                        padding: "14px 20px",
                        fontSize: "9px",
                        fontWeight: 600,
                        color: "#c8a0b4",
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        textAlign: i === 3 ? "right" : "left",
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
                    <td colSpan="4" style={{ padding: "40px", textAlign: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", color: "#c8a0b4", fontSize: "13px" }}>
                        <div style={{
                          width: "14px", height: "14px",
                          border: "2px solid #f0dae7",
                          borderTop: "2px solid #b74d7f",
                          borderRadius: "50%",
                          animation: "spin 0.8s linear infinite",
                        }} />
                        Carregando clientes...
                      </div>
                    </td>
                  </tr>
                ) : clientesFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ padding: "40px", textAlign: "center", fontSize: "13px", color: "#c8a0b4" }}>
                      {termoBusca ? "Nenhum cliente encontrado." : "Nenhum cliente cadastrado no momento."}
                    </td>
                  </tr>
                ) : (
                  clientesFiltrados.map((cliente, idx) => (
                    <tr
                      key={cliente.id}
                      style={{
                        borderBottom: idx < clientesFiltrados.length - 1 ? "1px solid #fdf0f6" : "none",
                        transition: "background 0.12s",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#fdf7fa"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                    >
                      <td style={{ padding: "14px 20px", fontSize: "13px", fontWeight: 500, color: "#3d1025", whiteSpace: "nowrap" }}>
                        {cliente.nome}
                      </td>
                      <td style={{ padding: "14px 20px", fontSize: "13px", color: "#c8a0b4", whiteSpace: "nowrap" }}>
                        {cliente.email || "—"}
                      </td>
                      <td style={{ padding: "14px 20px", fontSize: "13px", color: "#c8a0b4", whiteSpace: "nowrap" }}>
                        {cliente.telefone || "—"}
                      </td>
                      <td style={{ padding: "14px 20px", textAlign: "right", whiteSpace: "nowrap" }}>
                        <button
                          onClick={() => handleAbrirModalEditar(cliente)}
                          style={{ fontSize: "13px", fontWeight: 500, color: "#b74d7f", background: "none", border: "none", cursor: "pointer", marginRight: "16px", fontFamily: "'Outfit', sans-serif", transition: "color 0.15s" }}
                          onMouseEnter={(e) => e.currentTarget.style.color = "#7a2a50"}
                          onMouseLeave={(e) => e.currentTarget.style.color = "#b74d7f"}
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleExcluirCliente(cliente.id)}
                          style={{ fontSize: "13px", fontWeight: 500, color: "#e07a9a", background: "none", border: "none", cursor: "pointer", fontFamily: "'Outfit', sans-serif", transition: "color 0.15s" }}
                          onMouseEnter={(e) => e.currentTarget.style.color = "#b74d7f"}
                          onMouseLeave={(e) => e.currentTarget.style.color = "#e07a9a"}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>

        {/* Modal */}
        {isModalOpen && (
          <div style={{
            position: "fixed", inset: 0,
            background: "rgba(61,16,37,0.25)",
            backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 50,
          }}>
            <div style={{
              background: "#fff",
              borderRadius: "16px",
              border: "1px solid #f0dae7",
              width: "100%",
              maxWidth: "420px",
              margin: "0 16px",
              boxShadow: "0 20px 60px rgba(183,77,127,0.12)",
            }}>
              {/* Modal header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 24px 18px", borderBottom: "1px solid #f0dae7" }}>
                <div>
                  <p style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.18em", color: "#b74d7f", textTransform: "uppercase", opacity: 0.7, marginBottom: "4px" }}>
                    {clienteEditandoId ? "Editar" : "Novo"}
                  </p>
                  <h2 style={{ fontSize: "16px", fontWeight: 600, color: "#3d1025", margin: 0 }}>
                    {clienteEditandoId ? "Editar Cliente" : "Cadastrar Cliente"}
                  </h2>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  style={{ background: "none", border: "none", cursor: "pointer", color: "#c8a0b4", padding: "4px", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#b74d7f"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "#c8a0b4"}
                >
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal form */}
              <form onSubmit={handleSalvarCliente} style={{ padding: "22px 24px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {[
                    { label: "Nome Completo", key: "nome", type: "text", required: true, placeholder: "" },
                    { label: "E-mail", key: "email", type: "email", required: false, placeholder: "" },
                    { label: "Telefone / WhatsApp", key: "telefone", type: "text", required: false, placeholder: "(00) 00000-0000" },
                  ].map(({ label, key, type, required, placeholder }) => (
                    <div key={key}>
                      <label style={labelStyle}>{label}</label>
                      <input
                        type={type}
                        required={required}
                        placeholder={placeholder}
                        style={inputStyle}
                        value={novoCliente[key]}
                        onChange={(e) => setNovoCliente({ ...novoCliente, [key]: e.target.value })}
                        onFocus={(e) => { e.target.style.border = "1px solid #b74d7f"; e.target.style.boxShadow = "0 0 0 3px rgba(183,77,127,0.08)"; }}
                        onBlur={(e) => { e.target.style.border = "1px solid #f0dae7"; e.target.style.boxShadow = "none"; }}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", paddingTop: "20px", marginTop: "4px", borderTop: "1px solid #fdf0f6" }}>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    style={{
                      padding: "9px 16px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#9c6e82",
                      background: "#fdf7fa",
                      border: "1px solid #f0dae7",
                      borderRadius: "10px",
                      fontFamily: "'Outfit', sans-serif",
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#fce8f2"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "#fdf7fa"}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={salvando}
                    style={{
                      padding: "9px 18px",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#fff",
                      background: salvando ? "#c8a0b4" : "#b74d7f",
                      border: "none",
                      borderRadius: "10px",
                      fontFamily: "'Outfit', sans-serif",
                      cursor: salvando ? "not-allowed" : "pointer",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => { if (!salvando) e.currentTarget.style.background = "#a03d6e"; }}
                    onMouseLeave={(e) => { if (!salvando) e.currentTarget.style.background = "#b74d7f"; }}
                  >
                    {salvando ? "Salvando..." : clienteEditandoId ? "Atualizar" : "Salvar Cliente"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </>
  );
}