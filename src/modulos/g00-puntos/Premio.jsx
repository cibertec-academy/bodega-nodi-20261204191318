// Una tarjeta de premio. puntos = los del cliente (null si aún no hay cliente).
function Premio({ premio, puntos, onCanjear }) {
  const alcanza = puntos === null || puntos >= premio.puntos;

  return (
    <div className="producto">
      {premio.nuevo && <span className="estrella">¡Nuevo!</span>}
      <span className="foto">{premio.foto}</span>
      <b>{premio.nombre}</b>
      <span className="precio">{premio.puntos} pts</span>
      <button type="button" className={alcanza ? "boton" : "boton apagado"} onClick={() => onCanjear(premio)}>
        Canjear
      </button>
    </div>
  );
}

export default Premio;
