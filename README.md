# Gestor de tareas - JavaScript (Módulo II)

Mini-proyecto evaluable desarrollado con JavaScript moderno y Node.js. La aplicación administra tareas desde la consola y mantiene los datos en memoria durante la ejecución.

## 1. Requisitos

- Node.js 20 o superior.
- Editor de código (por ejemplo, Visual Studio Code).
- No requiere instalar paquetes externos: utiliza módulos nativos de Node.js.

Comprueba la versión instalada:

```bash
node --version
```

## 2. Estructura del proyecto

```text
gestor-tareas/
├── package.json
├── README.md
├── src/
│   ├── tareas.js
│   └── main.js
└── tests/
    └── tareas.test.js
```

- `src/tareas.js`: contiene las once funciones de negocio exportadas.
- `src/main.js`: ejecuta una demostración de las operaciones en consola.
- `tests/tareas.test.js`: contiene pruebas automatizadas con el módulo `node:test`.
- `package.json`: configura el proyecto como módulos ES y define los comandos.

## 3. Cómo ejecutar

Abre una terminal en la carpeta raíz `gestor-tareas` y ejecuta:

```bash
npm start
```

Para ejecutar todas las pruebas:

```bash
npm test
```

También puedes ejecutar los comandos equivalentes directamente:

```bash
node src/main.js
node --test
```

## 4. Estructura de una tarea

Cada tarea es un objeto con tres propiedades:

```javascript
const tarea = {
  id: 1,
  titulo: "Estudiar JavaScript",
  estado: "pendiente"
};
```

El ID es un entero positivo único dentro de la colección. El título es obligatorio y no puede estar vacío ni contener solamente espacios. Los únicos estados aceptados son `pendiente`, `en_progreso` y `completada`. Una tarea nueva inicia en `pendiente`.

## 5. Funciones implementadas

| Función | Responsabilidad | Método o recurso principal |
|---|---|---|
| `agregarTarea(tareas, titulo)` | Crea una tarea con ID nuevo y estado pendiente. | Spread y `map()` |
| `listarTareas(tareas)` | Devuelve una copia del listado. | Spread |
| `buscarTareaPorId(tareas, id)` | Busca por ID o devuelve `null`. | `find()` |
| `actualizarEstadoTarea(tareas, id, estado)` | Cambia el estado de una tarea. | `map()` |
| `eliminarTarea(tareas, id)` | Excluye una tarea por ID. | `filter()` |
| `filtrarPorEstado(tareas, estado)` | Selecciona tareas por estado. | `filter()` |
| `obtenerResumen(tareas)` | Cuenta las tareas de cada estado. | `reduce()` |
| `hayTareasPendientes(tareas)` | Comprueba si existe alguna pendiente. | `some()` |
| `estanTodasCompletadas(tareas)` | Comprueba que exista al menos una y todas estén completadas. | `every()` |
| `ordenarTareasPorTitulo(tareas)` | Devuelve una copia ordenada alfabéticamente. | `sort()` |
| `obtenerTitulos(tareas)` | Extrae los títulos en el orden original. | `map()` |

## 6. Decisiones de diseño y validaciones

- Las funciones que modifican la colección (`agregarTarea`, `actualizarEstadoTarea` y `eliminarTarea`) devuelven un arreglo nuevo. No cambian el arreglo recibido.
- `ordenarTareasPorTitulo` crea primero una copia con spread y ordena esa copia, porque `sort()` modifica el arreglo sobre el que se ejecuta.
- Se utiliza `trim()` para rechazar títulos vacíos o formados solo por espacios y para guardar el título sin espacios sobrantes al inicio o al final.
- Se valida que los estados sean exactamente `pendiente`, `en_progreso` o `completada`.
- `estanTodasCompletadas` devuelve `false` para un arreglo vacío, tal como solicita la guía.
- Los datos se guardan en memoria; al cerrar el programa se pierden.

## 7. Pruebas y evidencias

La batería de pruebas comprueba los escenarios CP-01 a CP-13 de la guía, además de búsquedas exitosas, IDs inexistentes, validaciones y conservación de los arreglos originales.

Para generar la evidencia solicitada por el instructor:

1. Ejecuta `npm start` y toma una captura donde se vean las operaciones y sus resultados.
2. Ejecuta `npm test` y toma una captura donde aparezca el resumen de pruebas aprobadas.
3. Conserva las capturas junto con este proyecto para tu entrega.

## 8. Ideas para la sustentación técnica

**¿Cuál es la diferencia entre `map()`, `filter()` y `find()`?**

- `map()` recorre el arreglo y construye otro arreglo transformando cada elemento.
- `filter()` construye un arreglo nuevo con los elementos que cumplen una condición.
- `find()` devuelve el primer elemento que cumple una condición; si no encuentra ninguno, devuelve `undefined` (en este proyecto se convierte en `null`).

**¿Por qué se utiliza `return`?**

`return` entrega el resultado de una función al lugar desde donde fue llamada. Así se puede guardar el nuevo arreglo o utilizar el valor que devuelve una operación.

**¿Por qué `sort()` puede modificar el arreglo original y cómo se evita?**

`sort()` ordena el mismo arreglo. Para conservar el original se crea una copia con `[...tareas]` y se ordena esa copia.

**¿Qué sucede cuando `every()` se ejecuta sobre un arreglo vacío?**

Devuelve `true` por definición. Por eso la función `estanTodasCompletadas` primero comprueba que la colección tenga por lo menos una tarea.

**¿Cómo se detectan estados no permitidos y títulos con solo espacios?**

Se comprueba que el estado esté incluido en la lista de estados válidos. Para el título se utiliza `trim()` y se verifica que el resultado no sea una cadena vacía.

**¿Qué pruebas demuestran que una función no modifica los datos recibidos?**

Se comprueba que el arreglo original conserve sus valores después de llamar a la función y que el resultado sea una referencia de arreglo diferente cuando corresponde.

---

**Importante para la entrega:** revisa el código, ejecuta los comandos y practica explicar cada función con tus propias palabras. La guía evalúa tanto el funcionamiento como la comprensión del aprendiz.
