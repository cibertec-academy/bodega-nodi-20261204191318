// Grupo 09 · 🛵 Repartidores
// Doña Rosa sabe quién reparte en cada zona y cuánto lleva.
// Trabaja SOLO en esta carpeta: src/modulos/g09-repartidores/  · Datos: public/repartidores.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaRepartidor nombre placa zona entregas /> y la etiqueta «Libre» con && (entregas === 0).
//   2. useEffect + fetch("/repartidores.json") y la lista con map + key.
//   3. Botones de zona con onClick + useState + filter.
//   4. Buscador por nombre con onChange, junto con los botones.
//   5. Formulario controlado: Nombre, Placa y Entregas. «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. Placa: /^[A-Z]{3}-\d{3}$/ → «Placa como ABC-123»
//   7. KPIs: Repartidores (length), Entregas de hoy (reduce: entregas) y Libres (filter: entregas === 0).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Repartidores() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Repartidores</span>
        </div>
        <div className="kpi">
          <b>43</b>
          <span>Entregas de hoy</span>
        </div>
        <div className="kpi">
          <b>2</b>
          <span>Libres</span>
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
            <button type="button" className="filtro">Norte</button>
            <button type="button" className="filtro">Centro</button>
            <button type="button" className="filtro">Sur</button>
          </div>
          <b>8 repartidores</b>
          <div className="grilla">
            <div className="producto">
              <span className="foto">🛵</span>
              <b>Kevin</b>
              <small>Norte · ABC-123</small>
              <span className="precio">8 entregas</span>
            </div>
            <div className="producto">
              <span className="estrella">Libre</span>
              <span className="foto">🛵</span>
              <b>Diana</b>
              <small>Centro · BCD-234</small>
              <span className="precio">0 entregas</span>
            </div>
            <div className="producto">
              <span className="foto">🛵</span>
              <b>Renzo</b>
              <small>Sur · CDE-345</small>
              <span className="precio">5 entregas</span>
            </div>
            <div className="producto">
              <span className="foto">🛵</span>
              <b>Milagros</b>
              <small>Norte · DEF-456</small>
              <span className="precio">12 entregas</span>
            </div>
          </div>
        </div>
        <div className="tarjeta form">
          <h3>Nuevo repartidor</h3>
          <div className="campo">
            <label>Nombre</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Placa</label>
            <input className="in" placeholder="ABC-123" />
          </div>
          <div className="campo">
            <label>Entregas</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
      </div>
    </>
  );
}

export default Repartidores;
