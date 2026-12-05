// Grupo 09 · 🚚 Proveedores
// La bodega pide mercadería y sabe cuánto gastará.
// Trabaja SOLO en esta carpeta: src/modulos/g09-proveedores/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Proveedores() {
  return (
    <>
      <div className="columnas" style={{ gridTemplateColumns: "1fr 1.2fr" }}>
        <div className="tarjeta">
          <h3>Nuevo proveedor</h3>
          <div className="form">
            <div className="campo">
              <label>RUC</label>
              <input className="in" defaultValue="20123456789" />
            </div>
            <div className="campo">
              <label>Razón social</label>
              <input className="in" defaultValue="Distribuidora Lima SAC" />
            </div>
            <div className="campo">
              <label>Celular</label>
              <input className="in" defaultValue="987654321" />
            </div>
            <div className="fila">
              <button type="button" className="boton">Guardar</button>
            </div>
          </div>
        </div>
        <div className="tarjeta">
          <h3>Proveedores (2)</h3>
          <table className="tabla">
            <thead>
              <tr>
                <th>RUC</th>
                <th>Razón social</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>20123456789</td>
                <td>Distribuidora Lima SAC</td>
              </tr>
              <tr>
                <td>10456789123</td>
                <td>Panadería San Juan</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Proveedores;
