// Grupo 04 · 💵 Ventas
// Doña Rosa ve lo que vendió hoy y cómo le pagaron.
// Trabaja SOLO en esta carpeta: src/modulos/g04-ventas/  · Datos: public/ventas.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <FilaVenta cliente hora pago monto /> y la etiqueta «Venta grande» con && (monto >= 50).
//   2. useEffect + fetch("/ventas.json") y la lista con map + key.
//   3. Botones de pago con onClick + useState + filter.
//   4. Buscador por cliente con onChange, junto con los botones.
//   5. Formulario controlado: Cliente, Hora y Monto (S/). «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. Hora: /^([01]\d|2[0-3]):[0-5]\d$/ → «Hora como 09:30»
//   7. KPIs: Ventas (length), Total vendido (reduce: monto) y Ventas grandes (filter: monto >= 50).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Ventas() {
  return (
    <>
      <div className="columnas" style={{ gridTemplateColumns: "1fr 2.2fr" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="kpis" style={{ gridTemplateColumns: "1fr" }}>
            <div className="kpi">
              <b>8</b>
              <span>Ventas</span>
            </div>
            <div className="kpi">
              <b>S/ 304.10</b>
              <span>Total vendido</span>
            </div>
            <div className="kpi">
              <b>3</b>
              <span>Ventas grandes</span>
            </div>
          </div>
          <div className="tarjeta form">
            <h3>Nueva venta</h3>
            <div className="campo">
              <label>Cliente</label>
              <input className="in" />
            </div>
            <div className="campo">
              <label>Hora</label>
              <input className="in" placeholder="09:30" />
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
            <button type="button" className="filtro">Efectivo</button>
            <button type="button" className="filtro">Yape</button>
            <button type="button" className="filtro">Tarjeta</button>
          </div>
          <b>8 ventas</b>
          <table className="tabla">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Hora</th>
                <th>Pago</th>
                <th className="num">Monto</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ana Torres</td>
                <td>08:15</td>
                <td>Yape</td>
                <td className="num">S/ 23.50</td>
                <td></td>
              </tr>
              <tr>
                <td>Luis Ramos</td>
                <td>09:02</td>
                <td>Efectivo</td>
                <td className="num">S/ 8.20</td>
                <td></td>
              </tr>
              <tr>
                <td>Rosa Medina</td>
                <td>10:40</td>
                <td>Tarjeta</td>
                <td className="num">S/ 64.00</td>
                <td>
                  <span className="etiqueta aviso">Venta grande</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Ventas;
