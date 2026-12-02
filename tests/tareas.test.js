import test from "node:test";
import assert from "node:assert/strict";
import {
  agregarTarea,
  listarTareas,
  buscarTareaPorId,
  actualizarEstadoTarea,
  eliminarTarea,
  filtrarPorEstado,
  obtenerResumen,
  hayTareasPendientes,
  estanTodasCompletadas,
  ordenarTareasPorTitulo,
  obtenerTitulos
} from "../src/tareas.js";

const tareasEjemplo = [
  { id: 1, titulo: "Zoología", estado: "pendiente" },
  { id: 2, titulo: "Aprender JavaScript", estado: "en_progreso" },
  { id: 3, titulo: "Leer documentación", estado: "completada" }
];

test("CP-01: agrega una tarea válida con ID único y estado pendiente", () => {
  const resultado = agregarTarea(tareasEjemplo, "  Practicar Node.js  ");
  assert.equal(resultado.length, 4);
  assert.deepEqual(resultado[3], { id: 4, titulo: "Practicar Node.js", estado: "pendiente" });
  assert.equal(tareasEjemplo.length, 3);
});

test("CP-02: rechaza títulos vacíos o compuestos solo por espacios", () => {
  assert.throws(() => agregarTarea([], "   "), /título/i);
  assert.throws(() => agregarTarea([], ""), /título/i);
});

test("CP-03: listar devuelve un arreglo vacío si no hay tareas y una copia si hay datos", () => {
  assert.deepEqual(listarTareas([]), []);
  const resultado = listarTareas(tareasEjemplo);
  assert.deepEqual(resultado, tareasEjemplo);
  assert.notStrictEqual(resultado, tareasEjemplo);
});

test("CP-04: buscar devuelve null cuando el ID no existe", () => {
  assert.equal(buscarTareaPorId([], 999), null);
});

test("CP-05: actualiza el estado sin modificar el arreglo original", () => {
  const resultado = actualizarEstadoTarea(tareasEjemplo, 1, "completada");
  assert.equal(resultado[0].estado, "completada");
  assert.equal(tareasEjemplo[0].estado, "pendiente");
  assert.notStrictEqual(resultado, tareasEjemplo);
});

test("CP-06: rechaza un estado no permitido", () => {
  assert.throws(() => actualizarEstadoTarea(tareasEjemplo, 1, "cancelada"), /Estado inválido/);
  assert.throws(() => filtrarPorEstado(tareasEjemplo, "cancelada"), /Estado inválido/);
});

test("actualizar rechaza un ID inexistente", () => {
  assert.throws(() => actualizarEstadoTarea(tareasEjemplo, 999, "completada"), /No existe/);
});

test("CP-07: elimina por ID y devuelve una copia cuando el ID no existe", () => {
  const resultado = eliminarTarea(tareasEjemplo, 2);
  assert.deepEqual(resultado.map((tarea) => tarea.id), [1, 3]);
  assert.equal(tareasEjemplo.length, 3);
  const copia = eliminarTarea(tareasEjemplo, 999);
  assert.deepEqual(copia, tareasEjemplo);
  assert.notStrictEqual(copia, tareasEjemplo);
});

test("CP-08: filtra únicamente las tareas del estado solicitado", () => {
  assert.deepEqual(filtrarPorEstado(tareasEjemplo, "pendiente"), [tareasEjemplo[0]]);
});

test("CP-09: resumen incluye los tres estados y sus contadores", () => {
  assert.deepEqual(obtenerResumen(tareasEjemplo), {
    pendiente: 1,
    en_progreso: 1,
    completada: 1
  });
  assert.deepEqual(obtenerResumen([]), { pendiente: 0, en_progreso: 0, completada: 0 });
});

test("CP-10: detecta si hay al menos una tarea pendiente", () => {
  assert.equal(hayTareasPendientes(tareasEjemplo), true);
  assert.equal(hayTareasPendientes([{ id: 1, titulo: "Listo", estado: "completada" }]), false);
});

test("CP-11: arreglo vacío no se considera completamente completado", () => {
  assert.equal(estanTodasCompletadas([]), false);
  assert.equal(estanTodasCompletadas([{ id: 1, titulo: "A", estado: "completada" }]), true);
  assert.equal(estanTodasCompletadas(tareasEjemplo), false);
});

test("CP-12: ordena alfabéticamente sin modificar el arreglo de entrada", () => {
  const resultado = ordenarTareasPorTitulo(tareasEjemplo);
  assert.deepEqual(resultado.map((tarea) => tarea.titulo), [
    "Aprender JavaScript",
    "Leer documentación",
    "Zoología"
  ]);
  assert.equal(tareasEjemplo[0].titulo, "Zoología");
  assert.notStrictEqual(resultado, tareasEjemplo);
});

test("CP-13: obtiene títulos en el orden recibido", () => {
  assert.deepEqual(obtenerTitulos(tareasEjemplo), [
    "Zoología",
    "Aprender JavaScript",
    "Leer documentación"
  ]);
});

test("buscar encuentra la tarea que coincide con el ID", () => {
  assert.deepEqual(buscarTareaPorId(tareasEjemplo, 2), tareasEjemplo[1]);
});
