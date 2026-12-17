// Grupo 06 · 🧺 Canastas
// Doña Rosa vende canastas armadas para cada ocasión.
// Trabaja SOLO en esta carpeta: src/modulos/g06-canastas/  · Datos: public/canastas.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaCanasta nombre codigo tamano precio stock /> y la etiqueta «Sin stock» con && (stock === 0).
//   2. useEffect + fetch("/canastas.json") y la lista con map + key.
//   3. Botones de tamaño con onClick + useState + filter.
//   4. Buscador por nombre con onChange, junto con los botones.
//   5. Formulario controlado: Nombre, Código y Precio (S/). «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. Código: /^CN-\d{3}$/ → «Código como CN-009»
//   7. KPIs: Canastas (length), Valor del stock (reduce: precio × stock) y Sin stock (filter: stock === 0).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Canastas() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Canastas</span>
        </div>
        <div className="kpi">
          <b>S/ 657.00</b>
          <span>Valor del stock</span>
        </div>
        <div className="kpi">
          <b>2</b>
          <span>Sin stock</span>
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
            <button type="button" className="filtro">Chica</button>
            <button type="button" className="filtro">Mediana</button>
            <button type="button" className="filtro">Grande</button>
          </div>
          <b>8 canastas</b>
          <div className="grilla">
            <div className="producto">
              <span className="foto">🧺</span>
              <b>Desayuno</b>
              <small>CN-001 · Chica · 6 und.</small>
              <span className="precio">S/ 15.00</span>
            </div>
            <div className="producto">
              <span className="foto">🧺</span>
              <b>Familiar</b>
              <small>CN-002 · Grande · 3 und.</small>
              <span className="precio">S/ 45.00</span>
            </div>
            <div className="producto">
              <span className="estrella">Sin stock</span>
              <span className="foto">🧺</span>
              <b>Lonchera</b>
              <small>CN-003 · Chica · 0 und.</small>
              <span className="precio">S/ 9.50</span>
            </div>
            <div className="producto">
              <span className="foto">🧺</span>
              <b>Parrilla</b>
              <small>CN-004 · Grande · 2 und.</small>
              <span className="precio">S/ 60.00</span>
            </div>
          </div>
        </div>
        <div className="tarjeta form">
          <h3>Nueva canasta</h3>
          <div className="campo">
            <label>Nombre</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Código</label>
            <input className="in" placeholder="CN-009" />
          </div>
          <div className="campo">
            <label>Precio (S/)</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
      </div>
    </>
  );
}

export default Canastas;
