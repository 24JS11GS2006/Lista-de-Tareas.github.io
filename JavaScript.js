// Info date
const dateNumber = document.getElementById('dateNumber'); // Selecciona el elemento donde irá el número del día
const dateText = document.getElementById('dateText'); // Selecciona el elemento donde irá el nombre del día (ej. lunes)
const dateMonth = document.getElementById('dateMonth'); // Selecciona el elemento donde irá el mes (abreviado)
const dateYear = document.getElementById('dateYear'); // Selecciona el elemento donde irá el año

// Tasks Container
const tasksContainer = document.getElementById('tasksContainer'); // Contenedor donde se insertarán las tareas dinámicamente

const setDate = () => { // Función que asigna la fecha actual a los elementos HTML
    const date = new Date(); // Crea un objeto Date con la fecha y hora actuales
    dateNumber.textContent = date.toLocaleString('es', { day: 'numeric' }); // Inserta el día numérico en formato local (es)
    dateText.textContent = date.toLocaleString('es', { weekday: 'long' }); // Inserta el nombre del día en formato largo (ej. martes)
    dateMonth.textContent = date.toLocaleString('es', { month: 'short' }); // Inserta el mes en formato corto (ej. ene)
    dateYear.textContent = date.toLocaleString('es', { year: 'numeric' }); // Inserta el año en formato numérico (ej. 2026)
};

const addNewTask = event => { // Función que maneja el envío del formulario para crear una tarea nueva
    event.preventDefault(); // Evita que el formulario recargue la página al enviar
    const { value } = event.target.taskText; // Extrae el valor del input llamado taskText (desestructuración)
    if(!value) return; // Si el campo está vacío, no hace nada y sale de la función
    const task = document.createElement('div'); // Crea un nuevo div que representará la tarea
    task.classList.add('task', 'roundBorder'); // Agrega las clases CSS para estilo y borde redondeado
    task.addEventListener('click', changeTaskState) // Añade un listener para alternar el estado (hecha/no hecha) al hacer click
    task.textContent = value; // Pone el texto de la tarea dentro del div
    tasksContainer.prepend(task); // Inserta la nueva tarea al inicio del contenedor (prepend coloca al principio)
    event.target.reset(); // Resetea (vacía) los campos del formulario
};

const changeTaskState = event => { // Función que alterna el estado 'done' de una tarea cuando se hace click
    event.target.classList.toggle('done'); // Añade o quita la clase 'done' en el elemento clicado
};

const order = () => { // Función que separa tareas hechas y por hacer para devolverlas ordenadas
    const done = []; // Array para recopilar tareas completadas
    const toDo = []; // Array para recopilar tareas pendientes
    tasksContainer.childNodes.forEach( el => { // Itera por todos los nodos hijos del contenedor de tareas
        el.classList.contains('done') ? done.push(el) : toDo.push(el) // Si el elemento tiene clase 'done' lo manda a done, si no pues a toDo
    })
    return [...toDo, ...done]; // Devuelve un array nuevo que primero tiene pendientes y luego completadas
}

const renderOrderedTasks = () => { // Función que re-renderiza el contenedor según el orden devuelto por order()
    order().forEach(el => tasksContainer.appendChild(el)) // Recorre el array ordenado y vuelve a anexar cada elemento en el contenedor (los mueve en orden)
}

setDate(); // Llama a setDate() para inicializar la fecha en la interfaz cuando se carga el script