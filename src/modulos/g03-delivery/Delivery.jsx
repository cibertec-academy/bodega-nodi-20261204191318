// Grupo 03 · 🛵 Delivery
// El cliente pide a domicilio y sabe cuánto pagará.
// Trabaja SOLO en esta carpeta: src/modulos/g03-delivery/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Delivery() {
  return (
    <>
      <div className="columnas" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="tarjeta">
          <h3>Datos de envío</h3>
          <div className="form">
            <div className="fila">
              <div className="campo">
                <label>Producto</label>
                <input className="in" defaultValue="🍞 Pan ▾" />
              </div>
              <div className="campo">
                <label>Cant.</label>
                <input className="in" defaultValue="2" />
              </div>
              <button type="button" className="boton">Añadir</button>
            </div>
            <div className="campo">
              <label>Nombre</label>
              <input className="in" defaultValue="Rosa Díaz" />
            </div>
            <div className="campo">
              <label>Celular</label>
              <input className="in" defaultValue="912345678" />
            </div>
            <div className="campo">
              <label>Dirección</label>
              <input className="in" defaultValue="Av. Lima 123" />
            </div>
            <div className="campo">
              <label>Distrito</label>
              <input className="in" defaultValue="Surco ▾" />
            </div>
          </div>
        </div>
        <div className="tarjeta">
          <h3>Tu pedido</h3>
          <table className="tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cant.</th>
                <th className="num">Importe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>🍞 Pan</td>
                <td>2</td>
                <td className="num">S/ 1.00</td>
              </tr>
              <tr>
                <td>🥛 Leche</td>
                <td>1</td>
                <td className="num">S/ 4.20</td>
              </tr>
              <tr>
                <td>🛵 Envío Surco</td>
                <td></td>
                <td className="num">S/ 5.00</td>
              </tr>
            </tbody>
          </table>
          <div className="total">
            <span>Total</span>
            <span>S/ 10.20</span>
          </div>
          <p className="alerta aviso">¡Envío gratis desde S/ 50!</p>
          <div className="fila">
            <button type="button" className="boton">Confirmar pedido</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Delivery;
