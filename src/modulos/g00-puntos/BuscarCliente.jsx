import { useState } from "react";

// El DNI tiene exactamente 8 dígitos
const REGEX_DNI = /^\d{8}$/;

// Campo DNI + botón «Buscar». Avisa a su padre con onBuscar(dni).
function BuscarCliente({ onBuscar }) {
  const [dni, setDni] = useState("");
  const valido = REGEX_DNI.test(dni);
  const hayError = dni !== "" && !valido;

  function enviar(evento) {
    evento.preventDefault();
    if (valido) onBuscar(dni);
  }

  return (
    <form className="fila" onSubmit={enviar}>
      <div className={hayError ? "campo error" : "campo"}>
        <label htmlFor="dni">DNI del cliente</label>
        <input
          id="dni"
          className="in"
          inputMode="numeric"
          maxLength={8}
          placeholder="Escribe 8 dígitos…"
          value={dni}
          onChange={(e) => setDni(e.target.value)}
        />
        {hayError && <p className="msg-error">El DNI tiene 8 dígitos.</p>}
      </div>
      <button type="submit" className={valido ? "boton" : "boton apagado"} disabled={!valido}>
        Buscar
      </button>
    </form>
  );
}

export default BuscarCliente;
