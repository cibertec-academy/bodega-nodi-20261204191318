// Tarea 8: pruebas con Vitest. Ejecuta: npm test
import { describe, expect, test } from "vitest";
import { contarAgotados, validarProducto, valorStock } from "./calculos.js";

const productos = [
  { nombre: "Pan", precio: 0.5, stock: 10 },
  { nombre: "Leche", precio: 4, stock: 2 },
  { nombre: "Chocolate", precio: 3, stock: 0 },
];

describe("resumen", () => {
  test("valorStock suma precio × stock", () => {
    expect(valorStock(productos)).toBe(13);
  });

  test("contarAgotados cuenta los de stock 0", () => {
    expect(contarAgotados(productos)).toBe(1);
  });
});

describe("validarProducto", () => {
  test("datos correctos: sin errores", () => {
    expect(validarProducto("Gaseosa", "2.50", "24")).toEqual({});
  });

  test("datos malos: un error por campo", () => {
    const errores = validarProducto("", "2,5", "-1");
    expect(Object.keys(errores)).toEqual(["nombre", "precio", "stock"]);
  });
});
