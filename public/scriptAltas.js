/**
 * Importa funciones para mostrar las matrículas y los datos de un alumno.
 *
 * @module scriptAltas
 */

import { pintarMatriculas, verDatosAlumno } from './scriptConsulta.js';

/**
 * Agrega los eventos a los botones de la interfaz.
 *
 * Se registra el evento click para guardar alumnos y agregar
 * experiencias educativas.
 *
 * @function
 * @returns {void} No devuelve ningún valor.
 */
document.addEventListener("DOMContentLoaded", () => {
    const btnGuardarAlumno = document.getElementById("boton-guardar-alumno");
    const btnAgregarExperiencia = document.getElementById("boton-agregar-experiencia");

    if (btnGuardarAlumno) {
        btnGuardarAlumno.addEventListener("click", guardarAlumno);
    }

    if (btnAgregarExperiencia) {
        btnAgregarExperiencia.addEventListener("click", agregarExperiencia);
    }
});

/**
 * Agrega los eventos a los inputs de créditos y calificación.
 *
 * Controla las teclas permitidas, limita los valores a los rangos
 * establecidos y asigna valores predeterminados cuando los campos
 * quedan vacíos.
 *
 * @function
 * @returns {void} No devuelve ningún valor.
 */
document.addEventListener("DOMContentLoaded", () => {
    const inputCreditos = document.getElementById("input-creditos");
    const inputCalificacion = document.getElementById("input-calificacion");

    if (inputCreditos) {

        // Bloquear teclas no deseadas (e, E, +, -, .)
        inputCreditos.addEventListener('keydown', (e) => {
            if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                e.preventDefault();
            }
        });

        // Controlar rangos al escribir
        inputCreditos.addEventListener('input', (e) => {
            const val = e.target.value;

            if (val !== '') {
                const num = Number(val);

                if (num < 1) {
                    e.target.value = 1;
                }

                if (num > 10) {
                    e.target.value = 10;
                }
            }
        });

        // Restaurar valor por defecto si se deja vacío
        inputCreditos.addEventListener('blur', (e) => {
            if (e.target.value === '') {
                e.target.value = 1;
            }
        });
    }

    if (inputCalificacion) {

        // Bloquear teclas no deseadas (e, E, +, -, .)
        inputCalificacion.addEventListener('keydown', (e) => {
            if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                e.preventDefault();
            }
        });

        // Controlar rangos al escribir
        inputCalificacion.addEventListener('input', (e) => {
            const val = e.target.value;

            if (val !== '') {
                const num = Number(val);

                if (num < 6) {
                    e.target.value = 6;
                }

                if (num > 10) {
                    e.target.value = 10;
                }
            }
        });

        // Restaurar valor por defecto si se deja vacío
        inputCalificacion.addEventListener('blur', (e) => {
            if (e.target.value === '') {
                e.target.value = 6;
            }
        });
    }
});

/**
 * Función para agregar un alumno con sus datos personales.
 *
 * Valida los datos personales del alumno y posteriormente
 * realiza una petición HTTP al servidor para guardarlos.
 *
 * @async
 * @function guardarAlumno
 * @returns {Promise<void>} No devuelve ningún valor.
 */
async function guardarAlumno() {

    // Validacion
    if (!validarDatosPersonales()) {
        return;
    }

    const matricula = document.getElementById("input-matricula").value;
    const nombre = document.getElementById("nombre-alumno").value;

    // Construccion peticion/respuesta
    const respuesta = await fetch("/api/alumnos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            matricula: matricula,
            nombre: nombre
        })
    });

    // Obtencion resultado respuesta
    const resultado = await respuesta.json();

    // Validacion respuesta del servidor
    if (respuesta.ok) {
        await pintarMatriculas();
        alert(resultado.mensaje);
    } else {
        alert(resultado.mensaje);
    }
}

/**
 * Función para agregar una experiencia educativa al alumno.
 *
 * Valida los datos de la experiencia y posteriormente realiza
 * una petición HTTP al servidor para agregarla.
 *
 * @async
 * @function agregarExperiencia
 * @returns {Promise<void>} No devuelve ningún valor.
 */
async function agregarExperiencia() {

    if (!validarDatosExperiencia()) {
        return;
    }

    const matricula = document.getElementById("input-matricula").value.trim();

    const nombre = document.getElementById("nombre-experiencia").value.trim();
    const creditos = Number(document.getElementById("input-creditos").value);
    const calificacion = Number(document.getElementById("input-calificacion").value);

    // Construccion peticion/respuesta
    const respuesta = await fetch(
        `/api/alumnos/${encodeURIComponent(matricula)}/experiencias`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nombreExp: nombre,
                creditos: creditos,
                calificacion: calificacion
            })
        }
    );

    // Construccion resultado segun respuesta
    const resultado = await respuesta.json();

    // Validacion respuesta
    if (respuesta.ok) {
        alert(resultado.mensaje);

        await verDatosAlumno(
            document.getElementById("input-matricula").value
        );
    } else {
        alert(resultado.mensaje);
    }
}

/**
 * Valida los datos personales del alumno.
 *
 * Comprueba que la matrícula y el nombre no estén vacíos
 * y que la matrícula tenga el formato establecido.
 *
 * @function validarDatosPersonales
 * @returns {boolean} true si los datos son válidos; false en caso contrario.
 */
function validarDatosPersonales() {
    const matricula = document.getElementById("input-matricula").value;
    const nombre = document.getElementById("nombre-alumno").value;

    // Formato: S + 8 dígitos
    const formatoMatricula = /^S\d{8}$/;

    // Validacion extension matricula
    if (matricula.trim().length === 0 || nombre.trim().length === 0) {
        alert("Complete los campos de datos personales");
        return false;
    }

    // Validacion formato matricula
    if (!formatoMatricula.test(matricula.trim())) {
        alert("La matrícula debe tener el formato S12345678");
        return false;
    }

    return true;
}

/**
 * Valida los datos de una experiencia educativa.
 *
 * Comprueba que el nombre, los créditos y la calificación
 * hayan sido proporcionados.
 *
 * @function validarDatosExperiencia
 * @returns {boolean} true si los datos son válidos; false en caso contrario.
 */
function validarDatosExperiencia() {
    const nombre = document.getElementById("nombre-experiencia").value.trim();
    const creditos = Number(
        document.getElementById("input-creditos").value
    );
    const calificacion = Number(
        document.getElementById("input-calificacion").value
    );

    if (nombre.length === 0 || creditos === "" || calificacion === "") {
        alert("Complete los campos de datos de la Experiencia");
        return false;
    }

    return true;
}