// Grupo 08 · 📒 Fiados
// Doña Rosa anota quién le debe y cuánto.
// Trabaja SOLO en esta carpeta: src/modulos/g08-fiados/  · Datos: public/fiados.json
//
// Esto es SOLO la parte gráfica: los datos están escritos a mano.
// Hazla funcionar igual que el ejemplo src/modulos/g00-productos/ (mismos pasos, tus datos).
// 8 tareas: cada integrante elige 2.
//   1. <FilaFiado cliente dni plazo saldo /> y la etiqueta «Revisar» con && (saldo >= 100).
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
      <div className="columnas" style={{ gridTemplateColumns: "1fr 2.2fr" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="kpis" style={{ gridTemplateColumns: "1fr" }}>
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
          <table className="tabla">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>DNI</th>
                <th>Plazo</th>
                <th className="num">Saldo</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ana Torres</td>
                <td>45678912</td>
                <td>Semanal</td>
                <td className="num">S/ 35.00</td>
                <td></td>
              </tr>
              <tr>
                <td>Luis Ramos</td>
                <td>41234567</td>
                <td>Mensual</td>
                <td className="num">S/ 120.00</td>
                <td>
                  <span className="etiqueta aviso">Revisar</span>
                </td>
              </tr>
              <tr>
                <td>Rosa Medina</td>
                <td>40112233</td>
                <td>Quincenal</td>
                <td className="num">S/ 64.50</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Fiados;
