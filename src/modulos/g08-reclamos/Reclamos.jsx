// Grupo 08 · 📝 Reclamos
// El libro de reclamaciones que toda bodega debe tener.
// Trabaja SOLO en esta carpeta: src/modulos/g08-reclamos/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Reclamos() {
  return (
    <>
      <div className="tarjeta">
        <h3>Libro de reclamaciones</h3>
        <div className="form">
          <div className="fila">
            <div className="campo">
              <label>DNI</label>
              <input className="in" defaultValue="70123456" />
            </div>
            <div className="campo">
              <label>Nombre</label>
              <input className="in" defaultValue="Rosa Díaz" />
            </div>
            <div className="campo">
              <label>Correo</label>
              <input className="in" defaultValue="rosa@mail.com" />
            </div>
          </div>
          <div className="fila">
            <div className="campo">
              <label>Producto</label>
              <input className="in" defaultValue="🥛 Leche ▾" />
            </div>
            <div className="campo">
              <label>Tipo</label>
              <div className="filtros">
                <button type="button" className="filtro activo">Reclamo</button>
                <button type="button" className="filtro">Queja</button>
              </div>
            </div>
          </div>
          <div className="campo">
            <label>Detalle</label>
            <input className="in" defaultValue="La leche llegó vencida…" />
            <p className="ayuda">25 letras · mínimo 20</p>
          </div>
          <div className="fila">
            <button type="button" className="boton">Enviar</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reclamos;
