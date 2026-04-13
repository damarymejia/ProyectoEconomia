// src/components/Footer.jsx
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="logo-mark">MD</span>
            <span className="logo-text">Mundo<strong>Digital</strong></span>
          </div>
          <p>Tecnología al alcance de todos.<br />Calidad, garantía y los mejores precios.</p>
          <div className="footer__socials">
            <a href="#" aria-label="Facebook" className="social-link">f</a>
            <a href="#" aria-label="Instagram" className="social-link">ig</a>
            <a href="#" aria-label="Twitter" className="social-link">tw</a>
          </div>
        </div>

        <div className="footer__col">
          <h5>Tienda</h5>
          <Link to="/catalogo">Todos los productos</Link>
          <Link to="/catalogo?cat=laptops">Laptops</Link>
          <Link to="/catalogo?cat=celulares">Celulares</Link>
          <Link to="/catalogo?cat=accesorios">Accesorios</Link>
        </div>

        <div className="footer__col">
          <h5>Información</h5>
          <Link to="/politicas">Políticas de devolución</Link>
          <Link to="/politicas">Términos y condiciones</Link>
          <Link to="/politicas">Aviso de privacidad</Link>
          <Link to="/cuenta">Mi cuenta</Link>
        </div>

        <div className="footer__col">
          <h5>Contacto</h5>
          <span>contacto@mundodigital.com</span>
          <span>+504 0000-0000</span>
          <span>Lun-Vie 9:00 - 18:00</span>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© 2024 Mundo Digital. Todos los derechos reservados.</p>
          <p>Hecho con tecnología y pasion.</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--bg-2);
          border-top: 1px solid var(--border);
          margin-top: 80px;
          padding-top: 64px;
        }
        .footer__inner {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 48px;
          padding-bottom: 48px;
        }
        .footer__logo {
          display: flex; align-items: center; gap: 10px; margin-bottom: 16px;
        }
        .footer__brand p {
          color: var(--text-dim); font-size: 0.875rem; line-height: 1.7;
          margin-bottom: 20px;
        }
        .footer__socials { display: flex; gap: 10px; }
        .social-link {
          width: 36px; height: 36px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          display: grid; place-items: center;
          font-size: 0.75rem;
          font-weight: 700;
          font-family: var(--font-display);
          color: var(--text-dim);
          transition: all 0.2s;
          text-transform: uppercase;
        }
        .social-link:hover { border-color: var(--cyan); color: var(--cyan); background: var(--cyan-dim); }
        .footer__col { display: flex; flex-direction: column; gap: 12px; }
        .footer__col h5 {
          font-family: var(--font-display);
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--cyan);
          margin-bottom: 4px;
        }
        .footer__col a, .footer__col span {
          color: var(--text-dim); font-size: 0.875rem; transition: color 0.2s;
        }
        .footer__col a:hover { color: var(--text); }
        .footer__bottom {
          border-top: 1px solid var(--border);
          padding: 20px 0;
        }
        .footer__bottom .container {
          display: flex; justify-content: space-between; align-items: center;
        }
        .footer__bottom p { font-size: 0.8rem; color: var(--text-muted); }
        @media (max-width: 768px) {
          .footer__inner { grid-template-columns: 1fr 1fr; gap: 32px; }
          .footer__bottom .container { flex-direction: column; gap: 6px; text-align: center; }
        }
        @media (max-width: 480px) {
          .footer__inner { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
}
