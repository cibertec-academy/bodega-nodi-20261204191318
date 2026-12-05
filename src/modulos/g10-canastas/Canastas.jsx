// Grupo 10 · 🧺 Canastas
// La bodega arma canastas de productos con descuento.
// Trabaja SOLO en esta carpeta: src/modulos/g10-canastas/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Canastas() {
  return (
    <>
      <div className="columnas" style={{ gridTemplateColumns: "1fr 1.15fr" }}>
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
                  <button type="button" className="boton">Añadir</button>
                </td>
              </tr>
              <tr>
                <td>🥛</td>
                <td>Leche</td>
                <td className="num">S/ 4.20</td>
                <td>
                  <button type="button" className="boton">Añadir</button>
                </td>
              </tr>
              <tr>
                <td>🥚</td>
                <td>Huevo</td>
                <td className="num">S/ 0.60</td>
                <td>
                  <button type="button" className="boton">Añadir</button>
                </td>
              </tr>
              <tr>
                <td>🍚</td>
                <td>Arroz</td>
                <td className="num">S/ 3.80</td>
                <td>
                  <button type="button" className="boton">Añadir</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tarjeta">
          <h3>Nueva canasta</h3>
          <div className="campo">
            <label>Nombre</label>
            <input className="in" defaultValue="Canasta desayuno" />
          </div>
          <table className="tabla">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cant.</th>
                <th className="num">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>🍞 Pan</td>
                <td>− 4 +</td>
                <td className="num">S/ 2.00</td>
              </tr>
              <tr>
                <td>🥛 Leche</td>
                <td>− 1 +</td>
                <td className="num">S/ 4.20</td>
              </tr>
              <tr>
                <td>🥚 Huevo</td>
                <td>− 6 +</td>
                <td className="num">S/ 3.60</td>
              </tr>
            </tbody>
          </table>
          <div className="total">
            <span>Precio normal</span>
            <span>S/ 9.80</span>
          </div>
          <div className="total">
            <span>Con −10 %</span>
            <span>S/ 8.82</span>
          </div>
          <div className="fila">
            <button type="button" className="boton">Guardar canasta</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Canastas;
