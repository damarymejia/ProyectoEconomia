// src/context/AppContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("md_carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem("md_usuario");
    return guardado ? JSON.parse(guardado) : null;
  });

  const [historialCompras, setHistorialCompras] = useState(() => {
    const guardado = localStorage.getItem("md_historial");
    return guardado ? JSON.parse(guardado) : [];
  });

  const [analitica, setAnalitica] = useState(() => {
    const guardado = localStorage.getItem("md_analitica");
    return guardado
      ? JSON.parse(guardado)
      : { vistos: {}, agregados: {}, compras: [], totalVentas: 0 };
  });

  const [notificacion, setNotificacion] = useState(null);

  useEffect(() => {
    localStorage.setItem("md_carrito", JSON.stringify(carrito));
  }, [carrito]);

  useEffect(() => {
    localStorage.setItem("md_usuario", JSON.stringify(usuario));
  }, [usuario]);

  useEffect(() => {
    localStorage.setItem("md_historial", JSON.stringify(historialCompras));
  }, [historialCompras]);

  useEffect(() => {
    localStorage.setItem("md_analitica", JSON.stringify(analitica));
  }, [analitica]);

  const mostrarNotificacion = useCallback((mensaje, tipo = "success") => {
    setNotificacion({ mensaje, tipo });
    setTimeout(() => setNotificacion(null), 3000);
  }, []);

  // --- Carrito ---
  const agregarAlCarrito = useCallback((producto, cantidad = 1) => {
    setCarrito((prev) => {
      const existe = prev.find((i) => i.id === producto.id);
      if (existe) {
        return prev.map((i) =>
          i.id === producto.id ? { ...i, cantidad: i.cantidad + cantidad } : i
        );
      }
      return [...prev, { ...producto, cantidad }];
    });
    registrarEvento("agregado", producto.id, producto.nombre);
    mostrarNotificacion(`${producto.nombre} agregado al carrito`);
  }, [mostrarNotificacion]);

  const eliminarDelCarrito = useCallback((id) => {
    setCarrito((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const actualizarCantidad = useCallback((id, cantidad) => {
    if (cantidad < 1) return;
    setCarrito((prev) =>
      prev.map((i) => (i.id === id ? { ...i, cantidad } : i))
    );
  }, []);

  const vaciarCarrito = useCallback(() => setCarrito([]), []);

  const totalCarrito = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
  const cantidadCarrito = carrito.reduce((acc, i) => acc + i.cantidad, 0);

  // --- Usuario ---
  const registrarUsuario = useCallback((datos) => {
    const nuevoUsuario = { ...datos, fechaRegistro: new Date().toISOString() };
    setUsuario(nuevoUsuario);
    mostrarNotificacion("Bienvenido a Mundo Digital");
  }, [mostrarNotificacion]);

  const cerrarSesion = useCallback(() => {
    setUsuario(null);
    mostrarNotificacion("Sesión cerrada", "info");
  }, [mostrarNotificacion]);

  // --- Analítica ---
  const registrarEvento = (tipo, productoId, nombre) => {
    setAnalitica((prev) => {
      const nuevo = { ...prev };
      if (tipo === "visto") {
        nuevo.vistos = { ...nuevo.vistos, [productoId]: (nuevo.vistos[productoId] || 0) + 1 };
      }
      if (tipo === "agregado") {
        nuevo.agregados = { ...nuevo.agregados, [productoId]: (nuevo.agregados[productoId] || 0) + 1 };
      }
      return nuevo;
    });
  };

  const registrarCompra = useCallback((orden) => {
    setHistorialCompras((prev) => [orden, ...prev]);
    setAnalitica((prev) => ({
      ...prev,
      compras: [...prev.compras, orden],
      totalVentas: prev.totalVentas + orden.total,
    }));
  }, []);

  const registrarVisto = useCallback((productoId) => {
    registrarEvento("visto", productoId);
  }, []);

  return (
    <AppContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        actualizarCantidad,
        vaciarCarrito,
        totalCarrito,
        cantidadCarrito,
        usuario,
        registrarUsuario,
        cerrarSesion,
        historialCompras,
        registrarCompra,
        analitica,
        registrarVisto,
        notificacion,
        mostrarNotificacion,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
