// 📦 Productos · el módulo de ejemplo
// 8 tareas: cada integrante elige 2.
//   1. TarjetaProducto (props y &&)      2. fetch + lista con map y key
//   3. botones de categoría              4. buscador (junto con los botones)
//   5. formulario con useState           6. validación con regex
//   7. KPIs con reduce                   8. pruebas con Vitest
import { useEffect, useState } from "react";
import TarjetaProducto from "./TarjetaProducto.jsx";
import { contarAgotados, validarProducto, valorStock } from "./calculos.js";

const CATEGORIAS = ["Todas", "Panadería", "Lácteos", "Abarrotes", "Huevos", "Conservas", "Golosinas"];

function Productos() {
  const [productos, setProductos] = useState([]);
  const [categoria, setCategoria] = useState("Todas");
  const [buscar, setBuscar] = useState("");
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [errores, setErrores] = useState({});

  // Tarea 2: cargar los productos una sola vez
  useEffect(() => {
    fetch("/productos.json")
      .then((res) => res.json())
      .then((datos) => setProductos(datos));
  }, []);

  // Tareas 3 y 4: categoría y buscador a la vez
  const visibles = productos
    .filter((p) => categoria === "Todas" || p.categoria === categoria)
    .filter((p) => p.nombre.toLowerCase().includes(buscar.toLowerCase()));

  // Tareas 5 y 6: validar y agregar
  function agregar(e) {
    e.preventDefault();
    const encontrados = validarProducto(nombre, precio, stock);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    const nuevo = { id: Date.now(), nombre, categoria: "Abarrotes", precio: Number(precio), stock: Number(stock), foto: "🛍️" };
    setProductos([...productos, nuevo]);
    setNombre("");
    setPrecio("");
    setStock("");
  }

  return (
    <>
      {/* Tarea 7: resumen */}
      <div className="kpis">
        <div className="kpi"><b>{productos.length}</b><span>Productos</span></div>
        <div className="kpi"><b>S/ {valorStock(productos).toFixed(2)}</b><span>Valor del stock</span></div>
        <div className="kpi"><b>{contarAgotados(productos)}</b><span>Agotados</span></div>
      </div>

      <div className="columnas" style={{ gridTemplateColumns: "2fr 1fr" }}>
        <div className="tarjeta">
          <div className="campo">
            <label htmlFor="buscar">Buscar</label>
            <input id="buscar" className="in" placeholder="Escribe un producto…" value={buscar} onChange={(e) => setBuscar(e.target.value)} />
          </div>
          <div className="filtros">
            {CATEGORIAS.map((c) => (
              <button key={c} type="button" className={c === categoria ? "filtro activo" : "filtro"} onClick={() => setCategoria(c)}>
                {c}
              </button>
            ))}
          </div>
          <b>{visibles.length} productos</b>
          {visibles.length === 0 && <div className="vacio">No hay productos con ese filtro.</div>}
          <div className="grilla">
            {visibles.map((p) => (
              <TarjetaProducto key={p.id} nombre={p.nombre} categoria={p.categoria} precio={p.precio} stock={p.stock} foto={p.foto} />
            ))}
          </div>
        </div>

        <form className="tarjeta form" onSubmit={agregar} noValidate>
          <h3>Nuevo producto</h3>
          <div className={errores.nombre ? "campo error" : "campo"}>
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" className="in" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            {errores.nombre && <span className="msg-error">{errores.nombre}</span>}
          </div>
          <div className={errores.precio ? "campo error" : "campo"}>
            <label htmlFor="precio">Precio (S/)</label>
            <input id="precio" className="in" placeholder="3.50" value={precio} onChange={(e) => setPrecio(e.target.value)} />
            {errores.precio && <span className="msg-error">{errores.precio}</span>}
          </div>
          <div className={errores.stock ? "campo error" : "campo"}>
            <label htmlFor="stock">Stock</label>
            <input id="stock" className="in" placeholder="20" value={stock} onChange={(e) => setStock(e.target.value)} />
            {errores.stock && <span className="msg-error">{errores.stock}</span>}
          </div>
          <button type="submit" className="boton">Agregar</button>
        </form>
      </div>
    </>
  );
}

export default Productos;
