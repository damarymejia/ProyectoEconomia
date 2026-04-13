// src/pages/Catalogo.jsx
import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { productos as todosProductos, categorias } from "../data/productos";
import TarjetaProducto from "../components/TarjetaProducto";

const ORDEN_OPS = [
  { val: "relevancia", label: "Relevancia" },
  { val: "precio-asc", label: "Menor precio" },
  { val: "precio-desc", label: "Mayor precio" },
  { val: "rating", label: "Mejor valorados" },
  { val: "ventas", label: "Mas vendidos" },
];

export default function Catalogo() {
  const [params, setParams] = useSearchParams();
  const [busqueda, setBusqueda] = useState(params.get("q") || "");
  const [catActiva, setCatActiva] = useState(params.get("cat") || "todos");
  const [orden, setOrden] = useState("relevancia");
  const [etiqueta, setEtiqueta] = useState(params.get("etiqueta") || "");

  useEffect(() => {
    setBusqueda(params.get("q") || "");
    setCatActiva(params.get("cat") || "todos");
    setEtiqueta(params.get("etiqueta") || "");
  }, [params]);

  const filtrados = useMemo(() => {
    let lista = [...todosProductos];
    if (catActiva !== "todos") lista = lista.filter((p) => p.categoria === catActiva);
    if (etiqueta) lista = lista.filter((p) => p.etiqueta === etiqueta);
    if (busqueda) {
      const q = busqueda.toLowerCase();
      lista = lista.filter(
        (p) => p.nombre.toLowerCase().includes(q) || p.categoria.toLowerCase().includes(q)
      );
    }
    if (orden === "precio-asc") lista.sort((a, b) => a.precio - b.precio);
    if (orden === "precio-desc") lista.sort((a, b) => b.precio - a.precio);
    if (orden === "rating") lista.sort((a, b) => b.rating - a.rating);
    if (orden === "ventas") lista.sort((a, b) => b.ventas - a.ventas);
    return lista;
  }, [catActiva, busqueda, orden, etiqueta]);

  const limpiar = () => {
    setBusqueda("");
    setCatActiva("todos");
    setEtiqueta("");
    setOrden("relevancia");
    setParams({});
  };

  return (
    <div className="page container" style={{ paddingTop: 100 }}>
      <div className="cat-header">
        <div>
          <h1 className="seccion-titulo">Catalogo <span>de productos</span></h1>
          <p className="seccion-subtitulo">{filtrados.length} productos encontrados</p>
        </div>
      </div>

      {/* Búsqueda */}
      <div className="cat-search-bar">
        <div className="cat-search-wrap">
          <svg className="cat-search-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            className="input cat-search-input"
            placeholder="Buscar por nombre o categoria..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          {busqueda && (
            <button className="cat-search-clear" onClick={() => setBusqueda("")}>✕</button>
          )}
        </div>
        <select className="input cat-select" value={orden} onChange={(e) => setOrden(e.target.value)}>
          {ORDEN_OPS.map((o) => <option key={o.val} value={o.val}>{o.label}</option>)}
        </select>
      </div>

      {/* Chips de categorías */}
      <div className="cat-chips">
        {categorias.map((c) => (
          <button
            key={c.id}
            className={`chip${catActiva === c.id ? " active" : ""}`}
            onClick={() => { setCatActiva(c.id); setParams(c.id !== "todos" ? { cat: c.id } : {}); }}
          >
            {c.nombre}
          </button>
        ))}
        {(busqueda || etiqueta || catActiva !== "todos") && (
          <button className="chip" style={{ borderColor: "var(--red)", color: "var(--red)" }} onClick={limpiar}>
            Limpiar filtros ✕
          </button>
        )}
      </div>

      {/* Resultados */}
      {filtrados.length > 0 ? (
        <div className="grid-productos anim-fade-in">
          {filtrados.map((p) => <TarjetaProducto key={p.id} producto={p} />)}
        </div>
      ) : (
        <div className="cat-empty">
          <div className="cat-empty__ico">📭</div>
          <h3>Sin resultados</h3>
          <p>Intenta con otros filtros o terminos de busqueda.</p>
          <button className="btn btn-outline" onClick={limpiar}>Ver todos los productos</button>
        </div>
      )}

      <style>{`
        .cat-header { margin-bottom: 32px; }
        .cat-search-bar {
          display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap;
        }
        .cat-search-wrap {
          flex: 1; min-width: 240px;
          position: relative; display: flex; align-items: center;
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: var(--radius);
          transition: border-color 0.25s;
        }
        .cat-search-wrap:focus-within { border-color: var(--border-accent); }
        .cat-search-ico { position: absolute; left: 14px; color: var(--text-muted); pointer-events: none; }
        .cat-search-input {
          border: none !important; background: transparent !important;
          box-shadow: none !important; padding-left: 44px !important;
        }
        .cat-search-clear {
          position: absolute; right: 12px;
          background: none; border: none; color: var(--text-muted);
          cursor: pointer; font-size: 0.8rem; padding: 4px;
        }
        .cat-select { max-width: 200px; }
        .cat-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 32px; }
        .cat-empty {
          text-align: center; padding: 80px 20px;
          display: flex; flex-direction: column; align-items: center; gap: 12px;
        }
        .cat-empty__ico { font-size: 3rem; }
        .cat-empty h3 { font-size: 1.4rem; }
        .cat-empty p { color: var(--text-dim); margin-bottom: 8px; }
      `}</style>
    </div>
  );
}
