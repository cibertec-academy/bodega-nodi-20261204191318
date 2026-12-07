// Grupo 02 · 🚚 Proveedores
// Doña Rosa sabe a qué proveedor le debe y cuánto.
// Trabaja SOLO en esta carpeta: src/modulos/g02-proveedores/  · Datos: public/proveedores.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaProveedor nombre ruc rubro deuda /> y la etiqueta «Debe» con && (deuda > 0).
//   2. useEffect + fetch("/proveedores.json") y la lista con map + key.
//   3. Botones de rubro con onClick + useState + filter.
//   4. Buscador por nombre con onChange, junto con los botones.
//   5. Formulario controlado: Nombre, RUC y Deuda (S/). «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. RUC: /^\d{11}$/ → «El RUC tiene 11 dígitos.»
//   7. KPIs: Proveedores (length), Deuda total (reduce: deuda) y Con deuda (filter: deuda > 0).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Proveedores() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Proveedores</span>
        </div>
        <div className="kpi">
          <b>S/ 805.00</b>
          <span>Deuda total</span>
        </div>
        <div className="kpi">
          <b>5</b>
          <span>Con deuda</span>
        </div>
      </div>
      <div className="columnas" style={{ gridTemplateColumns: "1fr 2fr" }}>
        <div className="tarjeta form">
          <h3>Nuevo proveedor</h3>
          <div className="campo">
            <label>Nombre</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>RUC</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Deuda (S/)</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
        <div className="tarjeta">
          <div className="campo">
            <label>Buscar</label>
            <input className="in" placeholder="Escribe un nombre…" />
          </div>
          <div className="filtros">
            <button type="button" className="filtro activo">Todos</button>
            <button type="button" className="filtro">Bebidas</button>
            <button type="button" className="filtro">Lácteos</button>
            <button type="button" className="filtro">Abarrotes</button>
            <button type="button" className="filtro">Limpieza</button>
          </div>
          <b>8 proveedores</b>
          <div className="grilla">
            <div className="producto">
              <span className="estrella">Debe</span>
              <span className="foto">🚚</span>
              <b>Aguas Lima</b>
              <small>Bebidas · 20512345678</small>
              <span className="precio">S/ 350.00</span>
            </div>
            <div className="producto">
              <span className="foto">🚚</span>
              <b>Lácteos del Sur</b>
              <small>Lácteos · 20498765432</small>
              <span className="precio">S/ 0.00</span>
            </div>
            <div className="producto">
              <span className="estrella">Debe</span>
              <span className="foto">🚚</span>
              <b>Molinos Perú</b>
              <small>Abarrotes · 20456789123</small>
              <span className="precio">S/ 120.00</span>
            </div>
            <div className="producto">
              <span className="foto">🚚</span>
              <b>Limpio Total</b>
              <small>Limpieza · 20567891234</small>
              <span className="precio">S/ 0.00</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Proveedores;
