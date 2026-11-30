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

    acciones.append(botonCompletar, botonEliminar);

    nuevaTarea.append(texto, acciones);

    listaTareas.append(nuevaTarea);

    tareaInput.value = "";
    mensajeError.textContent = "";

    actualizarProgreso();

}

