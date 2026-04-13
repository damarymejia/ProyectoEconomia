// src/pages/Checkout.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const TASA_IVA = 0.15;
const ENVIO_GRATIS = 2000;

function calcularEnvio(total, cantidad) {
  if (total >= ENVIO_GRATIS) return 0;
  if (cantidad >= 5) return 150;
  return 99;
}

const METODOS_PAGO = [
  { id: "tarjeta", label: "Tarjeta de credito/debito" },
  { id: "transferencia", label: "Transferencia bancaria" },
  { id: "contra-entrega", label: "Contra entrega" },
];

const DEPARTAMENTOS = [
  "Francisco Morazan","Cortes","La Paz","Yoro","Olancho","Comayagua","Santa Barbara",
  "Choluteca","El Paraiso","Copan","Atlantida","Colon","Intibuca","Ocotepeque",
  "Lempira","Valle","Gracias a Dios","Islas de la Bahia",
];

export default function Checkout() {
  const { carrito, totalCarrito, vaciarCarrito, registrarCompra, usuario } = useApp();
  const navigate = useNavigate();

  const [paso, setPaso] = useState(1);
  const [pago, setPago] = useState("tarjeta");
  const [cargando, setCargando] = useState(false);

  const [form, setForm] = useState({
    nombre: usuario?.nombre || "",
    email: usuario?.email || "",
    telefono: "",
    direccion: "",
    departamento: "",
    ciudad: "",
  });

  const [errores, setErrores] = useState({});

  const subtotal = totalCarrito;
  const cantidadItems = carrito.reduce((a, i) => a + i.cantidad, 0);
  const envio = calcularEnvio(subtotal, cantidadItems);
  const impuesto = subtotal * TASA_IVA;
  const total = subtotal + envio + impuesto;

  const validar = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "El nombre es requerido";
    if (!form.email.match(/^[\w.-]+@[\w.-]+\.\w{2,}$/)) e.email = "Email invalido";
    if (!form.telefono.match(/^\d{8,}$/)) e.telefono = "Minimo 8 digitos";
    if (!form.direccion.trim()) e.direccion = "La direccion es requerida";
    if (!form.departamento) e.departamento = "Selecciona un departamento";
    if (!form.ciudad.trim()) e.ciudad = "La ciudad es requerida";
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errores[k]) setErrores((e) => { const n = { ...e }; delete n[k]; return n; });
  };

  const confirmar = async () => {
    if (!validar()) return;
    setCargando(true);
    await new Promise((r) => setTimeout(r, 1500));
    const orden = {
      id: `MD-${Date.now()}`,
      fecha: new Date().toISOString(),
      items: carrito,
      cliente: form,
      metodoPago: pago,
      subtotal, envio, impuesto, total,
    };
    registrarCompra(orden);
    vaciarCarrito();
    navigate("/confirmacion", { state: { orden } });
  };

  if (carrito.length === 0) {
    return (
      <div className="page container" style={{ paddingTop: 120, textAlign: "center" }}>
        <h2>Tu carrito esta vacio</h2>
        <Link to="/catalogo" className="btn btn-primary" style={{ marginTop: 20 }}>Ir al catalogo</Link>
      </div>
    );
  }

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        <h1 className="seccion-titulo" style={{ marginBottom: 32 }}>
          {paso === 1 ? "Datos de" : "Metodo de"} <span>{paso === 1 ? "envio" : "pago"}</span>
        </h1>

        {/* Indicador de pasos */}
        <div className="steps">
          {["Datos personales", "Metodo de pago", "Confirmacion"].map((s, i) => (
            <div key={s} className={`step ${paso > i ? "done" : ""} ${paso === i + 1 ? "active" : ""}`}>
              <div className="step__num">{paso > i + 1 ? "✓" : i + 1}</div>
              <span>{s}</span>
            </div>
          ))}
        </div>

        <div className="checkout-layout">
          <div className="checkout-form">
            {paso === 1 && (
              <div className="anim-fade-in">
                <h3 className="form-section-title">Informacion personal</h3>
                <div className="form-grid">
                  {[
                    { key: "nombre", label: "Nombre completo", type: "text", placeholder: "Juan Perez" },
                    { key: "email", label: "Correo electronico", type: "email", placeholder: "juan@correo.com" },
                    { key: "telefono", label: "Telefono", type: "tel", placeholder: "9999-9999" },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key} className="form-group">
                      <label className="form-label">{label}</label>
                      <input
                        type={type}
                        className={`input ${errores[key] ? "error" : ""}`}
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={(e) => handleChange(key, e.target.value)}
                      />
                      {errores[key] && <span className="form-error">{errores[key]}</span>}
                    </div>
                  ))}
                </div>

                <h3 className="form-section-title" style={{ marginTop: 28 }}>Direccion de envio</h3>
                <div className="form-grid">
                  <div className="form-group form-full">
                    <label className="form-label">Direccion</label>
                    <input
                      type="text" className={`input ${errores.direccion ? "error" : ""}`}
                      placeholder="Calle, colonia, numero de casa"
                      value={form.direccion}
                      onChange={(e) => handleChange("direccion", e.target.value)}
                    />
                    {errores.direccion && <span className="form-error">{errores.direccion}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Departamento</label>
                    <select
                      className={`input ${errores.departamento ? "error" : ""}`}
                      value={form.departamento}
                      onChange={(e) => handleChange("departamento", e.target.value)}
                    >
                      <option value="">Seleccionar...</option>
                      {DEPARTAMENTOS.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                    {errores.departamento && <span className="form-error">{errores.departamento}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Ciudad / Municipio</label>
                    <input
                      type="text" className={`input ${errores.ciudad ? "error" : ""}`}
                      placeholder="Tegucigalpa"
                      value={form.ciudad}
                      onChange={(e) => handleChange("ciudad", e.target.value)}
                    />
                    {errores.ciudad && <span className="form-error">{errores.ciudad}</span>}
                  </div>
                </div>

                <button className="btn btn-primary btn-lg" style={{ marginTop: 28 }} onClick={() => {
                  if (validar()) setPaso(2);
                }}>
                  Continuar al pago
                </button>
              </div>
            )}

            {paso === 2 && (
              <div className="anim-fade-in">
                <h3 className="form-section-title">Selecciona tu metodo de pago</h3>
                <div className="metodos">
                  {METODOS_PAGO.map((m) => (
                    <label key={m.id} className={`metodo${pago === m.id ? " active" : ""}`}>
                      <input type="radio" name="pago" value={m.id} checked={pago === m.id}
                        onChange={() => setPago(m.id)} style={{ display: "none" }} />
                      <span className="metodo__check">{pago === m.id ? "◉" : "○"}</span>
                      <span>{m.label}</span>
                    </label>
                  ))}
                </div>

                {pago === "tarjeta" && (
                  <div className="tarjeta-form anim-fade-in">
                    <p className="sim-note">Modo de demostracion - no ingreses datos reales</p>
                    <div className="form-grid">
                      <div className="form-group form-full">
                        <label className="form-label">Numero de tarjeta</label>
                        <input type="text" className="input" placeholder="**** **** **** ****" maxLength={19} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Vencimiento</label>
                        <input type="text" className="input" placeholder="MM/AA" maxLength={5} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CVV</label>
                        <input type="text" className="input" placeholder="***" maxLength={4} />
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
                  <button className="btn btn-ghost" onClick={() => setPaso(1)}>Atras</button>
                  <button className="btn btn-primary btn-lg" onClick={() => setPaso(3)}>
                    Revisar pedido
                  </button>
                </div>
              </div>
            )}

            {paso === 3 && (
              <div className="anim-fade-in">
                <h3 className="form-section-title">Revisa tu pedido</h3>
                <div className="revision-block">
                  <h4>Datos de envio</h4>
                  <p>{form.nombre} | {form.email} | {form.telefono}</p>
                  <p>{form.direccion}, {form.ciudad}, {form.departamento}</p>
                </div>
                <div className="revision-block">
                  <h4>Metodo de pago</h4>
                  <p>{METODOS_PAGO.find((m) => m.id === pago)?.label}</p>
                </div>
                <div className="revision-block">
                  <h4>Productos ({carrito.length})</h4>
                  {carrito.map((item) => (
                    <div key={item.id} className="revision-item">
                      <span>{item.nombre} x{item.cantidad}</span>
                      <span>L. {(item.precio * item.cantidad).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
                  <button className="btn btn-ghost" onClick={() => setPaso(2)}>Atras</button>
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={confirmar}
                    disabled={cargando}
                  >
                    {cargando ? "Procesando..." : "Confirmar compra"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Resumen */}
          <div className="checkout-resumen">
            <h3 className="resumen-titulo">Resumen</h3>
            {carrito.map((item) => (
              <div key={item.id} className="resumen-item">
                <span className="resumen-item__nombre">{item.nombre} x{item.cantidad}</span>
                <span>L. {(item.precio * item.cantidad).toLocaleString()}</span>
              </div>
            ))}
            <div className="divider" />
            <div className="resumen-linea"><span>Subtotal</span><span>L. {subtotal.toLocaleString()}</span></div>
            <div className="resumen-linea"><span>Envio</span><span>{envio === 0 ? "Gratis" : `L. ${envio}`}</span></div>
            <div className="resumen-linea"><span>ISV (15%)</span><span>L. {impuesto.toFixed(2)}</span></div>
            <div className="divider" />
            <div className="resumen-linea resumen-total"><span>Total</span><span>L. {total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>

      <style>{`
        .steps {
          display: flex; gap: 0; margin-bottom: 40px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 4px; width: fit-content;
        }
        .step {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 20px; border-radius: var(--radius-sm);
          font-size: 0.8rem; font-weight: 600; color: var(--text-muted);
          font-family: var(--font-display);
          transition: 0.2s;
        }
        .step.active { background: var(--cyan-dim); color: var(--cyan); }
        .step.done { color: var(--green); }
        .step__num {
          width: 24px; height: 24px; border-radius: 50%;
          background: var(--border); display: grid; place-items: center;
          font-size: 0.75rem; font-weight: 800; flex-shrink: 0;
        }
        .step.active .step__num { background: var(--cyan); color: var(--bg); }
        .step.done .step__num { background: var(--green); color: #fff; }
        .checkout-layout {
          display: grid; grid-template-columns: 1fr 340px;
          gap: 32px; align-items: start;
        }
        .checkout-form {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 32px;
        }
        .form-section-title {
          font-family: var(--font-display); font-size: 0.8rem;
          font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--cyan); margin-bottom: 16px;
        }
        .form-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
        }
        .form-full { grid-column: 1 / -1; }
        .metodos { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
        .metodo {
          display: flex; align-items: center; gap: 12px;
          background: var(--surface-2);
          border: 1.5px solid var(--border);
          border-radius: var(--radius);
          padding: 14px 18px; cursor: pointer;
          font-size: 0.875rem; transition: 0.2s;
        }
        .metodo.active { border-color: var(--cyan); background: var(--cyan-dim); color: var(--cyan); }
        .metodo__check { font-size: 1.1rem; color: var(--cyan); }
        .sim-note {
          background: var(--amber-dim);
          border: 1px solid var(--amber);
          color: var(--amber);
          border-radius: var(--radius-sm);
          padding: 8px 14px;
          font-size: 0.8rem; margin-bottom: 16px;
        }
        .tarjeta-form { margin-top: 8px; }
        .revision-block {
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 16px 20px; margin-bottom: 12px;
        }
        .revision-block h4 {
          font-family: var(--font-display); font-size: 0.75rem;
          font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--cyan); margin-bottom: 8px;
        }
        .revision-block p { font-size: 0.875rem; color: var(--text-dim); margin-bottom: 4px; }
        .revision-item {
          display: flex; justify-content: space-between;
          font-size: 0.875rem; color: var(--text-dim); padding: 4px 0;
        }
        .checkout-resumen {
          background: var(--surface);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-lg);
          padding: 24px;
          position: sticky; top: 100px;
        }
        .resumen-titulo { font-family: var(--font-display); font-weight: 800; margin-bottom: 16px; }
        .resumen-item {
          display: flex; justify-content: space-between; align-items: flex-start;
          gap: 12px; font-size: 0.8rem; color: var(--text-dim); padding: 6px 0;
          border-bottom: 1px solid var(--border);
        }
        .resumen-item__nombre { flex: 1; line-height: 1.4; }
        .resumen-linea {
          display: flex; justify-content: space-between;
          font-size: 0.875rem; color: var(--text-dim); padding: 4px 0;
        }
        .resumen-total {
          color: var(--text); font-weight: 800;
          font-family: var(--font-display); font-size: 1.05rem;
        }
        @media (max-width: 900px) {
          .checkout-layout { grid-template-columns: 1fr; }
          .checkout-resumen { position: static; }
          .form-grid { grid-template-columns: 1fr; }
          .steps { width: 100%; justify-content: center; }
          .step span { display: none; }
        }
      `}</style>
    </div>
  );
}
