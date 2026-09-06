import { pintarMatriculas, verDatosAlumno } from './scriptConsulta.js';

// Agrega los event a los botones
document.addEventListener("DOMContentLoaded", () => {
    const btnEliminarAlumno = document.getElementById("boton-eliminar-alumno");
    const btnEliminarExperiencia = document.getElementById("boton-eliminar-experiencia");

    if (btnEliminarAlumno) {
        btnEliminarAlumno.addEventListener("click", eliminarAlumno);
    }

    if (btnEliminarExperiencia) {
        btnEliminarExperiencia.addEventListener("click", eliminarExperiencia);
    }
});

/**
 * Elimina un alumno por completo
 * @returns usado para detener la ejecucucion de la funcion
 */
async function eliminarAlumno() {
    const filaSeleccionada = document.querySelector("#tabla-alumnos tbody tr.selected");

    // Validacion seleccion en interfaz
    if (!filaSeleccionada) {
        alert("Seleccione algun alumno en la tabla");
        return;
    }

    const matricula = filaSeleccionada.cells[0].textContent.trim();

    // Construccion peticion/respuesta
    // Inclusion de la matrícula en la URL (Query Parameter)
    const respuesta = await fetch(`/api/alumnos/${encodeURIComponent(matricula)}`, {
        method: "DELETE",
        headers: {
            "Accept": "application/json"
        }
    });

    // Construccion resultado
    const resultado = await respuesta.json();

    // Validacion de la respuesta del servidor
    if (respuesta.ok) {
        await pintarMatriculas();
        limpiarCampos();
        alert(resultado.mensaje);
    } else {
        alert(resultado.mensaje);
    }
}

/**
 * Elimina una experiencia educativa de un alumno
 * @returns usado para detener la ejecucucion de la funcion
 */
async function eliminarExperiencia() {
    const filaSeleccionada = document.querySelector("#tabla-experiencias-cursadas tbody tr.selected");

    // Validacion seleccion en interfaz
    if (!filaSeleccionada) {
        alert("Seleccione alguna experiencia en la tabla");
        return;
    }

    const experiencia = filaSeleccionada.cells[0].textContent.trim();
    const matricula = document.getElementById("input-matricula").value.trim();

    // Construccion peticion/respuesta
    // Inclusion de la matrícula en la URL (Query Parameter)
    const respuesta = await fetch(`/api/alumnos/${encodeURIComponent(matricula)}/experiencias/${encodeURIComponent(experiencia)}`, {
        method: "DELETE",
        headers: {
            "Accept": "application/json"
        }
    });

    // Construccion resultado
    const resultado = await respuesta.json();

    // Validacion de la respuesta del servidor
    if (respuesta.ok) {
        await verDatosAlumno(matricula);
        alert(resultado.mensaje);
    } else {
        alert(resultado.mensaje);
    }
}

/**
 * Limpia los inputs de datos, promedio y la tabla de experiencias
 */
function limpiarCampos(){
    //Campos de datos personales
    document.getElementById("nombre-alumno").value = '';
    document.getElementById("input-matricula").value = '';

    //Promedio
    document.getElementById("promedio").textContent = '--';

    //Tabla de experiencias
    document.querySelector("#tabla-experiencias-cursadas tbody").innerHTML = "";

}