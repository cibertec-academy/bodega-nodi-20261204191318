// Grupo 10 · 👥 Empleados
// Doña Rosa organiza a su equipo por turnos.
// Trabaja SOLO en esta carpeta: src/modulos/g10-empleados/  · Datos: public/empleados.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaEmpleado nombre correo turno sueldo /> y la etiqueta «Encargado» con && (sueldo >= 1500).
//   2. useEffect + fetch("/empleados.json") y la lista con map + key.
//   3. Botones de turno con onClick + useState + filter.
//   4. Buscador por nombre con onChange, junto con los botones.
//   5. Formulario controlado: Nombre, Correo y Sueldo (S/). «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. Correo: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/ → «Correo como ana@mail.com»
//   7. KPIs: Empleados (length), Planilla del mes (reduce: sueldo) y Encargados (filter: sueldo >= 1500).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Empleados() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Empleados</span>
        </div>
        <div className="kpi">
          <b>S/ 10910.00</b>
          <span>Planilla del mes</span>
        </div>
        <div className="kpi">
          <b>3</b>
          <span>Encargados</span>
        </div>
      </div>
      <div className="columnas" style={{ gridTemplateColumns: "2fr 1fr" }}>
        <div className="tarjeta">
          <div className="campo">
            <label>Buscar</label>
            <input className="in" placeholder="Escribe un nombre…" />
          </div>
          <div className="filtros">
            <button type="button" className="filtro activo">Todos</button>
            <button type="button" className="filtro">Mañana</button>
            <button type="button" className="filtro">Tarde</button>
            <button type="button" className="filtro">Noche</button>
          </div>
          <b>8 empleados</b>
          <div className="grilla">
            <div className="producto">
              <span className="estrella">Encargado</span>
              <span className="foto">👥</span>
              <b>Rosa Díaz</b>
              <small>Mañana · rosa@bodega.pe</small>
              <span className="precio">S/ 1800.00</span>
            </div>
            <div className="producto">
              <span className="foto">👥</span>
              <b>Kevin Paz</b>
              <small>Mañana · kevin@bodega.pe</small>
              <span className="precio">S/ 1130.00</span>
            </div>
            <div className="producto">
              <span className="foto">👥</span>
              <b>Diana Ruiz</b>
              <small>Tarde · diana@bodega.pe</small>
              <span className="precio">S/ 1200.00</span>
            </div>
            <div className="producto">
              <span className="estrella">Encargado</span>
              <span className="foto">👥</span>
              <b>Renzo Soto</b>
              <small>Tarde · renzo@bodega.pe</small>
              <span className="precio">S/ 1500.00</span>
            </div>
          </div>
        </div>
        <div className="tarjeta form">
          <h3>Nuevo empleado</h3>
          <div className="campo">
            <label>Nombre</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Correo</label>
            <input className="in" placeholder="ana@mail.com" />
          </div>
          <div className="campo">
            <label>Sueldo (S/)</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
      </div>
    </>
  );
}

export default Empleados;
