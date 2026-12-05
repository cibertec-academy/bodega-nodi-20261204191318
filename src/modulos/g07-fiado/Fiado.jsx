// Grupo 07 · 📒 Fiado
// El cuaderno de fiados de la bodega, sin borrones.
// Trabaja SOLO en esta carpeta: src/modulos/g07-fiado/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Fiado() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>S/ 23.50</b>
          <span>por cobrar</span>
        </div>
        <div className="kpi">
          <b>3</b>
          <span>clientes deben</span>
        </div>
      </div>
      <table className="tabla">
        <thead>
          <tr>
            <th>Cliente</th>
            <th className="num">Debe</th>
            <th>Último movimiento</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rosa Díaz</td>
            <td className="num">S/ 12.00</td>
            <td>Pago S/ 4.00</td>
            <td>
              <button type="button" className="boton secundario">Ver</button>
            </td>
          </tr>
          <tr>
            <td>Luis Rojas</td>
            <td className="num">S/ 7.50</td>
            <td>Fiado Fideos x2</td>
            <td>
              <button type="button" className="boton secundario">Ver</button>
            </td>
          </tr>
          <tr>
            <td>Ana Quispe</td>
            <td className="num">S/ 4.00</td>
            <td>Fiado Leche x1</td>
            <td>
              <button type="button" className="boton secundario">Ver</button>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export default Fiado;
