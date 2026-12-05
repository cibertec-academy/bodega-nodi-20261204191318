// Grupo 01 · 🔎 Catálogo
// El cliente encuentra rápido lo que busca.
// Trabaja SOLO en esta carpeta: src/modulos/g01-catalogo/
//
// Esto es SOLO la parte gráfica (pantalla «Inicio»): los datos están escritos a mano.
// Tu grupo la hace funcionar. Guíate del ejemplo: src/modulos/g00-puntos/

function Catalogo() {
  return (
    <>
      <div className="fila">
        <div className="campo">
          <label>Buscar</label>
          <input className="in" placeholder="Escribe un producto…" />
        </div>
        <div className="campo">
          <label>Precio máximo</label>
          <input className="in" placeholder="S/" />
        </div>
      </div>
      <div className="filtros">
        <button type="button" className="filtro activo">Todas</button>
        <button type="button" className="filtro">Panadería</button>
        <button type="button" className="filtro">Lácteos</button>
        <button type="button" className="filtro">Abarrotes</button>
        <button type="button" className="filtro">Huevos</button>
        <button type="button" className="filtro">Conservas</button>
        <button type="button" className="filtro">Golosinas</button>
      </div>
      <b>12 productos</b>
      <div className="grilla">
        <div className="producto">
          <span className="foto">🍞</span>
          <b>Pan</b>
          <small>Panadería</small>
          <span className="precio">S/ 0.50</span>
        </div>
        <div className="producto">
          <span className="estrella">¡Oferta!</span>
          <span className="foto">🥛</span>
          <b>Leche</b>
          <small>Lácteos</small>
          <span className="precio">S/ 4.20</span>
        </div>
        <div className="producto">
          <span className="foto">🍚</span>
          <b>Arroz</b>
          <small>Abarrotes</small>
          <span className="precio">S/ 3.80</span>
        </div>
        <div className="producto">
          <span className="foto">🧂</span>
          <b>Azúcar</b>
          <small>Abarrotes</small>
          <span className="precio">S/ 3.50</span>
        </div>
        <div className="producto">
          <span className="foto">🥚</span>
          <b>Huevo</b>
          <small>Huevos</small>
          <span className="precio">S/ 0.60</span>
        </div>
      </div>
    </>
  );
}

export default Catalogo;
