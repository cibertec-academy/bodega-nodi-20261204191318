// Grupo 06 · 📦 Inventario
// La bodega sabe qué tiene y qué le falta.
// Trabaja SOLO en esta carpeta: src/modulos/g06-inventario/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Inventario() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>12</b>
          <span>productos</span>
        </div>
        <div className="kpi">
          <b>475</b>
          <span>unidades</span>
        </div>
        <div className="kpi">
          <b>2</b>
          <span>con stock bajo</span>
        </div>
      </div>
      <div className="filtros">
        <button type="button" className="filtro">Todos</button>
        <button type="button" className="filtro activo">Stock bajo</button>
      </div>
      <table className="tabla">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Categoría</th>
            <th className="num">Stock</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>🐟 Atún</td>
            <td>Conservas</td>
            <td className="num">4</td>
            <td>
              <span className="etiqueta error">Bajo</span>
            </td>
          </tr>
          <tr>
            <td>🍫 Chocolate</td>
            <td>Golosinas</td>
            <td className="num">3</td>
            <td>
              <span className="etiqueta error">Bajo</span>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export default Inventario;
