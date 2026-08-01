// 1. Seleccionar los elementos principales del DOM
const inputTarea = document.getElementById('nueva-tarea');
const btnAgregar = document.getElementById('btn-agregar');
const listaTareas = document.getElementById('lista-tareas');

// Función principal para manejar las tareas
function agregarTarea() {
    const texto = inputTarea.value.trim(); // Obtenemos el texto sin espacios extras
    
    // Validar que no envíen una tarea vacía
    if (texto === '') {
        alert('Por favor, escribe una tarea válida.');
        return;
    }

    // 2. CREAR Y LISTAR TAREAS: Crear el elemento <li>
    const li = document.createElement('li');

    // Crear un span para contener el texto de la tarea
    const spanTexto = document.createElement('span');
    spanTexto.textContent = texto;
    spanTexto.classList.add('texto-tarea');
    
    // 3. TACHAR TAREAS: Al hacer clic en el texto, se alterna la clase CSS
    spanTexto.addEventListener('click', function() {
        spanTexto.classList.toggle('tachada');
    });

    // Contenedor para los botones de acciones
    const divAcciones = document.createElement('div');
    divAcciones.classList.add('acciones');

    // 4. EDITAR TAREAS: Crear botón de editar
    const btnEditar = document.createElement('button');
    btnEditar.textContent = 'Editar';
    btnEditar.classList.add('btn-editar');
    btnEditar.addEventListener('click', function() {
        // Usamos prompt para pedir el nuevo texto, mostrando el texto actual por defecto
        const nuevoTexto = prompt('Edita tu tarea:', spanTexto.textContent);
        
        // Si el usuario no cancela y el texto no está vacío, actualizamos
        if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
            spanTexto.textContent = nuevoTexto.trim();
            spanTexto.classList.remove('tachada'); // Quitamos el tachado si fue editada
        }
    });

    // 5. ELIMINAR TAREAS: Crear botón de eliminar
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.classList.add('btn-eliminar');
    btnEliminar.addEventListener('click', function() {
        li.remove(); // Elimina el elemento del DOM
    });

    // Ensamblar todo: meter botones en el div, y el texto/div en el <li>
    divAcciones.appendChild(btnEditar);
    divAcciones.appendChild(btnEliminar);
    
    li.appendChild(spanTexto);
    li.appendChild(divAcciones);

    // Agregar el <li> completo a la lista <ul>
    listaTareas.appendChild(li);

    // Limpiar el campo de texto para la siguiente tarea
    inputTarea.value = '';
}

// Escuchar el evento clic en el botón
btnAgregar.addEventListener('click', agregarTarea);

// Escuchar la tecla "Enter" en el input para más comodidad
inputTarea.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});