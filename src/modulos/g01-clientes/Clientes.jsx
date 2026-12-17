// Grupo 01 · 🙋 Clientes
// Doña Rosa conoce a sus clientes y cuánto le compran.
// Trabaja SOLO en esta carpeta: src/modulos/g01-clientes/  · Datos: public/clientes.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaCliente nombre dni distrito compras /> y la etiqueta «Nuevo» con && (compras === 0).
//   2. useEffect + fetch("/clientes.json") y la lista con map + key.
//   3. Botones de distrito con onClick + useState + filter.
//   4. Buscador por nombre con onChange, junto con los botones.
//   5. Formulario controlado: Nombre, DNI y Compras (S/). «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. DNI: /^\d{8}$/ → «El DNI tiene 8 dígitos.»
//   7. KPIs: Clientes (length), Total comprado (reduce: compras) y Nuevos (filter: compras === 0).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Clientes() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Clientes</span>
        </div>
        <div className="kpi">
          <b>S/ 720.00</b>
          <span>Total comprado</span>
        </div>
        <div className="kpi">
          <b>2</b>
          <span>Nuevos</span>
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
            <button type="button" className="filtro">Surco</button>
            <button type="button" className="filtro">Miraflores</button>
            <button type="button" className="filtro">Lince</button>
          </div>
          <b>8 clientes</b>
          <div className="grilla">
            <div className="producto">
              <span className="foto">🙋</span>
              <b>Ana Torres</b>
              <small>Surco · 45678912</small>
              <span className="precio">S/ 130.00</span>
            </div>
            <div className="producto">
              <span className="foto">🙋</span>
              <b>Luis Ramos</b>
              <small>Lince · 41234567</small>
              <span className="precio">S/ 60.00</span>
            </div>
            <div className="producto">
              <span className="foto">🙋</span>
              <b>Rosa Medina</b>
              <small>Miraflores · 40112233</small>
              <span className="precio">S/ 210.00</span>
            </div>
            <div className="producto">
              <span className="estrella">Nuevo</span>
              <span className="foto">🙋</span>
              <b>Jorge Paz</b>
              <small>Surco · 47895612</small>
              <span className="precio">S/ 0.00</span>
            </div>
          </div>
        </div>
        <div className="tarjeta form">
          <h3>Nuevo cliente</h3>
          <div className="campo">
            <label>Nombre</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>DNI</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Compras (S/)</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
      </div>
    </>
  );
}

export default Clientes;
