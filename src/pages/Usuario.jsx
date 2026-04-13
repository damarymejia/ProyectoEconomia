// src/pages/Usuario.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Usuario() {
  const { usuario, registrarUsuario, cerrarSesion, historialCompras } = useApp();
  const [modo, setModo] = useState("login"); // login | registro
  const [tab, setTab] = useState("pedidos");

  const [form, setForm] = useState({ nombre: "", email: "", password: "" });
  const [errores, setErrores] = useState({});

  const validar = () => {
    const e = {};
    if (modo === "registro" && !form.nombre.trim()) e.nombre = "Nombre requerido";
    if (!form.email.match(/^[\w.-]+@[\w.-]+\.\w{2,}$/)) e.email = "Email invalido";
    if (form.password.length < 6) e.password = "Minimo 6 caracteres";
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validar()) return;
    registrarUsuario({ nombre: form.nombre || form.email.split("@")[0], email: form.email });
  };

  const campo = (key, label, type, placeholder) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input
        type={type}
        className={`input ${errores[key] ? "error" : ""}`}
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => {
          setForm((f) => ({ ...f, [key]: e.target.value }));
          if (errores[key]) setErrores((er) => { const n = { ...er }; delete n[key]; return n; });
        }}
      />
      {errores[key] && <span className="form-error">{errores[key]}</span>}
    </div>
  );

  // Vista de sesión activa
  if (usuario) {
    return (
      <div className="page" style={{ paddingTop: 100 }}>
        <div className="container">
          <div className="cuenta-header">
            <div className="cuenta-avatar">{usuario.nombre[0].toUpperCase()}</div>
            <div>
              <h1 className="seccion-titulo">Hola, <span>{usuario.nombre}</span></h1>
              <p style={{ color: "var(--text-dim)" }}>{usuario.email}</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={cerrarSesion} style={{ marginLeft: "auto" }}>
              Cerrar sesion
            </button>
          </div>

          {/* Tabs */}
          <div className="cuenta-tabs">
            {[
              { id: "pedidos", label: "Mis pedidos" },
              { id: "perfil", label: "Mi perfil" },
            ].map((t) => (
              <button
                key={t.id}
                className={`cuenta-tab${tab === t.id ? " active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "pedidos" && (
            <div className="anim-fade-in">
              {historialCompras.length === 0 ? (
                <div className="cuenta-empty">
                  <div style={{ fontSize: "2.5rem" }}>📦</div>
                  <h3>No tienes pedidos aun</h3>
                  <p>Tus compras aparecerán aqui.</p>
                  <Link to="/catalogo" className="btn btn-primary">Ir al catalogo</Link>
                </div>
              ) : (
                <div className="pedidos-lista">
                  {historialCompras.map((orden) => (
                    <div key={orden.id} className="pedido-card">
                      <div className="pedido-card__head">
                        <div>
                          <p className="pedido-id">{orden.id}</p>
                          <p className="pedido-fecha">
                            {new Date(orden.fecha).toLocaleDateString("es-HN", {
                              year: "numeric", month: "long", day: "numeric",
                            })}
                          </p>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <span className="pedido-estado">En proceso</span>
                          <p className="pedido-total">L. {orden.total.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="pedido-items">
                        {orden.items.map((item) => (
                          <div key={item.id} className="pedido-item">
                            <img src={item.imagen} alt={item.nombre} />
                            <span>{item.nombre}</span>
                            <span className="pedido-item__qty">x{item.cantidad}</span>
                            <span className="pedido-item__precio">L. {(item.precio * item.cantidad).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "perfil" && (
            <div className="anim-fade-in cuenta-perfil">
              <div className="perfil-dato"><label>Nombre</label><span>{usuario.nombre}</span></div>
              <div className="perfil-dato"><label>Email</label><span>{usuario.email}</span></div>
              <div className="perfil-dato"><label>Miembro desde</label>
                <span>{new Date(usuario.fechaRegistro).toLocaleDateString("es-HN", { year: "numeric", month: "long", day: "numeric" })}</span>
              </div>
              <div className="perfil-dato"><label>Total de pedidos</label><span>{historialCompras.length}</span></div>
            </div>
          )}
        </div>

        <style>{`
          .cuenta-header {
            display: flex; align-items: center; gap: 20px;
            background: var(--surface);
            border: 1px solid var(--border-accent);
            border-radius: var(--radius-lg);
            padding: 28px 32px; margin-bottom: 32px;
          }
          .cuenta-avatar {
            width: 60px; height: 60px; border-radius: 50%;
            background: linear-gradient(135deg, var(--cyan), var(--violet));
            display: grid; place-items: center;
            font-family: var(--font-display); font-size: 1.5rem; font-weight: 800;
            color: #fff; flex-shrink: 0;
          }
          .cuenta-tabs { display: flex; gap: 4px; margin-bottom: 28px; }
          .cuenta-tab {
            background: none; border: none;
            padding: 10px 20px; border-radius: var(--radius-sm);
            font-family: var(--font-display); font-weight: 700; font-size: 0.85rem;
            color: var(--text-dim); cursor: pointer; transition: 0.2s;
          }
          .cuenta-tab.active { background: var(--cyan-dim); color: var(--cyan); }
          .cuenta-empty {
            text-align: center; padding: 64px 0;
            display: flex; flex-direction: column; align-items: center; gap: 12px;
          }
          .cuenta-empty h3 { font-size: 1.2rem; }
          .cuenta-empty p { color: var(--text-dim); }
          .pedidos-lista { display: flex; flex-direction: column; gap: 16px; }
          .pedido-card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            overflow: hidden;
          }
          .pedido-card__head {
            display: flex; justify-content: space-between; align-items: flex-start;
            padding: 20px 24px;
            border-bottom: 1px solid var(--border);
          }
          .pedido-id { font-family: var(--font-display); font-weight: 700; font-size: 0.9rem; margin-bottom: 4px; color: var(--cyan); }
          .pedido-fecha { font-size: 0.8rem; color: var(--text-muted); }
          .pedido-estado {
            display: inline-block;
            background: var(--amber-dim); color: var(--amber);
            border-radius: 99px; padding: 2px 10px;
            font-size: 0.7rem; font-weight: 700;
            margin-bottom: 6px;
          }
          .pedido-total { font-family: var(--font-display); font-weight: 800; font-size: 1rem; }
          .pedido-items { padding: 16px 24px; display: flex; flex-direction: column; gap: 10px; }
          .pedido-item {
            display: flex; align-items: center; gap: 12px;
            font-size: 0.875rem;
          }
          .pedido-item img {
            width: 44px; height: 36px; object-fit: cover;
            border-radius: var(--radius-sm); background: var(--bg-3);
          }
          .pedido-item span:nth-child(2) { flex: 1; color: var(--text-dim); }
          .pedido-item__qty { color: var(--text-muted); }
          .pedido-item__precio { font-weight: 700; color: var(--cyan); font-family: var(--font-display); }
          .cuenta-perfil {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            padding: 32px;
          }
          .perfil-dato {
            display: flex; flex-direction: column; gap: 4px;
            padding: 14px 0; border-bottom: 1px solid var(--border);
          }
          .perfil-dato:last-child { border-bottom: none; }
          .perfil-dato label {
            font-size: 0.7rem; font-weight: 700;
            text-transform: uppercase; letter-spacing: 0.08em;
            color: var(--text-muted); font-family: var(--font-display);
          }
          .perfil-dato span { color: var(--text-dim); }
        `}</style>
      </div>
    );
  }

  // Vista de login/registro
  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        <div className="auth-wrap">
          <div className="auth-card">
            <div className="auth-logo">
              <span className="logo-mark">MD</span>
            </div>
            <h2 className="auth-titulo">
              {modo === "login" ? "Bienvenido de vuelta" : "Crear cuenta"}
            </h2>
            <p className="auth-sub">
              {modo === "login"
                ? "Inicia sesion para ver tus pedidos y mas."
                : "Registrate para una experiencia personalizada."}
            </p>

            <div className="auth-tabs">
              <button className={`auth-tab${modo === "login" ? " active" : ""}`} onClick={() => setModo("login")}>Iniciar sesion</button>
              <button className={`auth-tab${modo === "registro" ? " active" : ""}`} onClick={() => setModo("registro")}>Registrarse</button>
            </div>

            <div className="auth-form">
              {modo === "registro" && campo("nombre", "Nombre completo", "text", "Juan Perez")}
              {campo("email", "Correo electronico", "email", "tu@correo.com")}
              {campo("password", "Contrasena", "password", "••••••••")}
              <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={handleSubmit}>
                {modo === "login" ? "Iniciar sesion" : "Crear cuenta"}
              </button>
            </div>

            <p className="auth-nota">
              Este es un sistema simulado para demostracion.
              No se requiere contrasena real.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .auth-wrap { display: flex; justify-content: center; padding: 40px 0; }
        .auth-card {
          background: var(--surface);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-lg);
          padding: 48px 40px;
          width: 100%; max-width: 440px;
          box-shadow: 0 0 60px rgba(0,212,255,0.08);
        }
        .auth-logo { display: flex; justify-content: center; margin-bottom: 20px; }
        .auth-titulo { font-size: 1.6rem; font-weight: 800; text-align: center; margin-bottom: 8px; }
        .auth-sub { color: var(--text-dim); text-align: center; font-size: 0.875rem; margin-bottom: 24px; }
        .auth-tabs {
          display: flex; gap: 4px;
          background: var(--surface-2);
          border-radius: var(--radius-sm);
          padding: 4px; margin-bottom: 24px;
        }
        .auth-tab {
          flex: 1; background: none; border: none;
          padding: 9px; border-radius: var(--radius-sm);
          font-family: var(--font-display); font-size: 0.85rem; font-weight: 700;
          color: var(--text-dim); cursor: pointer; transition: 0.2s;
        }
        .auth-tab.active { background: var(--cyan); color: var(--bg); }
        .auth-form { display: flex; flex-direction: column; gap: 16px; }
        .auth-nota {
          text-align: center; font-size: 0.75rem;
          color: var(--text-muted); margin-top: 16px;
        }
      `}</style>
    </div>
  );
}
