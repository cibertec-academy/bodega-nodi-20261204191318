// Grupo 04 · 💵 Ventas
// Doña Rosa ve lo que vendió hoy y cómo le pagaron.
// Trabaja SOLO en esta carpeta: src/modulos/g04-ventas/  · Datos: public/ventas.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaVenta cliente hora pago monto /> y la etiqueta «Venta grande» con && (monto >= 50).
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
      <div className="kpis">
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
      <div className="columnas" style={{ gridTemplateColumns: "2fr 1fr" }}>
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
          <div className="grilla">
            <div className="producto">
              <span className="foto">💵</span>
              <b>Ana Torres</b>
              <small>Yape · 08:15</small>
              <span className="precio">S/ 23.50</span>
            </div>
            <div className="producto">
              <span className="foto">💵</span>
              <b>Luis Ramos</b>
              <small>Efectivo · 09:02</small>
              <span className="precio">S/ 8.20</span>
            </div>
            <div className="producto">
              <span className="estrella">Venta grande</span>
              <span className="foto">💵</span>
              <b>Rosa Medina</b>
              <small>Tarjeta · 10:40</small>
              <span className="precio">S/ 64.00</span>
            </div>
            <div className="producto">
              <span className="foto">💵</span>
              <b>Jorge Paz</b>
              <small>Yape · 11:25</small>
              <span className="precio">S/ 12.00</span>
            </div>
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
    </>
  );
}

export default Ventas;
