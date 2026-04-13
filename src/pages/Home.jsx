// src/pages/Home.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { productos as todosProductos, banners, categorias } from "../data/productos";
import TarjetaProducto from "../components/TarjetaProducto";

export default function Home() {
  const [bannerActivo, setBannerActivo] = useState(0);
  const navigate = useNavigate();

  // Carrusel automático
  useEffect(() => {
    const t = setInterval(() => setBannerActivo((p) => (p + 1) % banners.length), 5000);
    return () => clearInterval(t);
  }, []);

  const destacados = todosProductos.filter((p) => p.etiqueta === "oferta").slice(0, 4);
  const masVendidos = [...todosProductos].sort((a, b) => b.ventas - a.ventas).slice(0, 4);
  const nuevos = todosProductos.filter((p) => p.etiqueta === "nuevo").slice(0, 4);

  const banner = banners[bannerActivo];

  return (
    <div className="page home">
      {/* HERO / BANNER */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__inner">
          <div className="hero__content anim-fade-up">
            <div className="hero__chip">Oferta especial</div>
            <h1 className="hero__titulo">{banner.titulo}</h1>
            <p className="hero__sub">{banner.subtitulo}</p>
            <div className="hero__btns">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate(`/catalogo?cat=${banner.categoria}`)}
              >
                {banner.cta}
              </button>
              <Link to="/catalogo" className="btn btn-outline btn-lg">
                Ver catalogo
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__orb" />
            <div className="hero__card-float">
              <p className="hero__card-label">Producto destacado</p>
              <p className="hero__card-name">{todosProductos[0].nombre}</p>
              <p className="hero__card-price">L. {todosProductos[0].precio.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Indicadores de carrusel */}
        <div className="hero__dots">
          {banners.map((_, i) => (
            <button
              key={i}
              className={`hero__dot${i === bannerActivo ? " active" : ""}`}
              onClick={() => setBannerActivo(i)}
            />
          ))}
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="section container">
        <h2 className="seccion-titulo">Explora por <span>categoría</span></h2>
        <p className="seccion-subtitulo">Encuentra lo que necesitas de forma rapida</p>

        <div className="cats-grid">
          {categorias.filter((c) => c.id !== "todos").map((cat) => (
            <Link
              key={cat.id}
              to={`/catalogo?cat=${cat.id}`}
              className="cat-card"
            >
              <div className="cat-card__icon">
                {iconCat(cat.id)}
              </div>
              <span>{cat.nombre}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* OFERTAS */}
      <section className="section container">
        <div className="seccion-header">
          <div>
            <h2 className="seccion-titulo">Ofertas <span>especiales</span></h2>
            <p className="seccion-subtitulo">Descuentos por tiempo limitado</p>
          </div>
          <Link to="/catalogo?etiqueta=oferta" className="btn btn-outline btn-sm">
            Ver todas
          </Link>
        </div>

        <div className="grid-productos">
          {destacados.map((p) => (
            <TarjetaProducto key={p.id} producto={p} />
          ))}
        </div>
      </section>

      {/* BANNER INTERMEDIO */}
      <section className="banner-mid container">
        <div className="banner-mid__inner">
          <div className="banner-mid__glow" />
          <h2>Envio gratis en compras mayores a L. 2,000</h2>
          <p>Aplica para todo el pais. Entrega en 3-5 dias habiles.</p>
          <Link to="/catalogo" className="btn btn-primary">
            Comprar ahora
          </Link>
        </div>
      </section>

      {/* MAS VENDIDOS */}
      <section className="section container">
        <div className="seccion-header">
          <div>
            <h2 className="seccion-titulo">Mas <span>vendidos</span></h2>
            <p className="seccion-subtitulo">Los favoritos de nuestros clientes</p>
          </div>
          <Link to="/catalogo" className="btn btn-outline btn-sm">
            Ver catalogo
          </Link>
        </div>

        <div className="grid-productos">
          {masVendidos.map((p) => (
            <TarjetaProducto key={p.id} producto={p} />
          ))}
        </div>
      </section>

      {/* NUEVOS PRODUCTOS */}
      <section className="section container">
        <div className="seccion-header">
          <div>
            <h2 className="seccion-titulo">Recien <span>llegados</span></h2>
            <p className="seccion-subtitulo">Lo ultimo en tecnologia</p>
          </div>
          <Link to="/catalogo?etiqueta=nuevo" className="btn btn-outline btn-sm">
            Ver nuevos
          </Link>
        </div>

        <div className="grid-productos">
          {nuevos.map((p) => (
            <TarjetaProducto key={p.id} producto={p} />
          ))}
        </div>
      </section>

      {/* VENTAJAS */}
      <section className="section container">
        <div className="ventajas">
          {[
            { ico: "", t: "Envio rapido", d: "3-5 dias a todo el pais" },
            { ico: "", t: "Compra segura", d: "Tus datos estan protegidos" },
            { ico: "", t: "Devoluciones", d: "30 dias sin preguntas" },
            { ico: "", t: "Soporte 24/7", d: "Siempre disponibles" },
          ].map((v) => (
            <div key={v.t} className="ventaja">
              <div className="ventaja__ico">{v.ico}</div>
              <div>
                <p className="ventaja__t">{v.t}</p>
                <p className="ventaja__d">{v.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      
    </div>
  );
}

function iconCat(id) {
  const icons = {
    laptops: "",
    celulares: "",
    tablets: "",
    monitores: "",
    accesorios: "",
    almacenamiento: "",
    wearables: "",
    redes: "",
  };
  return icons[id] || "";
}