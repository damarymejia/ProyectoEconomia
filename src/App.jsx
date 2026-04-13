// src/App.jsx
import { Routes, Route } from "react-router-dom";
import { useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Producto from "./pages/Producto";
import Carrito from "./pages/Carrito";
import Checkout from "./pages/Checkout";
import Confirmacion from "./pages/Confirmacion";
import Politicas from "./pages/Politicas";
import Admin from "./pages/Admin";
import Usuario from "./pages/Usuario";
import PopupPromo from "./components/PopupPromo";

export default function App() {
  const { notificacion } = useApp();

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/producto/:id" element={<Producto />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmacion" element={<Confirmacion />} />
          <Route path="/politicas" element={<Politicas />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/cuenta" element={<Usuario />} />
        </Routes>
      </main>
      <Footer />
      {notificacion && <Toast mensaje={notificacion.mensaje} tipo={notificacion.tipo} />}
      <PopupPromo />
    </>
  );
}
