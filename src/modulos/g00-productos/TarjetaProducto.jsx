// Tarea 1: componente con props y condicional &&
function TarjetaProducto({ nombre, categoria, precio, stock, foto }) {
  return (
    <div className="producto">
      {stock === 0 && <span className="estrella">Agotado</span>}
      <span className="foto">{foto}</span>
      <b>{nombre}</b>
      <small>{categoria} · {stock} und.</small>
      <span className="precio">S/ {precio.toFixed(2)}</span>
    </div>
  );
}

export default TarjetaProducto;
