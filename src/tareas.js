/**
 * Funciones de negocio del Gestor de tareas.
 * Los estados permitidos son: pendiente, en_progreso y completada.
 */

export const ESTADOS_VALIDOS = Object.freeze([
  "pendiente",
  "en_progreso",
  "completada"
]);

function validarArreglo(tareas) {
  if (!Array.isArray(tareas)) {
    throw new TypeError("El parámetro tareas debe ser un arreglo.");
  }
}

function validarEstado(estado) {
  if (!ESTADOS_VALIDOS.includes(estado)) {
    throw new Error(
      `Estado inválido: ${estado}. Los estados permitidos son: ${ESTADOS_VALIDOS.join(", ")}.`
    );
  }
}

/** Agrega una tarea nueva sin modificar el arreglo recibido. */
export function agregarTarea(tareas, titulo) {
  validarArreglo(tareas);

  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new Error("El título de la tarea es obligatorio y no puede estar vacío.");
  }

  const ids = tareas.map((tarea) => tarea.id);
  const nuevoId = ids.length === 0 ? 1 : Math.max(...ids) + 1;
  const nuevaTarea = {
    id: nuevoId,
    titulo: titulo.trim(),
    estado: "pendiente"
  };

  return [...tareas, nuevaTarea];
}

/** Devuelve una copia del listado de tareas. */
export function listarTareas(tareas) {
  validarArreglo(tareas);
  return [...tareas];
}

/** Busca una tarea por su identificador. Si no existe, devuelve null. */
export function buscarTareaPorId(tareas, id) {
  validarArreglo(tareas);
  return tareas.find((tarea) => tarea.id === id) ?? null;
}

/** Actualiza el estado de una tarea y devuelve un arreglo nuevo. */
export function actualizarEstadoTarea(tareas, id, estado) {
  validarArreglo(tareas);
  validarEstado(estado);

  const existe = tareas.some((tarea) => tarea.id === id);
  if (!existe) {
    throw new Error(`No existe una tarea con el ID ${id}.`);
  }

  return tareas.map((tarea) =>
    tarea.id === id ? { ...tarea, estado } : tarea
  );
}

/** Elimina una tarea por ID. Si no existe, devuelve una copia sin cambios. */
export function eliminarTarea(tareas, id) {
  validarArreglo(tareas);
  return tareas.filter((tarea) => tarea.id !== id);
}

/** Devuelve las tareas que coinciden con el estado indicado. */
export function filtrarPorEstado(tareas, estado) {
  validarArreglo(tareas);
  validarEstado(estado);
  return tareas.filter((tarea) => tarea.estado === estado);
}

/** Cuenta cuántas tareas hay en cada uno de los tres estados. */
export function obtenerResumen(tareas) {
  validarArreglo(tareas);

  return tareas.reduce(
    (resumen, tarea) => {
      if (Object.hasOwn(resumen, tarea.estado)) {
        resumen[tarea.estado] += 1;
      }
      return resumen;
    },
    { pendiente: 0, en_progreso: 0, completada: 0 }
  );
}

/** Indica si existe al menos una tarea pendiente. */
export function hayTareasPendientes(tareas) {
  validarArreglo(tareas);
  return tareas.some((tarea) => tarea.estado === "pendiente");
}

/** Devuelve true únicamente si hay tareas y todas están completadas. */
export function estanTodasCompletadas(tareas) {
  validarArreglo(tareas);
  return tareas.length > 0 && tareas.every((tarea) => tarea.estado === "completada");
}

/** Ordena alfabéticamente por título sin modificar el arreglo original. */
export function ordenarTareasPorTitulo(tareas) {
  validarArreglo(tareas);
  return [...tareas].sort((a, b) =>
    a.titulo.localeCompare(b.titulo, "es", { sensitivity: "base" })
  );
}

/** Obtiene los títulos conservando el orden de las tareas recibidas. */
export function obtenerTitulos(tareas) {
  validarArreglo(tareas);
  return tareas.map((tarea) => tarea.titulo);
}
