// Grupo 08 · 📒 Fiados
// Doña Rosa anota quién le debe y cuánto.
// Trabaja SOLO en esta carpeta: src/modulos/g08-fiados/  · Datos: public/fiados.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaFiado cliente dni plazo saldo /> y la etiqueta «Revisar» con && (saldo >= 100).
//   2. useEffect + fetch("/fiados.json") y la lista con map + key.
//   3. Botones de plazo con onClick + useState + filter.
//   4. Buscador por cliente con onChange, junto con los botones.
//   5. Formulario controlado: Cliente, DNI y Saldo (S/). «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. DNI: /^\d{8}$/ → «El DNI tiene 8 dígitos.»
//   7. KPIs: Fiados (length), Saldo total (reduce: saldo) y Por revisar (filter: saldo >= 100).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Fiados() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Fiados</span>
        </div>
        <div className="kpi">
          <b>S/ 544.40</b>
          <span>Saldo total</span>
        </div>
        <div className="kpi">
          <b>3</b>
          <span>Por revisar</span>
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
            <button type="button" className="filtro">Semanal</button>
            <button type="button" className="filtro">Quincenal</button>
            <button type="button" className="filtro">Mensual</button>
          </div>
          <b>8 fiados</b>
          <div className="grilla">
            <div className="producto">
              <span className="foto">📒</span>
              <b>Ana Torres</b>
              <small>Semanal · 45678912</small>
              <span className="precio">S/ 35.00</span>
            </div>
            <div className="producto">
              <span className="estrella">Revisar</span>
              <span className="foto">📒</span>
              <b>Luis Ramos</b>
              <small>Mensual · 41234567</small>
              <span className="precio">S/ 120.00</span>
            </div>
            <div className="producto">
              <span className="foto">📒</span>
              <b>Rosa Medina</b>
              <small>Quincenal · 40112233</small>
              <span className="precio">S/ 64.50</span>
            </div>
            <div className="producto">
              <span className="foto">📒</span>
              <b>Jorge Paz</b>
              <small>Semanal · 47895612</small>
              <span className="precio">S/ 18.00</span>
            </div>
          </div>
        </div>
        <div className="tarjeta form">
          <h3>Nuevo fiado</h3>
          <div className="campo">
            <label>Cliente</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>DNI</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Saldo (S/)</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
      </div>
    </>
  );
}

export default Fiados;
