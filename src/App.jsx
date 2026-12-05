import { useEffect, useState } from "react";
import "./App.css";
import PuntosNodi from "./modulos/g00-puntos/PuntosNodi.jsx";
import Catalogo from "./modulos/g01-catalogo/Catalogo.jsx";
import Carrito from "./modulos/g02-carrito/Carrito.jsx";
import Delivery from "./modulos/g03-delivery/Delivery.jsx";
import Clientes from "./modulos/g04-clientes/Clientes.jsx";
import Ofertas from "./modulos/g05-ofertas/Ofertas.jsx";
import Inventario from "./modulos/g06-inventario/Inventario.jsx";
import Fiado from "./modulos/g07-fiado/Fiado.jsx";
import Reclamos from "./modulos/g08-reclamos/Reclamos.jsx";
import Proveedores from "./modulos/g09-proveedores/Proveedores.jsx";
import Canastas from "./modulos/g10-canastas/Canastas.jsx";

// El menú de la bodega: el ejemplo y un módulo por grupo.
// Este archivo lo cambia solo el docente. Cada grupo trabaja en src/modulos/gNN-.../
const MENU = [
  { seccion: "Ejemplo", modulos: [{ id: "g00", nombre: "Puntos Nodi", icono: "⭐", componente: PuntosNodi }] },
  {
    seccion: "Tienda",
    modulos: [
      { id: "g01", nombre: "Catálogo", icono: "🔎", componente: Catalogo },
      { id: "g02", nombre: "Carrito", icono: "🛒", componente: Carrito },
      { id: "g05", nombre: "Ofertas", icono: "🏷️", componente: Ofertas },
      { id: "g10", nombre: "Canastas", icono: "🧺", componente: Canastas },
    ],
  },
  {
    seccion: "Pedidos",
    modulos: [
      { id: "g03", nombre: "Delivery", icono: "🛵", componente: Delivery },
      { id: "g08", nombre: "Reclamos", icono: "📝", componente: Reclamos },
    ],
  },
  {
    seccion: "Clientes",
    modulos: [
      { id: "g04", nombre: "Clientes", icono: "🙋", componente: Clientes },
      { id: "g07", nombre: "Fiado", icono: "📒", componente: Fiado },
    ],
  },
  {
    seccion: "Almacén",
    modulos: [
      { id: "g06", nombre: "Inventario", icono: "📦", componente: Inventario },
      { id: "g09", nombre: "Proveedores", icono: "🚚", componente: Proveedores },
    ],
  },
];

// Fecha de hoy, por ejemplo «Lunes 1 de diciembre»
const hoy = new Date().toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });
const fecha = hoy.charAt(0).toUpperCase() + hoy.slice(1).replace(",", "");

function App() {
  const [actual, setActual] = useState("g00");
  const [tema, setTema] = useState(() => localStorage.getItem("tema") || "claro");

  // Tema día / noche: se guarda para la próxima visita
  useEffect(() => {
    document.body.classList.toggle("oscuro", tema === "oscuro");
    localStorage.setItem("tema", tema);
  }, [tema]);

  const seccion = MENU.find((s) => s.modulos.some((m) => m.id === actual));
  const modulo = seccion.modulos.find((m) => m.id === actual);
  const Pantalla = modulo.componente;

  return (
    <div className="dashboard">
      <aside className="lateral">
        <div className="marca">
          <i>🏪</i>
          <div>
            Bodega Nodi<small>Panel del negocio</small>
          </div>
        </div>
        <nav aria-label="Módulos de la bodega">
          {MENU.map((s) => (
            <div key={s.seccion}>
              <div className="menu-titulo">{s.seccion}</div>
              {s.modulos.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={m.id === actual ? "menu-item activo" : "menu-item"}
                  aria-current={m.id === actual ? "page" : undefined}
                  onClick={() => setActual(m.id)}
                >
                  {m.icono} {m.nombre}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="pie-lat">
          <span className="avatar">RD</span>
          <span>Doña Rosa<br />Av. Los Programadores 123</span>
        </div>
      </aside>

      <div className="principal">
        <header className="cabecera">
          <div>
            <span className="ruta">{seccion.seccion} / {modulo.nombre}</span>
            <h1>{modulo.icono} {modulo.nombre}</h1>
          </div>
          <div className="cab-der">
            <span className="pastilla">📅 {fecha}</span>
            <button
              type="button"
              className="icono-btn"
              aria-label={tema === "oscuro" ? "Cambiar a tema de día" : "Cambiar a tema de noche"}
              onClick={() => setTema(tema === "oscuro" ? "claro" : "oscuro")}
            >
              {tema === "oscuro" ? "☀️" : "🌙"}
            </button>
            <span className="avatar">RD</span>
          </div>
        </header>

        <main className="contenido">
          <Pantalla key={actual} />
        </main>
      </div>
    </div>
  );
}

export default App;
