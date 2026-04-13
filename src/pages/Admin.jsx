// src/pages/Admin.jsx
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { productos as todosProductos } from "../data/productos";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid, PieChart, Pie, Cell, Legend,
} from "recharts";

const ADMIN_USER = "admin@gmail.com";
const ADMIN_PASS = "mundodigital2024";

const COLORS = ["#00d4ff", "#7c3aed", "#f59e0b", "#10b981", "#ef4444", "#ec4899"];

export default function Admin() {
  const { analitica } = useApp();
  const [autenticado, setAutenticado] = useState(false);
  const [creds, setCreds] = useState({ user: "", pass: "" });
  const [error, setError] = useState("");
  const [tab, setTab] = useState("resumen");

  const login = () => {
    if (creds.user === ADMIN_USER && creds.pass === ADMIN_PASS) {
      setAutenticado(true);
    } else {
      setError("Credenciales incorrectas");
    }
  };

  if (!autenticado) {
    return (
      <div className="page" style={{ paddingTop: 100 }}>
        <div className="container">
          <div className="auth-wrap">
            <div className="auth-card">
              <h2 className="auth-titulo">Panel Administrador</h2>
              <p className="auth-sub">Acceso restringido. Solo personal autorizado.</p>
              <div className="auth-form">
                <div className="form-group">
                  <label className="form-label">Usuario</label>
                  <input className="input" placeholder="admin" value={creds.user}
                    onChange={(e) => { setCreds((c) => ({ ...c, user: e.target.value })); setError(""); }} />
                </div>
                <div className="form-group">
                  <label className="form-label">Contrasena</label>
                  <input type="password" className="input" placeholder="••••••••••••" value={creds.pass}
                    onChange={(e) => { setCreds((c) => ({ ...c, pass: e.target.value })); setError(""); }}
                    onKeyDown={(e) => e.key === "Enter" && login()} />
                </div>
                {error && <p style={{ color: "var(--red)", fontSize: "0.85rem" }}>{error}</p>}
                <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={login}>
                  Ingresar
                </button>
              </div>
              <p className="auth-nota">Usuario: admin | Contrasena: mundodigital2024</p>
            </div>
          </div>
        </div>
        <style>{adminAuthStyles}</style>
      </div>
    );
  }

  // Datos para gráficas
  const productosVistos = Object.entries(analitica.vistos).map(([id, vistas]) => {
    const prod = todosProductos.find((p) => p.id === Number(id));
    return { nombre: prod?.nombre?.substring(0, 18) + "..." || `P-${id}`, vistas };
  }).sort((a, b) => b.vistas - a.vistas).slice(0, 8);

  const productosAgregados = Object.entries(analitica.agregados).map(([id, cant]) => {
    const prod = todosProductos.find((p) => p.id === Number(id));
    return { nombre: prod?.nombre?.substring(0, 18) + "..." || `P-${id}`, agregados: cant };
  }).sort((a, b) => b.agregados - a.agregados).slice(0, 8);

  const ventas = analitica.compras.map((c, i) => ({
    nombre: `Orden ${i + 1}`,
    total: c.total,
    items: c.items.reduce((a, it) => a + it.cantidad, 0),
  }));

  const categoriasDist = todosProductos.reduce((acc, p) => {
    acc[p.categoria] = (acc[p.categoria] || 0) + (analitica.agregados[p.id] || 0);
    return acc;
  }, {});
  const pieData = Object.entries(categoriasDist)
    .filter(([, v]) => v > 0)
    .map(([name, value]) => ({ name, value }));

  const tasaConversion = analitica.compras.length > 0 && Object.keys(analitica.vistos).length > 0
    ? ((analitica.compras.length / Object.values(analitica.vistos).reduce((a, b) => a + b, 0)) * 100).toFixed(1)
    : 0;

  const kpis = [
    { label: "Total de ventas", valor: `L. ${analitica.totalVentas.toFixed(2)}`, color: "var(--cyan)" },
    { label: "Ordenes completadas", valor: analitica.compras.length, color: "var(--green)" },
    { label: "Productos vistos", valor: Object.values(analitica.vistos).reduce((a, b) => a + b, 0), color: "var(--violet)" },
    { label: "Tasa de conversion", valor: `${tasaConversion}%`, color: "var(--amber)" },
  ];

  const TABS = [
    { id: "resumen", label: "Resumen" },
    { id: "productos", label: "Productos" },
    { id: "ventas", label: "Ventas" },
    { id: "inventario", label: "Inventario" },
  ];

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
          <div>
            <h1 className="seccion-titulo">Panel de <span>Administrador</span></h1>
            <p className="seccion-subtitulo">Analitica en tiempo real de Mundo Digital</p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setAutenticado(false)}>Salir</button>
        </div>

        {/* KPIs */}
        <div className="kpis-grid">
          {kpis.map((k) => (
            <div key={k.label} className="kpi-card">
              <p className="kpi-label">{k.label}</p>
              <p className="kpi-valor" style={{ color: k.color }}>{k.valor}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          {TABS.map((t) => (
            <button key={t.id} className={`cuenta-tab${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "resumen" && (
          <div className="anim-fade-in">
            <div className="charts-grid">
              <div className="chart-card">
                <h3 className="chart-titulo">Productos mas vistos</h3>
                {productosVistos.length > 0 ? (
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={productosVistos}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="nombre" tick={{ fill: "#8888aa", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#8888aa", fontSize: 11 }} />
                      <Tooltip contentStyle={{ background: "#12121f", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 8 }} labelStyle={{ color: "#e8e8f0" }} />
                      <Bar dataKey="vistas" fill="#00d4ff" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : <EmptyChart />}
              </div>

              <div className="chart-card">
                <h3 className="chart-titulo">Distribucion por categoria</h3>
                {pieData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                        {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: "#12121f", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 8 }} />
                      <Legend wrapperStyle={{ fontSize: 12, color: "#8888aa" }} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : <EmptyChart />}
              </div>
            </div>
          </div>
        )}

        {tab === "productos" && (
          <div className="anim-fade-in">
            <div className="chart-card" style={{ marginBottom: 24 }}>
              <h3 className="chart-titulo">Productos mas agregados al carrito</h3>
              {productosAgregados.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={productosAgregados} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis type="number" tick={{ fill: "#8888aa", fontSize: 11 }} />
                    <YAxis type="category" dataKey="nombre" width={140} tick={{ fill: "#8888aa", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#12121f", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 8 }} />
                    <Bar dataKey="agregados" fill="#7c3aed" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : <EmptyChart />}
            </div>
          </div>
        )}

        {tab === "ventas" && (
          <div className="anim-fade-in">
            <div className="chart-card">
              <h3 className="chart-titulo">Historial de ventas simuladas</h3>
              {ventas.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={ventas}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="nombre" tick={{ fill: "#8888aa", fontSize: 11 }} />
                    <YAxis tick={{ fill: "#8888aa", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "#12121f", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 8 }} />
                    <Line type="monotone" dataKey="total" stroke="#00d4ff" strokeWidth={2} dot={{ fill: "#00d4ff" }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : <EmptyChart msg="Realiza compras para ver datos aqui" />}
            </div>

            {analitica.compras.length > 0 && (
              <div className="ventas-tabla" style={{ marginTop: 24 }}>
                <h3 className="chart-titulo" style={{ marginBottom: 16 }}>Ordenes recientes</h3>
                {analitica.compras.slice().reverse().map((c) => (
                  <div key={c.id} className="orden-row">
                    <span className="orden-id">{c.id}</span>
                    <span>{c.cliente.nombre}</span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
                      {new Date(c.fecha).toLocaleDateString("es-HN")}
                    </span>
                    <span style={{ color: "var(--cyan)", fontWeight: 700, fontFamily: "var(--font-display)" }}>
                      L. {c.total.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "inventario" && (
          <div className="anim-fade-in inventario">
            <div className="inv-tabla">
              <div className="inv-head">
                <span>Producto</span>
                <span>Categoria</span>
                <span>Precio</span>
                <span>Stock</span>
                <span>Ventas</span>
                <span>Rating</span>
              </div>
              {todosProductos.map((p) => (
                <div key={p.id} className="inv-row">
                  <span className="inv-nombre">{p.nombre}</span>
                  <span className="inv-cat">{p.categoria}</span>
                  <span>L. {p.precio.toLocaleString()}</span>
                  <span className={p.stock < 10 ? "stock-bajo" : ""}>{p.stock}</span>
                  <span>{p.ventas}</span>
                  <span className="stars">{"★".repeat(Math.floor(p.rating))}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        ${adminAuthStyles}
        .kpis-grid {
          display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 32px;
        }
        .kpi-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 24px; text-align: center;
        }
        .kpi-label { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-bottom: 10px; font-family: var(--font-display); }
        .kpi-valor { font-family: var(--font-display); font-size: 1.6rem; font-weight: 800; }
        .admin-tabs { display: flex; gap: 4px; margin-bottom: 28px; flex-wrap: wrap; }
        .charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .chart-card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius-lg); padding: 28px;
        }
        .chart-titulo { font-family: var(--font-display); font-size: 0.85rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-dim); margin-bottom: 20px; }
        .orden-row {
          display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 16px; padding: 14px 20px; background: var(--surface);
          border: 1px solid var(--border); border-radius: var(--radius);
          font-size: 0.875rem; margin-bottom: 8px;
        }
        .orden-id { font-family: var(--font-display); font-size: 0.8rem; color: var(--cyan); font-weight: 700; }
        .inv-tabla { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
        .inv-head {
          display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
          padding: 14px 20px; background: var(--surface-2);
          font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted);
          font-family: var(--font-display); gap: 12px;
        }
        .inv-row {
          display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
          padding: 14px 20px; border-top: 1px solid var(--border);
          font-size: 0.85rem; gap: 12px; align-items: center;
        }
        .inv-nombre { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .inv-cat { font-size: 0.75rem; color: var(--cyan); font-family: var(--font-display); text-transform: capitalize; }
        .stock-bajo { color: var(--red); font-weight: 700; }
        @media (max-width: 900px) {
          .kpis-grid { grid-template-columns: repeat(2,1fr); }
          .charts-grid { grid-template-columns: 1fr; }
          .inv-head, .inv-row { grid-template-columns: 2fr 1fr 1fr 1fr; }
          .inv-head span:nth-child(5), .inv-head span:nth-child(6),
          .inv-row span:nth-child(5), .inv-row span:nth-child(6) { display: none; }
        }
        @media (max-width: 520px) {
          .kpis-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  );
}

function EmptyChart({ msg = "Interactua con la tienda para generar datos" }) {
  return (
    <div style={{ height: 260, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "0.875rem", flexDirection: "column", gap: 8 }}>
      <span style={{ fontSize: "1.5rem" }}>📊</span>
      {msg}
    </div>
  );
}

const adminAuthStyles = `
  .auth-wrap { display: flex; justify-content: center; padding: 40px 0; }
  .auth-card {
    background: var(--surface); border: 1px solid var(--border-accent);
    border-radius: var(--radius-lg); padding: 48px 40px;
    width: 100%; max-width: 440px;
  }
  .auth-titulo { font-size: 1.6rem; font-weight: 800; text-align: center; margin-bottom: 8px; }
  .auth-sub { color: var(--text-dim); text-align: center; font-size: 0.875rem; margin-bottom: 24px; }
  .auth-form { display: flex; flex-direction: column; gap: 16px; }
  .auth-nota { text-align: center; font-size: 0.75rem; color: var(--text-muted); margin-top: 16px; }
  .cuenta-tab {
    background: none; border: none; padding: 10px 20px; border-radius: var(--radius-sm);
    font-family: var(--font-display); font-weight: 700; font-size: 0.85rem;
    color: var(--text-dim); cursor: pointer; transition: 0.2s;
  }
  .cuenta-tab.active { background: var(--cyan-dim); color: var(--cyan); }
`;
