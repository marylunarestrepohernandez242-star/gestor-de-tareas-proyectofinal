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
} from "./tareas.js";

function mostrarTitulo(texto) {
  console.log(`\n${"=".repeat(58)}\n${texto}\n${"=".repeat(58)}`);
}

function mostrarTareas(tareas) {
  if (tareas.length === 0) {
    console.log("No hay tareas para mostrar.");
    return;
  }

  tareas.forEach(({ id, titulo, estado }) => {
    console.log(`ID: ${id} | ${titulo} | Estado: ${estado}`);
  });
}

try {
  let tareas = [];

  mostrarTitulo("GESTOR DE TAREAS - DEMOSTRACIÓN");
  console.log("Se registran tres tareas:");
  tareas = agregarTarea(tareas, "Estudiar JavaScript");
  tareas = agregarTarea(tareas, "Realizar actividad del SENA");
  tareas = agregarTarea(tareas, "Organizar el proyecto");
  mostrarTareas(listarTareas(tareas));

  mostrarTitulo("ACTUALIZAR UNA TAREA");
  tareas = actualizarEstadoTarea(tareas, 1, "en_progreso");
  console.log("La tarea con ID 1 ahora está en progreso.");
  mostrarTareas(tareas);

  mostrarTitulo("BUSCAR UNA TAREA");
  console.log("Resultado de buscar el ID 2:");
  console.log(buscarTareaPorId(tareas, 2));

  mostrarTitulo("FILTRAR TAREAS PENDIENTES");
  mostrarTareas(filtrarPorEstado(tareas, "pendiente"));

  mostrarTitulo("RESUMEN DE ESTADOS");
  console.table(obtenerResumen(tareas));
  console.log("¿Hay tareas pendientes?", hayTareasPendientes(tareas));
  console.log("¿Están todas completadas?", estanTodasCompletadas(tareas));

  mostrarTitulo("ORDENAR TAREAS POR TÍTULO");
  mostrarTareas(ordenarTareasPorTitulo(tareas));
  console.log("Títulos en el orden original:", obtenerTitulos(tareas));

  mostrarTitulo("ELIMINAR UNA TAREA");
  tareas = eliminarTarea(tareas, 3);
  mostrarTareas(tareas);

  mostrarTitulo("FIN DE LA DEMOSTRACIÓN");
  console.log("Todas las operaciones de ejemplo finalizaron correctamente.");
} catch (error) {
  console.error("Ocurrió un error:", error.message);
  process.exitCode = 1;
}
