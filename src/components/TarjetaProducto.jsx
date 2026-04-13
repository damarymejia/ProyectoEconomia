// src/components/TarjetaProducto.jsx
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const etiquetas = {
  oferta: { label: "Oferta", clase: "badge-oferta" },
  nuevo: { label: "Nuevo", clase: "badge-nuevo" },
  "mas-vendido": { label: "Mas Vendido", clase: "badge-mas-vendido" },
};

export default function TarjetaProducto({ producto }) {
  const { agregarAlCarrito } = useApp();
  const etiq = etiquetas[producto.etiqueta];
  const descuento = producto.precioAnterior
    ? Math.round((1 - producto.precio / producto.precioAnterior) * 100)
    : null;

  return (
    <div className="tarjeta">
      <Link to={`/producto/${producto.id}`} className="tarjeta__img-wrap">
        {etiq && <span className={`badge ${etiq.clase} tarjeta__badge`}>{etiq.label}</span>}
        {descuento && <span className="tarjeta__descuento">-{descuento}%</span>}
        <img src={producto.imagen} alt={producto.nombre} className="tarjeta__img" loading="lazy" />
      </Link>
      <div className="tarjeta__body">
        <p className="tarjeta__cat">{producto.categoria}</p>
        <Link to={`/producto/${producto.id}`} className="tarjeta__nombre">
          {producto.nombre}
        </Link>
        <div className="tarjeta__rating">
          <span className="stars">{"★".repeat(Math.floor(producto.rating))}{"☆".repeat(5 - Math.floor(producto.rating))}</span>
          <span className="tarjeta__reviews">({producto.reviews})</span>
        </div>
        <div className="tarjeta__precios">
          <span className="tarjeta__precio">L. {producto.precio.toLocaleString()}</span>
          {producto.precioAnterior && (
            <span className="tarjeta__precio-ant">L. {producto.precioAnterior.toLocaleString()}</span>
          )}
        </div>
        <button
          className="btn btn-primary btn-sm tarjeta__btn"
          onClick={() => agregarAlCarrito(producto)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          Agregar
        </button>
      </div>

      <style>{`
        .tarjeta {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: var(--transition);
          display: flex; flex-direction: column;
        }
        .tarjeta:hover {
          border-color: var(--border-accent);
          box-shadow: var(--shadow-glow);
          transform: translateY(-4px);
        }
        .tarjeta__img-wrap {
          position: relative;
          display: block;
          aspect-ratio: 4/3;
          overflow: hidden;
          background: var(--bg-3);
        }
        .tarjeta__img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .tarjeta:hover .tarjeta__img { transform: scale(1.04); }
        .tarjeta__badge { position: absolute; top: 12px; left: 12px; }
        .tarjeta__descuento {
          position: absolute; top: 12px; right: 12px;
          background: var(--red); color: #fff;
          padding: 3px 8px;
          border-radius: var(--radius-sm);
          font-size: 0.7rem;
          font-weight: 800;
          font-family: var(--font-display);
        }
        .tarjeta__body {
          padding: 16px; display: flex; flex-direction: column; gap: 6px; flex: 1;
        }
        .tarjeta__cat {
          font-size: 0.7rem; font-weight: 700; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--cyan);
          font-family: var(--font-display);
        }
        .tarjeta__nombre {
          font-family: var(--font-display);
          font-weight: 700; font-size: 0.95rem;
          line-height: 1.3;
          color: var(--text);
          display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .tarjeta__nombre:hover { color: var(--cyan); }
        .tarjeta__rating { display: flex; align-items: center; gap: 6px; }
        .tarjeta__reviews { font-size: 0.75rem; color: var(--text-muted); }
        .tarjeta__precios { display: flex; align-items: baseline; gap: 10px; margin-top: auto; }
        .tarjeta__precio {
          font-family: var(--font-display);
          font-size: 1.1rem; font-weight: 800;
          color: var(--cyan);
        }
        .tarjeta__precio-ant {
          font-size: 0.8rem; color: var(--text-muted);
          text-decoration: line-through;
        }
        .tarjeta__btn { width: 100%; justify-content: center; margin-top: 12px; }
      `}</style>
    </div>
  );
}
