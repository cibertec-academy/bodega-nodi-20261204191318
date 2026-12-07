// Grupo 07 · 📝 Reclamos
// Doña Rosa atiende los reclamos antes de que se enfríen.
// Trabaja SOLO en esta carpeta: src/modulos/g07-reclamos/  · Datos: public/reclamos.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <FilaReclamo cliente correo motivo dias /> y la etiqueta «Urgente» con && (dias > 3).
//   2. useEffect + fetch("/reclamos.json") y la lista con map + key.
//   3. Botones de motivo con onClick + useState + filter.
//   4. Buscador por cliente con onChange, junto con los botones.
//   5. Formulario controlado: Cliente, Correo y Días abierto. «Agregar» suma a la lista.
//   6. Regex con mensaje por campo. Correo: /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/ → «Correo como ana@mail.com»
//   7. KPIs: Reclamos (length), Días en promedio (reduce: dias (promedio)) y Urgentes (filter: dias > 3).
//   8. Pruebas con Vitest de los cálculos y de la validación (npm test).

function Reclamos() {
  return (
    <>
      <div className="kpis">
        <div className="kpi">
          <b>8</b>
          <span>Reclamos</span>
        </div>
        <div className="kpi">
          <b>3.5 días</b>
          <span>Días en promedio</span>
        </div>
        <div className="kpi">
          <b>4</b>
          <span>Urgentes</span>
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
            <button type="button" className="filtro">Producto</button>
            <button type="button" className="filtro">Atención</button>
            <button type="button" className="filtro">Delivery</button>
          </div>
          <b>8 reclamos</b>
          <table className="tabla">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Correo</th>
                <th>Motivo</th>
                <th className="num">Días abierto</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ana Torres</td>
                <td>ana@mail.com</td>
                <td>Producto</td>
                <td className="num">1 días</td>
                <td></td>
              </tr>
              <tr>
                <td>Luis Ramos</td>
                <td>luis@mail.com</td>
                <td>Delivery</td>
                <td className="num">5 días</td>
                <td>
                  <span className="etiqueta aviso">Urgente</span>
                </td>
              </tr>
              <tr>
                <td>Rosa Medina</td>
                <td>rosa@mail.com</td>
                <td>Atención</td>
                <td className="num">2 días</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tarjeta form">
          <h3>Nuevo reclamo</h3>
          <div className="campo">
            <label>Cliente</label>
            <input className="in" />
          </div>
          <div className="campo">
            <label>Correo</label>
            <input className="in" placeholder="ana@mail.com" />
          </div>
          <div className="campo">
            <label>Días abierto</label>
            <input className="in" />
          </div>
          <button type="button" className="boton">Agregar</button>
        </div>
      </div>
    </>
  );
}

export default Reclamos;
