// src/components/Toast.jsx
export default function Toast({ mensaje, tipo = "success" }) {
  const iconos = {
    success: "✓",
    error: "✕",
    info: "i",
  };
  return (
    <div className={`toast ${tipo}`}>
      <span style={{ fontWeight: 800, fontSize: "1rem" }}>{iconos[tipo]}</span>
      {mensaje}
    </div>
  );
}
