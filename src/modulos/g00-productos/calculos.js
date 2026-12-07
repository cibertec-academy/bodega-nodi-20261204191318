// Tarea 7: cálculos del resumen
export function valorStock(productos) {
  return productos.reduce((total, p) => total + p.precio * p.stock, 0);
}

export function contarAgotados(productos) {
  return productos.filter((p) => p.stock === 0).length;
}

// Tarea 6: validación con regex. Devuelve los errores por campo.
export function validarProducto(nombre, precio, stock) {
  const errores = {};
  if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{2,}$/.test(nombre)) errores.nombre = "Escribe un nombre de 2 letras o más.";
  if (!/^\d+(\.\d{1,2})?$/.test(precio)) errores.precio = "Precio como 3.50";
  if (!/^\d+$/.test(stock)) errores.stock = "Solo números enteros.";
  return errores;
}
