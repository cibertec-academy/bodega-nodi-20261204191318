// Grupo 03 · 🧾 Pedidos
// Doña Rosa sigue los pedidos que le hacen por celular.
// Trabaja SOLO en esta carpeta: src/modulos/g03-pedidos/  · Datos: public/pedidos.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <FilaPedido cliente celular estado monto /> y la etiqueta «Envío gratis» con && (monto >= 50).
//   2. useEffect + fetch("/pedidos.json") y la lista con map + key.
//   3. Botones de estado con onClick + useState + filter.
//   4. Buscador por cliente con onChange, junto con los botones.
//   5. Formulario controlado: Cliente, Celular y Monto (S/). «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. Celular: /^9\d{8}$/ → «El celular empieza con 9 y tiene 9 dígitos.»
//   7. KPIs: Pedidos (length), Total pedido (reduce: monto) y Con envío gratis (filter: monto >= 50).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Pedidos() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Pedidos</span>
        </div>
        <div className="kpi">
          <b>S/ 329.90</b>
          <span>Total pedido</span>
        </div>
        <div className="kpi">
          <b>3</b>
          <span>Con envío gratis</span>
        </div>
      </div>
      <div className="tarjeta">
        <h3>Nuevo pedido</h3>
        <div className="fila">
          <div className="campo">
            <label>Cliente</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Celular</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Monto (S/)</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
      </div>
      <div className="tarjeta">
        <div className="campo">
          <label>Buscar</label>
          <input className="in" placeholder="Escribe un cliente…" />
        </div>
        <div className="filtros">
          <button type="button" className="filtro activo">Todos</button>
          <button type="button" className="filtro">Pendiente</button>
          <button type="button" className="filtro">En camino</button>
          <button type="button" className="filtro">Entregado</button>
        </div>
        <b>8 pedidos</b>
        <table className="tabla">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Celular</th>
              <th>Estado</th>
              <th className="num">Monto</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ana Torres</td>
              <td>987654321</td>
              <td>Pendiente</td>
              <td className="num">S/ 45.50</td>
              <td></td>
            </tr>
            <tr>
              <td>Luis Ramos</td>
              <td>912345678</td>
              <td>En camino</td>
              <td className="num">S/ 62.00</td>
              <td>
                <span className="etiqueta aviso">Envío gratis</span>
              </td>
            </tr>
            <tr>
              <td>Rosa Medina</td>
              <td>998877665</td>
              <td>Entregado</td>
              <td className="num">S/ 18.90</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Pedidos;
