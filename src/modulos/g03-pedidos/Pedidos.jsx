// Grupo 03 · 🧾 Pedidos
// Doña Rosa sigue los pedidos que le hacen por celular.
// Trabaja SOLO en esta carpeta: src/modulos/g03-pedidos/  · Datos: public/pedidos.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaPedido cliente celular estado monto /> y la etiqueta «Envío gratis» con && (monto >= 50).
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
      <div className="columnas" style={{ gridTemplateColumns: "2fr 1fr" }}>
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
          <div className="grilla">
            <div className="producto">
              <span className="foto">🧾</span>
              <b>Ana Torres</b>
              <small>Pendiente · 987654321</small>
              <span className="precio">S/ 45.50</span>
            </div>
            <div className="producto">
              <span className="estrella">Envío gratis</span>
              <span className="foto">🧾</span>
              <b>Luis Ramos</b>
              <small>En camino · 912345678</small>
              <span className="precio">S/ 62.00</span>
            </div>
            <div className="producto">
              <span className="foto">🧾</span>
              <b>Rosa Medina</b>
              <small>Entregado · 998877665</small>
              <span className="precio">S/ 18.90</span>
            </div>
            <div className="producto">
              <span className="estrella">Envío gratis</span>
              <span className="foto">🧾</span>
              <b>Jorge Paz</b>
              <small>Pendiente · 955443322</small>
              <span className="precio">S/ 80.00</span>
            </div>
          </div>
        </div>
        <div className="tarjeta form">
          <h3>Nuevo pedido</h3>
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
    </>
  );
}

export default Pedidos;
