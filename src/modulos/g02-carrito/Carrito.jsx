// Grupo 02 · 🛒 Carrito
// El cliente arma su compra y ve el total al instante.
// Trabaja SOLO en esta carpeta: src/modulos/g02-carrito/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Carrito() {
  return (
    <>
      <div className="columnas" style={{ gridTemplateColumns: "1fr 1.1fr" }}>
        <div className="tarjeta">
          <h3>Productos</h3>
          <table className="tabla">
            <thead>
              <tr>
                <th></th>
                <th>Producto</th>
                <th className="num">Precio</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>🍞</td>
                <td>Pan</td>
                <td className="num">S/ 0.50</td>
                <td>
                  <button type="button" className="boton">Agregar</button>
                </td>
              </tr>
              <tr>
                <td>🥛</td>
                <td>Leche</td>
                <td className="num">S/ 4.20</td>
                <td>
                  <button type="button" className="boton">Agregar</button>
                </td>
              </tr>
              <tr>
                <td>🍚</td>
                <td>Arroz</td>
                <td className="num">S/ 3.80</td>
                <td>
                  <button type="button" className="boton">Agregar</button>
                </td>
              </tr>
              <tr>
                <td>🥚</td>
                <td>Huevo</td>
                <td className="num">S/ 0.60</td>
                <td>
                  <button type="button" className="boton">Agregar</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tarjeta">
          <h3>Tu carrito (3)</h3>
          <table className="tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cant.</th>
                <th className="num">Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>🍞 Pan</td>
                <td>− 2 +</td>
                <td className="num">S/ 1.00</td>
                <td>🗑</td>
              </tr>
              <tr>
                <td>🥛 Leche</td>
                <td>− 1 +</td>
                <td className="num">S/ 4.20</td>
                <td>🗑</td>
              </tr>
            </tbody>
          </table>
          <div className="total">
            <span>Total</span>
            <span>S/ 5.20</span>
          </div>
          <div className="fila">
            <button type="button" className="boton secundario">Vaciar</button>
            <button type="button" className="boton">Pagar</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Carrito;
