// Grupo 05 · 🏷️ Ofertas
// Los clientes ven las ofertas del día y cuánto ahorran.
// Trabaja SOLO en esta carpeta: src/modulos/g05-ofertas/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Ofertas() {
  return (
    <>
      <div className="filtros">
        <button type="button" className="filtro activo">Todas</button>
        <button type="button" className="filtro">Lácteos</button>
        <button type="button" className="filtro">Golosinas</button>
        <button type="button" className="filtro">Conservas</button>
      </div>
      <div className="grilla">
        <div className="producto">
          <span className="estrella">¡Oferta!</span>
          <span className="foto">🥛</span>
          <b>Leche</b>
          <small>−10 %</small>
          <span className="antes">S/ 4.20</span>
          <span className="precio">S/ 3.78</span>
        </div>
        <div className="producto">
          <span className="estrella">¡Oferta!</span>
          <span className="foto">🥤</span>
          <b>Yogur</b>
          <small>−20 %</small>
          <span className="antes">S/ 5.40</span>
          <span className="precio">S/ 4.32</span>
        </div>
        <div className="producto">
          <span className="estrella">¡Oferta!</span>
          <span className="foto">🍪</span>
          <b>Galletas</b>
          <small>−10 %</small>
          <span className="antes">S/ 1.20</span>
          <span className="precio">S/ 1.08</span>
        </div>
      </div>
      <div className="total">
        <span>Llevando una de cada una ahorras</span>
        <span>S/ 1.62</span>
      </div>
    </>
  );
}

export default Ofertas;
