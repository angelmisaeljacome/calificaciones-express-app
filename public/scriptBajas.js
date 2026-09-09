/**
 * Funciones para eliminar alumnos y experiencias educativas
 * desde la interfaz de usuario.
 *
 * @module scriptBajas
 */

import { pintarMatriculas, verDatosAlumno } from './scriptConsulta.js';

/**
 * Agrega los eventos a los botones de eliminación.
 *
 * @function
 * @returns {void}
 */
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
 * Elimina un alumno por completo.
 *
 * Obtiene la matrícula del alumno seleccionado en la tabla
 * y envía una petición DELETE al servidor.
 *
 * @async
 * @function eliminarAlumno
 * @returns {Promise<void>} Finaliza la ejecución de la función.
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
 * Elimina una experiencia educativa de un alumno.
 *
 * Obtiene la experiencia seleccionada en la tabla y la matrícula
 * del alumno para enviar una petición DELETE al servidor.
 *
 * @async
 * @function eliminarExperiencia
 * @returns {Promise<void>} Finaliza la ejecución de la función.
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
 * Limpia los campos de datos personales, promedio
 * y la tabla de experiencias educativas.
 *
 * @function limpiarCampos
 * @returns {void} No devuelve ningún valor.
 */
function limpiarCampos() {
    // Campos de datos personales
    document.getElementById("nombre-alumno").value = '';
    document.getElementById("input-matricula").value = '';

    // Promedio
    document.getElementById("promedio").textContent = '--';

    // Tabla de experiencias
    document.querySelector("#tabla-experiencias-cursadas tbody").innerHTML = "";
}