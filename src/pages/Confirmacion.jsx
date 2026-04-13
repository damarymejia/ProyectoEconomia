// src/pages/Confirmacion.jsx
import { useLocation, Link } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function Confirmacion() {
  const { state } = useLocation();
  const orden = state?.orden;
  const confettiRef = useRef(false);

  useEffect(() => {
    if (!confettiRef.current) {
      confettiRef.current = true;
      lanzarConfetti();
    }
    window.scrollTo(0, 0);
  }, []);

  if (!orden) {
    return (
      <div className="page container" style={{ paddingTop: 120, textAlign: "center" }}>
        <h2>No hay orden para mostrar</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 20 }}>Ir al inicio</Link>
      </div>
    );
  }

  const fecha = new Date(orden.fecha).toLocaleDateString("es-HN", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container conf-container">
        <div className="conf-hero">
          <div className="conf-check">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="conf-titulo">Pedido confirmado</h1>
          <p className="conf-sub">Gracias por tu compra. Tu pedido esta en camino.</p>
          <div className="conf-orden-id">
            <span>Numero de orden:</span>
            <strong>{orden.id}</strong>
          </div>
        </div>

        <div className="conf-grid">
          {/* Detalle del pedido */}
          <div className="conf-card">
            <h3 className="conf-card-titulo">Detalle del pedido</h3>
            <div className="conf-items">
              {orden.items.map((item) => (
                <div key={item.id} className="conf-item">
                  <img src={item.imagen} alt={item.nombre} className="conf-item__img" />
                  <div className="conf-item__info">
                    <p className="conf-item__nombre">{item.nombre}</p>
                    <p className="conf-item__qty">Cantidad: {item.cantidad}</p>
                  </div>
                  <p className="conf-item__precio">L. {(item.precio * item.cantidad).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="conf-totales">
              <div className="conf-linea"><span>Subtotal</span><span>L. {orden.subtotal.toLocaleString()}</span></div>
              <div className="conf-linea"><span>Envio</span><span>{orden.envio === 0 ? "Gratis" : `L. ${orden.envio}`}</span></div>
              <div className="conf-linea"><span>ISV (15%)</span><span>L. {orden.impuesto.toFixed(2)}</span></div>
              <div className="divider" />
              <div className="conf-linea conf-total"><span>Total pagado</span><span>L. {orden.total.toFixed(2)}</span></div>
            </div>
          </div>

          {/* Info de envío */}
          <div>
            <div className="conf-card">
              <h3 className="conf-card-titulo">Datos de envio</h3>
              <div className="conf-dato"><label>Nombre</label><span>{orden.cliente.nombre}</span></div>
              <div className="conf-dato"><label>Email</label><span>{orden.cliente.email}</span></div>
              <div className="conf-dato"><label>Telefono</label><span>{orden.cliente.telefono}</span></div>
              <div className="conf-dato"><label>Direccion</label><span>{orden.cliente.direccion}</span></div>
              <div className="conf-dato"><label>Ciudad</label><span>{orden.cliente.ciudad}, {orden.cliente.departamento}</span></div>
            </div>

            <div className="conf-card" style={{ marginTop: 16 }}>
              <h3 className="conf-card-titulo">Informacion del pedido</h3>
              <div className="conf-dato"><label>Fecha</label><span>{fecha}</span></div>
              <div className="conf-dato"><label>Metodo de pago</label><span style={{ textTransform: "capitalize" }}>{orden.metodoPago.replace("-", " ")}</span></div>
              <div className="conf-dato"><label>Estado</label>
                <span className="conf-estado">En proceso</span>
              </div>
              <div className="conf-dato"><label>Entrega estimada</label><span>3-5 dias habiles</span></div>
            </div>

            <div className="conf-acciones">
              <Link to="/" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Seguir comprando
              </Link>
              <Link to="/cuenta" className="btn btn-outline" style={{ width: "100%", justifyContent: "center" }}>
                Ver mis pedidos
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .conf-container { max-width: 960px; margin: 0 auto; }
        .conf-hero {
          text-align: center; padding: 48px 0 40px;
          display: flex; flex-direction: column; align-items: center; gap: 16px;
        }
        .conf-check {
          width: 80px; height: 80px; border-radius: 50%;
          background: rgba(16,185,129,0.15);
          border: 2px solid var(--green);
          display: grid; place-items: center;
          color: var(--green);
          box-shadow: 0 0 40px rgba(16,185,129,0.2);
          animation: glowPulse 2s ease-in-out infinite;
        }
        .conf-titulo { font-size: clamp(1.8rem, 4vw, 2.8rem); font-weight: 800; }
        .conf-sub { color: var(--text-dim); }
        .conf-orden-id {
          background: var(--surface);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius);
          padding: 12px 24px;
          display: flex; align-items: center; gap: 12px;
          font-size: 0.875rem; color: var(--text-dim);
        }
        .conf-orden-id strong {
          font-family: var(--font-display); color: var(--cyan); font-size: 1rem;
        }
        .conf-grid {
          display: grid; grid-template-columns: 1.3fr 1fr; gap: 24px;
          align-items: start;
        }
        .conf-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 24px;
        }
        .conf-card-titulo {
          font-family: var(--font-display);
          font-size: 0.8rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--cyan); margin-bottom: 16px;
        }
        .conf-items { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
        .conf-item {
          display: flex; align-items: center; gap: 14px;
          padding-bottom: 14px; border-bottom: 1px solid var(--border);
        }
        .conf-item:last-child { border-bottom: none; padding-bottom: 0; }
        .conf-item__img {
          width: 56px; height: 44px; object-fit: cover;
          border-radius: var(--radius-sm); background: var(--bg-3); flex-shrink: 0;
        }
        .conf-item__info { flex: 1; }
        .conf-item__nombre { font-size: 0.85rem; font-weight: 600; margin-bottom: 2px; }
        .conf-item__qty { font-size: 0.75rem; color: var(--text-muted); }
        .conf-item__precio { font-family: var(--font-display); font-weight: 700; font-size: 0.9rem; color: var(--cyan); flex-shrink: 0; }
        .conf-totales { display: flex; flex-direction: column; gap: 8px; }
        .conf-linea {
          display: flex; justify-content: space-between;
          font-size: 0.875rem; color: var(--text-dim);
        }
        .conf-total {
          color: var(--text); font-weight: 800;
          font-family: var(--font-display); font-size: 1rem;
        }
        .conf-dato {
          display: flex; flex-direction: column; gap: 2px;
          padding: 10px 0; border-bottom: 1px solid var(--border);
        }
        .conf-dato:last-child { border-bottom: none; }
        .conf-dato label {
          font-size: 0.7rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--text-muted); font-family: var(--font-display);
        }
        .conf-dato span { font-size: 0.875rem; color: var(--text-dim); }
        .conf-estado {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(245,158,11,0.15);
          color: var(--amber); border-radius: 99px;
          padding: 2px 10px; font-size: 0.75rem !important;
          font-weight: 700; width: fit-content;
        }
        .conf-acciones { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }
        @media (max-width: 768px) {
          .conf-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

function lanzarConfetti() {
  const colores = ["#00d4ff", "#7c3aed", "#f59e0b", "#10b981", "#fff"];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement("div");
    el.style.cssText = `
      position:fixed; width:8px; height:8px; border-radius:2px;
      background:${colores[Math.floor(Math.random() * colores.length)]};
      left:${Math.random() * 100}vw; top:-10px; z-index:9999;
      pointer-events:none;
      animation: caer${i} ${1.5 + Math.random() * 2}s ease-in forwards;
    `;
    const keyframes = `@keyframes caer${i} {
      to { transform: translateY(110vh) rotate(${Math.random() * 720}deg); opacity:0; }
    }`;
    const style = document.createElement("style");
    style.textContent = keyframes;
    document.head.appendChild(style);
    document.body.appendChild(el);
    setTimeout(() => { el.remove(); style.remove(); }, 4000);
  }
}
