// Grupo 04 · 🙋 Clientes
// La bodega conoce a sus clientes frecuentes.
// Trabaja SOLO en esta carpeta: src/modulos/g04-clientes/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Clientes() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>3</b>
          <span>clientes</span>
        </div>
        <div className="kpi">
          <b>2</b>
          <span>con su favorito en oferta</span>
        </div>
      </div>
      <div className="fila">
        <div className="campo">
          <label>Buscar</label>
          <input className="in" placeholder="Nombre o DNI…" />
        </div>
        <button type="button" className="boton">+ Nuevo cliente</button>
      </div>
      <table className="tabla">
        <thead>
          <tr>
            <th>DNI</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Favorito</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>45678912</td>
            <td>Luis Rojas</td>
            <td>luis@mail.com</td>
            <td>🥛 Leche</td>
            <td>
              <button type="button" className="boton secundario">Ver</button>
            </td>
          </tr>
          <tr>
            <td>70123456</td>
            <td>Rosa Díaz</td>
            <td>rosa@mail.com</td>
            <td>🍞 Pan</td>
            <td>
              <button type="button" className="boton secundario">Ver</button>
            </td>
          </tr>
          <tr>
            <td>41234567</td>
            <td>Ana Quispe</td>
            <td>ana@mail.com</td>
            <td>🥛 Leche</td>
            <td>
              <button type="button" className="boton secundario">Ver</button>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export default Clientes;
