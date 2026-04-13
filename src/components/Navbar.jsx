// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { cantidadCarrito, usuario, cerrarSesion } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const handleBuscar = (e) => {
    e.preventDefault();
    if (busqueda.trim()) {
      navigate(`/catalogo?q=${encodeURIComponent(busqueda.trim())}`);
      setBusqueda("");
    }
  };

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="logo-mark">MD</span>
          <span className="logo-text">Mundo<strong>Digital</strong></span>
        </Link>

        <form className="navbar__search" onSubmit={handleBuscar}>
          <input
            className="input navbar__search-input"
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <button type="submit" className="navbar__search-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </form>

        <nav className={`navbar__nav${menuOpen ? " open" : ""}`}>
          <Link to="/" className="navbar__link">Inicio</Link>
          <Link to="/catalogo" className="navbar__link">Catálogo</Link>
          <Link to="/politicas" className="navbar__link">Políticas</Link>
          {usuario ? (
            <div className="navbar__user">
              <Link to="/cuenta" className="navbar__link">Mi cuenta</Link>
              <button onClick={cerrarSesion} className="btn btn-ghost btn-sm">Salir</button>
            </div>
          ) : (
            <Link to="/cuenta" className="btn btn-outline btn-sm">Ingresar</Link>
          )}
        </nav>

        <div className="navbar__actions">
          <Link to="/carrito" className="navbar__cart" aria-label="Carrito">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {cantidadCarrito > 0 && (
              <span className="navbar__cart-badge">{cantidadCarrito > 9 ? "9+" : cantidadCarrito}</span>
            )}
          </Link>
          <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          padding: 16px 0;
          transition: all 0.3s ease;
          border-bottom: 1px solid transparent;
        }
        .navbar--scrolled {
          background: rgba(7,7,13,0.92);
          backdrop-filter: blur(20px);
          border-bottom-color: var(--border);
          padding: 10px 0;
        }
        .navbar__inner {
          display: flex; align-items: center; gap: 24px;
        }
        .navbar__logo {
          display: flex; align-items: center; gap: 10px;
          flex-shrink: 0;
        }
        .logo-mark {
          width: 36px; height: 36px;
          background: var(--cyan);
          color: var(--bg);
          border-radius: 8px;
          display: grid; place-items: center;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 0.85rem;
          letter-spacing: -0.02em;
          box-shadow: 0 0 20px var(--cyan-glow);
        }
        .logo-text {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 600;
          color: var(--text);
          letter-spacing: -0.02em;
        }
        .logo-text strong { color: var(--cyan); }
        .navbar__search {
          flex: 1; max-width: 360px;
          display: flex; align-items: center;
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          transition: border-color 0.25s;
        }
        .navbar__search:focus-within { border-color: var(--border-accent); }
        .navbar__search-input {
          border: none !important;
          background: transparent !important;
          box-shadow: none !important;
          padding: 10px 14px;
        }
        .navbar__search-btn {
          background: none; border: none;
          padding: 10px 14px; cursor: pointer;
          color: var(--text-dim);
          display: grid; place-items: center;
          transition: color 0.2s;
        }
        .navbar__search-btn:hover { color: var(--cyan); }
        .navbar__nav {
          display: flex; align-items: center; gap: 8px; flex-shrink: 0;
        }
        .navbar__link {
          padding: 8px 12px;
          border-radius: var(--radius-sm);
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-dim);
          transition: color 0.2s;
        }
        .navbar__link:hover { color: var(--text); }
        .navbar__user { display: flex; align-items: center; gap: 8px; }
        .navbar__actions { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
        .navbar__cart {
          position: relative;
          display: grid; place-items: center;
          width: 42px; height: 42px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          color: var(--text);
          transition: all 0.25s;
        }
        .navbar__cart:hover { border-color: var(--border-accent); color: var(--cyan); }
        .navbar__cart-badge {
          position: absolute; top: -6px; right: -6px;
          width: 20px; height: 20px;
          background: var(--cyan); color: var(--bg);
          border-radius: 50%;
          font-size: 0.65rem;
          font-weight: 800;
          font-family: var(--font-display);
          display: grid; place-items: center;
          box-shadow: 0 0 12px var(--cyan-glow);
        }
        .navbar__hamburger {
          display: none;
          flex-direction: column; gap: 5px;
          background: none; border: none; cursor: pointer; padding: 6px;
        }
        .navbar__hamburger span {
          display: block; width: 22px; height: 2px;
          background: var(--text); border-radius: 99px;
          transition: 0.3s;
        }
        @media (max-width: 900px) {
          .navbar__search { max-width: 180px; }
          .navbar__nav {
            display: none;
            position: fixed; top: 70px; left: 0; right: 0;
            background: var(--bg-2);
            flex-direction: column; padding: 24px; gap: 12px;
            border-bottom: 1px solid var(--border);
          }
          .navbar__nav.open { display: flex; }
          .navbar__hamburger { display: flex; }
        }
        @media (max-width: 520px) {
          .navbar__search { display: none; }
        }
      `}</style>
    </header>
  );
}
