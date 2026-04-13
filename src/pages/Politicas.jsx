// src/pages/Politicas.jsx
import { useState } from "react";

const SECCIONES = [
  {
    id: "devoluciones",
    titulo: "Politicas de Devolucion",
    contenido: [
      {
        sub: "Plazo de devolucion",
        texto: "Aceptamos devoluciones dentro de los 30 dias naturales posteriores a la fecha de recepcion del producto. El articulo debe estar en su estado original, sin uso, en su empaque original y con todos los accesorios incluidos.",
      },
      {
        sub: "Proceso de devolucion",
        texto: "Para iniciar una devolucion, contacta a nuestro equipo de soporte con tu numero de orden. Una vez aprobada la solicitud, recibirás instrucciones para enviar el producto. El reembolso se realizara en un plazo de 5-10 dias habiles.",
      },
      {
        sub: "Productos no elegibles",
        texto: "No se aceptan devoluciones en productos con evidencia de uso, danos causados por el usuario, software activado, productos en oferta especial marcada como 'venta final', ni articulos de higiene personal.",
      },
      {
        sub: "Garantia de productos",
        texto: "Todos nuestros productos cuentan con garantia del fabricante. Si el producto presenta un defecto de fabrica dentro del periodo de garantia, nos encargamos de coordinar la reparacion o reemplazo sin costo adicional.",
      },
    ],
  },
  {
    id: "terminos",
    titulo: "Terminos y Condiciones",
    contenido: [
      {
        sub: "Aceptacion de terminos",
        texto: "Al acceder y utilizar la plataforma de Mundo Digital, usted acepta cumplir con estos terminos y condiciones. Si no esta de acuerdo con alguna de las disposiciones, le pedimos que no utilice nuestros servicios.",
      },
      {
        sub: "Uso del sitio",
        texto: "El sitio es de uso exclusivo para fines personales y comerciales legitimos. Esta prohibido el uso del sitio para actividades ilegales, fraude, distribucion de malware, o cualquier actividad que danie o interfiera con nuestros servicios.",
      },
      {
        sub: "Precios y disponibilidad",
        texto: "Los precios pueden cambiar sin previo aviso. Nos reservamos el derecho de cancelar pedidos en caso de errores de precio o falta de disponibilidad. En tal caso, se notificara al cliente y se realizara el reembolso completo.",
      },
      {
        sub: "Limitacion de responsabilidad",
        texto: "Mundo Digital no sera responsable por danos indirectos, incidentales o consecuentes derivados del uso o la imposibilidad de uso de nuestros productos o servicios. La responsabilidad maxima se limita al valor del pedido afectado.",
      },
      {
        sub: "Modificaciones",
        texto: "Nos reservamos el derecho de modificar estos terminos en cualquier momento. Los cambios entraran en vigor inmediatamente despues de su publicacion en el sitio. El uso continuo del sitio constituye la aceptacion de los nuevos terminos.",
      },
    ],
  },
  {
    id: "privacidad",
    titulo: "Aviso de Privacidad",
    contenido: [
      {
        sub: "Datos que recopilamos",
        texto: "Recopilamos informacion que usted nos proporciona directamente: nombre, correo electronico, direccion de envio, telefono y metodo de pago. Tambien recopilamos datos de navegacion como paginas visitadas, productos vistos y tiempo de sesion para mejorar su experiencia.",
      },
      {
        sub: "Uso de la informacion",
        texto: "Utilizamos su informacion para procesar pedidos, enviar confirmaciones, ofrecer soporte al cliente, personalizar su experiencia de compra y enviar comunicaciones de marketing (solo con su consentimiento previo).",
      },
      {
        sub: "Comparticion de datos",
        texto: "No vendemos ni alquilamos su informacion personal a terceros. Podemos compartir datos con proveedores de servicios que nos asisten en la operacion del sitio (procesadores de pago, empresas de logistica), bajo acuerdos de confidencialidad.",
      },
      {
        sub: "Seguridad de datos",
        texto: "Implementamos medidas tecnicas y organizativas para proteger su informacion. Utilizamos cifrado SSL para la transmision de datos sensibles. Sin embargo, ningun sistema es 100% seguro, por lo que le recomendamos tomar precauciones adicionales.",
      },
      {
        sub: "Sus derechos",
        texto: "Tiene derecho a acceder, rectificar, cancelar u oponerse al tratamiento de sus datos personales. Para ejercer estos derechos, comuniquese con nosotros a traves de nuestros canales de contacto. Atenderemos su solicitud en un plazo maximo de 20 dias habiles.",
      },
      {
        sub: "Cookies",
        texto: "Utilizamos cookies para mejorar la funcionalidad del sitio y analizar el trafico. Puede configurar su navegador para rechazar las cookies, aunque esto puede afectar algunas funciones del sitio. Continuando en el sitio, acepta el uso de cookies.",
      },
    ],
  },
];

