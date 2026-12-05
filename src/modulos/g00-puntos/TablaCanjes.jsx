// Los últimos canjes, del más nuevo al más antiguo
function TablaCanjes({ canjes }) {
  return (
    <div className="tarjeta">
      <h3>Últimos canjes</h3>
      <table className="tabla">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Premio</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {canjes.slice(0, 5).map((c) => (
            <tr key={c.id}>
              <td>{c.cliente}</td>
              <td>{c.premio}</td>
              <td>
                <span className={c.estado === "Pendiente" ? "etiqueta aviso" : "etiqueta"}>{c.estado}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaCanjes;
