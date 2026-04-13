// src/pages/Carrito.jsx
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const ENVIO_GRATIS = 2000;
const TASA_IVA = 0.15;

function calcularEnvio(total, cantidad) {
  if (total >= ENVIO_GRATIS) return 0;
  if (cantidad >= 5) return 150;
  return 99;
}

export default function Carrito() {
  const { carrito, eliminarDelCarrito, actualizarCantidad, totalCarrito } = useApp();

  const subtotal = totalCarrito;
  const envio = calcularEnvio(subtotal, carrito.reduce((a, i) => a + i.cantidad, 0));
  const impuesto = subtotal * TASA_IVA;
  const total = subtotal + envio + impuesto;
  const faltan = ENVIO_GRATIS - subtotal;

  if (carrito.length === 0) {
    return (
      <div className="page container" style={{ paddingTop: 120, textAlign: "center" }}>
        <div style={{ fontSize: "3rem", marginBottom: 16 }}>🛒</div>
        <h2 style={{ marginBottom: 8 }}>Tu carrito esta vacio</h2>
        <p style={{ color: "var(--text-dim)", marginBottom: 24 }}>Agrega productos para continuar.</p>
        <Link to="/catalogo" className="btn btn-primary btn-lg">Ver catalogo</Link>
      </div>
    );
  }

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        <h1 className="seccion-titulo" style={{ marginBottom: 8 }}>Mi <span>carrito</span></h1>
        <p className="seccion-subtitulo">{carrito.length} producto(s) en tu carrito</p>

        {/* Barra de progreso de envío gratis */}
        {faltan > 0 && (
          <div className="envio-barra">
            <p>Agrega <strong>L. {Math.ceil(faltan).toLocaleString()}</strong> mas para obtener envio gratis</p>
            <div className="barra-track">
              <div className="barra-fill" style={{ width: `${Math.min(100, (subtotal / ENVIO_GRATIS) * 100)}%` }} />
            </div>
          </div>
        )}
        {faltan <= 0 && (
          <div className="envio-barra envio-gratis">
            Obtuviste envio gratis en tu pedido.
          </div>
        )}

        <div className="carrito-layout">
          {/* Items */}
          <div className="carrito-items">
            {carrito.map((item) => (
              <div key={item.id} className="carrito-item">
                <img src={item.imagen} alt={item.nombre} className="carrito-item__img" />
                <div className="carrito-item__info">
                  <p className="carrito-item__cat">{item.categoria}</p>
                  <Link to={`/producto/${item.id}`} className="carrito-item__nombre">{item.nombre}</Link>
                  <p className="carrito-item__precio">L. {item.precio.toLocaleString()}</p>
                </div>
                <div className="carrito-item__controls">
                  <div className="stepper">
                    <button onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}>−</button>
                    <span>{item.cantidad}</span>
                    <button onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}>+</button>
                  </div>
                  <p className="carrito-item__subtotal">L. {(item.precio * item.cantidad).toLocaleString()}</p>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => eliminarDelCarrito(item.id)}
                    style={{ color: "var(--red)", borderColor: "transparent" }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen */}
          <div className="carrito-resumen">
            <h3 className="resumen-titulo">Resumen del pedido</h3>
            <div className="resumen-lineas">
              <div className="resumen-linea">
                <span>Subtotal</span>
                <span>L. {subtotal.toLocaleString()}</span>
              </div>
              <div className="resumen-linea">
                <span>Envio</span>
                <span className={envio === 0 ? "text-green" : ""}>
                  {envio === 0 ? "Gratis" : `L. ${envio}`}
                </span>
              </div>
              <div className="resumen-linea">
                <span>ISV (15%)</span>
                <span>L. {impuesto.toFixed(2)}</span>
              </div>
              <div className="divider" />
              <div className="resumen-linea resumen-total">
                <span>Total</span>
                <span>L. {total.toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center" }}>
              Proceder al pago
            </Link>
            <Link to="/catalogo" className="btn btn-ghost btn-sm" style={{ width: "100%", justifyContent: "center", marginTop: 12 }}>
              Continuar comprando
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .envio-barra {
          background: var(--surface);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius);
          padding: 16px 20px;
          margin-bottom: 32px;
          font-size: 0.875rem;
        }
        .envio-barra strong { color: var(--cyan); }
        .envio-gratis { color: var(--green); border-color: var(--green); font-weight: 600; }
        .barra-track {
          height: 4px; background: var(--border);
          border-radius: 99px; margin-top: 10px; overflow: hidden;
        }
        .barra-fill {
          height: 100%; background: var(--cyan);
          border-radius: 99px; transition: width 0.4s ease;
        }
        .carrito-layout {
          display: grid; grid-template-columns: 1fr 360px;
          gap: 32px; align-items: start;
        }
        .carrito-items { display: flex; flex-direction: column; gap: 16px; }
        .carrito-item {
          display: flex; gap: 20px; align-items: center;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 20px;
        }
        .carrito-item__img {
          width: 90px; height: 70px;
          object-fit: cover; border-radius: var(--radius);
          background: var(--bg-3); flex-shrink: 0;
        }
        .carrito-item__info { flex: 1; }
        .carrito-item__cat {
          font-size: 0.7rem; color: var(--cyan); font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 4px;
          font-family: var(--font-display);
        }
        .carrito-item__nombre {
          font-family: var(--font-display); font-weight: 700;
          font-size: 0.95rem; margin-bottom: 6px; display: block;
        }
        .carrito-item__nombre:hover { color: var(--cyan); }
        .carrito-item__precio { font-size: 0.85rem; color: var(--text-dim); }
        .carrito-item__controls {
          display: flex; flex-direction: column; align-items: flex-end; gap: 10px;
        }
        .carrito-item__subtotal {
          font-family: var(--font-display); font-weight: 800;
          color: var(--cyan); font-size: 1rem;
        }
        .carrito-resumen {
          background: var(--surface);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-lg);
          padding: 28px;
          position: sticky; top: 100px;
        }
        .resumen-titulo {
          font-family: var(--font-display); font-size: 1rem;
          font-weight: 800; margin-bottom: 20px;
        }
        .resumen-lineas { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
        .resumen-linea {
          display: flex; justify-content: space-between;
          font-size: 0.875rem; color: var(--text-dim);
        }
        .resumen-total {
          color: var(--text); font-weight: 800;
          font-family: var(--font-display); font-size: 1.05rem;
        }
        .text-green { color: var(--green); font-weight: 600; }
        @media (max-width: 900px) {
          .carrito-layout { grid-template-columns: 1fr; }
          .carrito-resumen { position: static; }
          .carrito-item { flex-wrap: wrap; }
          .carrito-item__controls { flex-direction: row; align-items: center; width: 100%; justify-content: space-between; }
        }
      `}</style>
    </div>
  );
}