export default function Politicas() {
  const [activa, setActiva] = useState("devoluciones");
  const seccion = SECCIONES.find((s) => s.id === activa);

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        <h1 className="seccion-titulo" style={{ marginBottom: 8 }}>
          Informacion <span>legal</span>
        </h1>
        <p className="seccion-subtitulo">Conoce nuestras politicas y condiciones de uso.</p>

        <div className="pol-layout">
          {/* Sidebar */}
          <nav className="pol-nav">
            {SECCIONES.map((s) => (
              <button
                key={s.id}
                className={`pol-nav-btn${activa === s.id ? " active" : ""}`}
                onClick={() => setActiva(s.id)}
              >
                {s.titulo}
              </button>
            ))}
          </nav>

          {/* Contenido */}
          <div className="pol-contenido anim-fade-in" key={activa}>
            <h2 className="pol-titulo">{seccion.titulo}</h2>
            {seccion.contenido.map((bloque, i) => (
              <div key={i} className="pol-bloque">
                <h3 className="pol-sub">{bloque.sub}</h3>
                <p className="pol-texto">{bloque.texto}</p>
              </div>
            ))}
            <div className="pol-contacto">
              <p>¿Tienes dudas sobre nuestras politicas?</p>
              <a href="mailto:contacto@mundodigital.com" className="btn btn-outline btn-sm">
                Contactar soporte
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .pol-layout {
          display: grid; grid-template-columns: 260px 1fr;
          gap: 40px; align-items: start; margin-top: 40px;
        }
        .pol-nav {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 12px;
          display: flex; flex-direction: column; gap: 4px;
          position: sticky; top: 100px;
        }
        .pol-nav-btn {
          background: none; border: none;
          padding: 12px 16px; border-radius: var(--radius-sm);
          text-align: left; cursor: pointer;
          font-size: 0.875rem; font-weight: 600;
          color: var(--text-dim); transition: 0.2s;
          font-family: var(--font-display);
        }
        .pol-nav-btn:hover { color: var(--text); background: var(--surface-2); }
        .pol-nav-btn.active { background: var(--cyan-dim); color: var(--cyan); }
        .pol-contenido {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 40px;
        }
        .pol-titulo {
          font-size: 1.6rem; font-weight: 800;
          margin-bottom: 32px; padding-bottom: 20px;
          border-bottom: 1px solid var(--border);
        }
        .pol-bloque { margin-bottom: 28px; }
        .pol-sub {
          font-family: var(--font-display);
          font-size: 0.85rem; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
          color: var(--cyan); margin-bottom: 10px;
        }
        .pol-texto { color: var(--text-dim); line-height: 1.8; font-size: 0.9rem; }
        .pol-contacto {
          margin-top: 40px;
          background: var(--surface-2);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius);
          padding: 20px 24px;
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
        }
        .pol-contacto p { color: var(--text-dim); font-size: 0.875rem; }
        @media (max-width: 768px) {
          .pol-layout { grid-template-columns: 1fr; }
          .pol-nav { position: static; flex-direction: row; flex-wrap: wrap; }
          .pol-contenido { padding: 24px; }
          .pol-contacto { flex-direction: column; text-align: center; }
        }
      `}</style>
    </div>
  );
}
