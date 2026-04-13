// src/pages/Producto.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { productos as todosProductos } from "../data/productos";
import { useApp } from "../context/AppContext";
import TarjetaProducto from "../components/TarjetaProducto";

export default function Producto() {
  const { id } = useParams();
  const { agregarAlCarrito, registrarVisto } = useApp();
  const [cantidad, setCantidad] = useState(1);
  const [imgActiva, setImgActiva] = useState(0);

  const producto = todosProductos.find((p) => p.id === Number(id));

  useEffect(() => {
    if (producto) registrarVisto(producto.id);
    setImgActiva(0);
    setCantidad(1);
    window.scrollTo(0, 0);
  }, [id]);

  if (!producto) {
    return (
      <div className="page container" style={{ paddingTop: 120, textAlign: "center" }}>
        <h2>Producto no encontrado</h2>
        <Link to="/catalogo" className="btn btn-primary" style={{ marginTop: 24 }}>Volver al catalogo</Link>
      </div>
    );
  }

  const relacionados = todosProductos
    .filter((p) => p.categoria === producto.categoria && p.id !== producto.id)
    .slice(0, 4);

  const imagenes = producto.imagenes?.length ? producto.imagenes : [producto.imagen];
  const descuento = producto.precioAnterior
    ? Math.round((1 - producto.precio / producto.precioAnterior) * 100)
    : null;

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Inicio</Link>
          <span>/</span>
          <Link to="/catalogo">Catalogo</Link>
          <span>/</span>
          <span>{producto.nombre}</span>
        </nav>

        <div className="prod-layout">
          {/* Galería */}
          <div className="prod-galeria">
            <div className="prod-img-main">
              <img src={imagenes[imgActiva]} alt={producto.nombre} />
              {descuento && <span className="prod-descuento">-{descuento}%</span>}
            </div>
            {imagenes.length > 1 && (
              <div className="prod-thumbs">
                {imagenes.map((img, i) => (
                  <button
                    key={i}
                    className={`prod-thumb${imgActiva === i ? " active" : ""}`}
                    onClick={() => setImgActiva(i)}
                  >
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="prod-info">
            <p className="prod-cat">{producto.categoria}</p>
            <h1 className="prod-nombre">{producto.nombre}</h1>

            <div className="prod-rating">
              <span className="stars">{"★".repeat(Math.floor(producto.rating))}{"☆".repeat(5 - Math.floor(producto.rating))}</span>
              <span className="prod-rating-num">{producto.rating}</span>
              <span className="prod-rating-reviews">({producto.reviews} reseñas)</span>
            </div>

            <div className="prod-precios">
              <span className="prod-precio">L. {producto.precio.toLocaleString()}</span>
              {producto.precioAnterior && (
                <span className="prod-precio-ant">L. {producto.precioAnterior.toLocaleString()}</span>
              )}
            </div>

            <p className="prod-desc">{producto.descripcion}</p>

            {/* Disponibilidad */}
            <div className="prod-stock">
              <span className={`stock-dot ${producto.stock > 0 ? "in" : "out"}`} />
              {producto.stock > 0
                ? `En stock (${producto.stock} unidades)`
                : "Sin stock"}
            </div>

            {/* Cantidad */}
            <div className="prod-cantidad">
              <label className="form-label">Cantidad</label>
              <div className="stepper">
                <button onClick={() => setCantidad((c) => Math.max(1, c - 1))}>−</button>
                <span>{cantidad}</span>
                <button onClick={() => setCantidad((c) => Math.min(producto.stock, c + 1))}>+</button>
              </div>
            </div>

            {/* Botones */}
            <div className="prod-btns">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => agregarAlCarrito(producto, cantidad)}
                disabled={producto.stock === 0}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                Agregar al carrito
              </button>
              <Link to="/carrito" className="btn btn-outline btn-lg">Ver carrito</Link>
            </div>

            {/* Especificaciones */}
            <div className="prod-specs">
              <h4>Especificaciones</h4>
              <ul>
                {producto.specs.map((s, i) => (
                  <li key={i}>
                    <span className="spec-check">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Relacionados */}
        {relacionados.length > 0 && (
          <section style={{ marginTop: 64 }}>
            <h2 className="seccion-titulo">Productos <span>relacionados</span></h2>
            <p className="seccion-subtitulo">Tambien te podria interesar</p>
            <div className="grid-productos">
              {relacionados.map((p) => <TarjetaProducto key={p.id} producto={p} />)}
            </div>
          </section>
        )}
      </div>

      <style>{`
        .breadcrumb {
          display: flex; align-items: center; gap: 8px;
          font-size: 0.8rem; color: var(--text-muted);
          margin-bottom: 32px;
        }
        .breadcrumb a:hover { color: var(--cyan); }
        .breadcrumb span:not(:first-child):not(:last-child) { color: var(--border); }
        .prod-layout {
          display: grid; grid-template-columns: 1fr 1fr; gap: 56px;
          align-items: start;
        }
        .prod-galeria { position: sticky; top: 100px; }
        .prod-img-main {
          aspect-ratio: 4/3;
          background: var(--bg-3);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          overflow: hidden;
          position: relative;
          margin-bottom: 12px;
        }
        .prod-img-main img { width: 100%; height: 100%; object-fit: cover; }
        .prod-descuento {
          position: absolute; top: 16px; right: 16px;
          background: var(--red); color: #fff;
          padding: 5px 12px; border-radius: var(--radius-sm);
          font-size: 0.8rem; font-weight: 800; font-family: var(--font-display);
        }
        .prod-thumbs { display: flex; gap: 10px; }
        .prod-thumb {
          width: 72px; height: 60px;
          background: var(--bg-3);
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          overflow: hidden; cursor: pointer;
          transition: border-color 0.2s;
        }
        .prod-thumb.active { border-color: var(--cyan); }
        .prod-thumb img { width: 100%; height: 100%; object-fit: cover; }
        .prod-cat {
          font-size: 0.7rem; font-weight: 700; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--cyan);
          font-family: var(--font-display); margin-bottom: 8px;
        }
        .prod-nombre { font-size: 2rem; font-weight: 800; margin-bottom: 12px; line-height: 1.15; }
        .prod-rating { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; }
        .prod-rating-num { font-weight: 700; }
        .prod-rating-reviews { color: var(--text-muted); font-size: 0.85rem; }
        .prod-precios { display: flex; align-items: baseline; gap: 14px; margin-bottom: 20px; }
        .prod-precio { font-size: 2rem; font-weight: 800; color: var(--cyan); font-family: var(--font-display); }
        .prod-precio-ant { font-size: 1rem; color: var(--text-muted); text-decoration: line-through; }
        .prod-desc { color: var(--text-dim); line-height: 1.7; margin-bottom: 20px; }
        .prod-stock {
          display: flex; align-items: center; gap: 8px;
          font-size: 0.875rem; margin-bottom: 20px;
        }
        .stock-dot {
          width: 8px; height: 8px; border-radius: 50%;
        }
        .stock-dot.in { background: var(--green); box-shadow: 0 0 8px var(--green); }
        .stock-dot.out { background: var(--red); }
        .prod-cantidad { margin-bottom: 24px; display: flex; flex-direction: column; gap: 8px; }
        .prod-btns { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 32px; }
        .prod-specs h4 {
          font-family: var(--font-display); font-size: 0.85rem;
          font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--text-dim); margin-bottom: 12px;
        }
        .prod-specs ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
        .prod-specs li {
          display: flex; align-items: center; gap: 10px;
          font-size: 0.875rem; color: var(--text-dim);
        }
        .spec-check {
          color: var(--cyan); font-weight: 700; flex-shrink: 0;
        }
        @media (max-width: 900px) {
          .prod-layout { grid-template-columns: 1fr; }
          .prod-galeria { position: static; }
        }
      `}</style>
    </div>
  );
}
