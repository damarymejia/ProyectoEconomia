// src/components/PopupPromo.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function PopupPromo() {
  const [visible, setVisible] = useState(false);
  const [tiempo, setTiempo] = useState({ h: 2, m: 59, s: 45 });
  const navigate = useNavigate();

  useEffect(() => {
    const ya = sessionStorage.getItem("md_popup");
    if (!ya) {
      const t = setTimeout(() => setVisible(true), 8000);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setTiempo((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 0, m: 0, s: 0 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [visible]);

  const cerrar = () => {
    setVisible(false);
    sessionStorage.setItem("md_popup", "1");
  };

  const ver = () => {
    cerrar();
    navigate("/catalogo?cat=laptops");
  };

  if (!visible) return null;

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="popup-overlay" onClick={cerrar}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <button className="popup__close" onClick={cerrar}>✕</button>
        <div className="popup__badge">Oferta del dia</div>
        <h2 className="popup__titulo">Hasta 30% OFF</h2>
        <p className="popup__sub">En laptops y monitores seleccionados.</p>
        <div className="popup__timer">
          <div className="timer-block"><span>{pad(tiempo.h)}</span><label>hrs</label></div>
          <div className="timer-sep">:</div>
          <div className="timer-block"><span>{pad(tiempo.m)}</span><label>min</label></div>
          <div className="timer-sep">:</div>
          <div className="timer-block"><span>{pad(tiempo.s)}</span><label>seg</label></div>
        </div>
        <button className="btn btn-primary btn-lg popup__cta" onClick={ver}>Ver ofertas</button>
        <button className="popup__skip" onClick={cerrar}>No me interesa</button>
      </div>

      <style>{`
        .popup-overlay {
          position: fixed; inset: 0; z-index: 9000;
          background: rgba(0,0,0,0.7);
          display: grid; place-items: center;
          animation: fadeIn 0.3s ease;
          backdrop-filter: blur(4px);
        }
        .popup {
          background: var(--bg-2);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-lg);
          padding: 48px 40px;
          max-width: 400px; width: 90%;
          text-align: center;
          position: relative;
          box-shadow: 0 0 80px rgba(0,212,255,0.15);
          animation: fadeUp 0.4s ease;
        }
        .popup__close {
          position: absolute; top: 16px; right: 16px;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          color: var(--text-dim); cursor: pointer;
          width: 32px; height: 32px; font-size: 0.85rem;
          transition: 0.2s;
        }
        .popup__close:hover { color: var(--red); border-color: var(--red); }
        .popup__badge {
          display: inline-block;
          background: var(--red); color: #fff;
          padding: 4px 14px; border-radius: 99px;
          font-size: 0.7rem; font-weight: 800;
          letter-spacing: 0.1em; text-transform: uppercase;
          font-family: var(--font-display);
          margin-bottom: 16px;
        }
        .popup__titulo {
          font-size: 2.5rem; font-weight: 800;
          background: linear-gradient(135deg, var(--cyan), #fff);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          margin-bottom: 8px;
        }
        .popup__sub { color: var(--text-dim); margin-bottom: 24px; }
        .popup__timer {
          display: flex; align-items: center; justify-content: center;
          gap: 8px; margin-bottom: 28px;
        }
        .timer-block { text-align: center; }
        .timer-block span {
          display: block;
          background: var(--surface);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-sm);
          padding: 10px 16px;
          font-family: var(--font-display);
          font-size: 1.5rem; font-weight: 800;
          color: var(--cyan);
          min-width: 64px;
        }
        .timer-block label { font-size: 0.65rem; color: var(--text-muted); margin-top: 4px; display: block; }
        .timer-sep { font-size: 1.5rem; font-weight: 800; color: var(--cyan); margin-top: -8px; }
        .popup__cta { width: 100%; justify-content: center; margin-bottom: 12px; }
        .popup__skip {
          background: none; border: none; color: var(--text-muted);
          font-size: 0.8rem; cursor: pointer; text-decoration: underline; transition: color 0.2s;
        }
        .popup__skip:hover { color: var(--text); }
      `}</style>
    </div>
  );
}
