// Grupo 05 · 🏷️ Ofertas
// Doña Rosa arma sus ofertas y ve cuáles están por vencer.
// Trabaja SOLO en esta carpeta: src/modulos/g05-ofertas/  · Datos: public/ofertas.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <TarjetaOferta nombre tipo descuento dias foto /> y la etiqueta «Por vencer» con && (dias <= 2).
//   2. useEffect + fetch("/ofertas.json") y la lista con map + key.
//   3. Botones de tipo con onClick + useState + filter.
//   4. Buscador por nombre con onChange, junto con los botones.
//   5. Formulario controlado: Producto, Descuento (%) y Días. «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. Descuento (%): /^([1-9]|[1-9]\d)$/ → «Descuento de 1 a 99.»
//   7. KPIs: Ofertas (length), Descuento promedio (reduce: descuento (promedio)) y Por vencer (filter: dias <= 2).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Ofertas() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Ofertas</span>
        </div>
        <div className="kpi">
          <b>24 %</b>
          <span>Descuento promedio</span>
        </div>
        <div className="kpi">
          <b>3</b>
          <span>Por vencer</span>
        </div>
      </div>
      <div className="columnas" style={{ gridTemplateColumns: "2fr 1fr" }}>
        <div className="tarjeta">
          <div className="campo">
            <label>Buscar</label>
            <input className="in" placeholder="Escribe un producto…" />
          </div>
          <div className="filtros">
            <button type="button" className="filtro activo">Todos</button>
            <button type="button" className="filtro">Descuento</button>
            <button type="button" className="filtro">2x1</button>
            <button type="button" className="filtro">Combo</button>
          </div>
          <b>8 ofertas</b>
          <div className="grilla">
            <div className="producto">
              <span className="foto">🥛</span>
              <b>Leche</b>
              <small>Descuento · quedan 5 días</small>
              <span className="precio">10 %</span>
            </div>
            <div className="producto">
              <span className="estrella">Por vencer</span>
              <span className="foto">🍪</span>
              <b>Galletas</b>
              <small>2x1 · quedan 2 días</small>
              <span className="precio">50 %</span>
            </div>
            <div className="producto">
              <span className="foto">🍚</span>
              <b>Arroz</b>
              <small>Combo · quedan 7 días</small>
              <span className="precio">15 %</span>
            </div>
            <div className="producto">
              <span className="estrella">Por vencer</span>
              <span className="foto">🥤</span>
              <b>Yogur</b>
              <small>Descuento · quedan 1 días</small>
              <span className="precio">20 %</span>
            </div>
          </div>
        </div>
        <div className="tarjeta form">
          <h3>Nueva oferta</h3>
          <div className="campo">
            <label>Producto</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Descuento (%)</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Días</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
      </div>
    </>
  );
}

export default Ofertas;
