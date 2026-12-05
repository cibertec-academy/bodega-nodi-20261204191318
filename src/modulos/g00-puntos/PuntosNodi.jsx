// Ejemplo del docente · ⭐ Puntos Nodi
// El cliente gana 1 punto por cada S/ 1 de compra y los canjea por premios.
// Tu módulo debe verse y estar hecho igual: componentes con props, useState,
// useEffect + fetch, regex, map + key, filter y &&.
import { useEffect, useState } from "react";
import BuscarCliente from "./BuscarCliente.jsx";
import Premio from "./Premio.jsx";
import TablaCanjes from "./TablaCanjes.jsx";

const CATEGORIAS = ["Todos", "Golosinas", "Bebidas", "Lácteos"];

// "Ana Torres" -> "Ana T."
function nombreCorto(nombre) {
  const [nombrePila, apellido] = nombre.split(" ");
  return `${nombrePila} ${apellido.charAt(0)}.`;
}

function PuntosNodi() {
  const [clientes, setClientes] = useState([]);
  const [premios, setPremios] = useState([]);
  const [canjes, setCanjes] = useState([]);
  const [dniBuscado, setDniBuscado] = useState(""); // "" = aún no se busca a nadie
  const [categoria, setCategoria] = useState("Todos");
  const [mensaje, setMensaje] = useState(null); // { tipo: "ok" | "aviso", texto }

  // 1. Al abrir: trae los datos de public/
  useEffect(() => {
    fetch("/clientes.json").then((r) => r.json()).then((datos) => setClientes(datos));
    fetch("/premios.json").then((r) => r.json()).then((datos) => setPremios(datos));
    fetch("/canjes.json").then((r) => r.json()).then((datos) => setCanjes(datos));
  }, []);

  const cliente = clientes.find((c) => c.dni === dniBuscado);
  const premiosVisibles = premios.filter((p) => categoria === "Todos" || p.categoria === categoria);

  // Números de las tarjetas kpi
  const conPuntos = clientes.filter((c) => c.puntos > 0).length;
  const entregados = clientes.reduce((suma, c) => suma + c.comprado, 0);

  function buscar(dni) {
    setDniBuscado(dni);
    setMensaje(null);
  }

  function canjear(premio) {
    if (!cliente) {
      setMensaje({ tipo: "aviso", texto: "Primero busca al cliente con su DNI." });
      return;
    }
    const primerNombre = cliente.nombre.split(" ")[0];
    if (cliente.puntos < premio.puntos) {
      const faltan = premio.puntos - cliente.puntos;
      setMensaje({ tipo: "aviso", texto: `A ${primerNombre} le faltan ${faltan} puntos para ${premio.foto} ${premio.nombre}.` });
      return;
    }
    const quedan = cliente.puntos - premio.puntos;
    // Nunca se cambia el estado directo: se crea una lista nueva
    setClientes(clientes.map((c) => (c.dni === cliente.dni ? { ...c, puntos: quedan } : c)));
    setCanjes([
      { id: Date.now(), cliente: nombreCorto(cliente.nombre), premio: `${premio.foto} ${premio.nombre}`, estado: "Pendiente" },
      ...canjes,
    ]);
    setMensaje({
      tipo: "ok",
      texto: `✔ Canje registrado: ${premio.foto} ${premio.nombre} (−${premio.puntos} pts). A ${primerNombre} le quedan ${quedan} puntos.`,
    });
  }

  if (premios.length === 0) {
    return <p className="ayuda">Cargando puntos…</p>;
  }

  const tarjetaPremios = (
    <div className="tarjeta">
      <h3>Premios</h3>
      <div className="filtros">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={cat === categoria ? "filtro activo" : "filtro"}
            onClick={() => setCategoria(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grilla" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {premiosVisibles.map((p) => (
          <Premio key={p.id} premio={p} puntos={cliente ? cliente.puntos : null} onCanjear={canjear} />
        ))}
      </div>
    </div>
  );

  return (
    <>
      <BuscarCliente onBuscar={buscar} />

      {mensaje && <p className={`alerta ${mensaje.tipo}`}>{mensaje.texto}</p>}

      {/* 1. Inicio: aún no se busca a nadie */}
      {dniBuscado === "" && (
        <>
          <div className="kpis">
            <div className="kpi"><b>{conPuntos}</b><span>clientes con puntos</span></div>
            <div className="kpi"><b>{entregados}</b><span>puntos entregados</span></div>
            <div className="kpi"><b>{canjes.length}</b><span>canjes hoy</span></div>
          </div>
          <div className="columnas" style={{ gridTemplateColumns: "1.25fr 1fr" }}>
            {tarjetaPremios}
            <TablaCanjes canjes={canjes} />
          </div>
        </>
      )}

      {/* 3. Error: el DNI no está registrado */}
      {dniBuscado !== "" && !cliente && (
        <div className="columnas">
          <div className="vacio">
            <b>🔍</b>
            <strong>No hay un cliente con DNI {dniBuscado}.</strong>
            <br />
            Revisa el número o regístralo en Clientes.
          </div>
          {tarjetaPremios}
        </div>
      )}

      {/* 2. Cliente encontrado: sus puntos y el canje */}
      {cliente && (
        <>
          <div className="columnas" style={{ gridTemplateColumns: "1fr 1.5fr" }}>
            <div className="tarjeta">
              <h3>🙋 {cliente.nombre}</h3>
              <div className="kpis">
                <div className="kpi"><b>{cliente.puntos}</b><span>puntos</span></div>
                <div className="kpi"><b>S/ {cliente.comprado}</b><span>comprado</span></div>
              </div>
              <p className="ayuda">1 punto por cada S/ 1 de compra.</p>
            </div>
            {tarjetaPremios}
          </div>
          <TablaCanjes canjes={canjes} />
        </>
      )}
    </>
  );
}

export default PuntosNodi;
