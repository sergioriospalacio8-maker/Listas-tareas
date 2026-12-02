const tareaInput = document.querySelector("#tareaInput");
const agregarBtn = document.querySelector("#agregarBtn");
const listaTareas = document.querySelector("#listaTareas");

const totalTexto = document.querySelector("#total");
const completadasTexto = document.querySelector("#completadas");
const pendientesTexto = document.querySelector("#pendientes");

const barraProgreso = document.querySelector("#progreso");
const porcentajeTexto = document.querySelector("#porcentaje");

const mensajeError = document.querySelector("#mensajeError");
const mensajeVacio = document.querySelector("#mensajeVacio");

function agregarTarea() {

    const textoTarea = tareaInput.value.trim();

    if (textoTarea === "") {

        mensajeError.textContent = "Por favor, escribe una tarea.";
        tareaInput.focus();

        return;
    }

    const nuevaTarea = document.createElement("li");

    nuevaTarea.classList.add("tarea");

    const texto = document.createElement("span");

    texto.classList.add("texto-tarea");

    texto.textContent = textoTarea;

    const acciones = document.createElement("div");

    acciones.classList.add("acciones");

    const botonCompletar = document.createElement("button");

    botonCompletar.type = "button";
    botonCompletar.textContent = "Completar";
    botonCompletar.classList.add("btn-completar");

    botonCompletar.dataset.action = "completar";

    const botonEliminar = document.createElement("button");

    botonEliminar.type = "button";
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("btn-eliminar");

    botonEliminar.dataset.action = "eliminar";

    acciones.append(botonCompletar, botonEliminar);

    nuevaTarea.append(texto, acciones);

    listaTareas.append(nuevaTarea);
  
    tareaInput.value = "";

    mensajeError.textContent = "";

    actualizarProgreso();

}


listaTareas.addEventListener("click", function(evento) {

    const boton = evento.target.closest("button");

    if (!boton || !listaTareas.contains(boton)) {
        return;
    }

    const tarea = boton.closest(".tarea");

    if (!tarea) {
        return;
    }

    const accion = boton.dataset.action;

    if (accion === "completar") {

        tarea.classList.toggle("completada");

        const estaCompletada = tarea.classList.contains("completada");

        if (estaCompletada) {

            boton.textContent = "Desmarcar";
            boton.classList.remove("btn-completar");
            boton.classList.add("btn-desmarcar");

        } else {

            boton.textContent = "Completar";
            boton.classList.remove("btn-desmarcar");
            boton.classList.add("btn-completar");

        }

    }

    if (accion === "eliminar") {
        tarea.remove();

    }

    actualizarProgreso();

});

function actualizarProgreso() {

    const tareas = listaTareas.querySelectorAll(".tarea");
    const total = tareas.length;
    let completadas = 0;

    tareas.forEach(function(tarea) {

        if (tarea.classList.contains("completada")) {

            completadas++;

        }

    });

    const pendientes = total - completadas;
    let porcentaje = 0;

    if (total > 0) {

        porcentaje = Math.round((completadas / total) * 100);

    }

    totalTexto.textContent = total;
    completadasTexto.textContent = completadas;
    pendientesTexto.textContent = pendientes;
    barraProgreso.style.width = porcentaje + "%";
    porcentajeTexto.textContent = porcentaje + " % completado";

    if (total === 0) {

        mensajeVacio.hidden = false;

    } else {

        mensajeVacio.hidden = true;

    }

}

   agregarBtn.addEventListener("click", function() {

    agregarTarea();

});

   tareaInput.addEventListener("keydown", function(evento) {

    if (evento.key === "Enter") {

        agregarTarea();

    }

});

actualizarProgreso();
