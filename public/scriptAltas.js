import { Alumno } from "../classes/Alumno";

function validarDatosPersonales() {
    const matricula = document.getElementById("matricula").value;
    const nombre = document.getElementById("nombre-alumno").value;

    if (matricula.trim().length === 0 || nombre.trim().length === 0) {
        alert("Complete los campos de datos personales");
        return false;
    }

    return true;
}

// Función para agregar un alumno con sus datos personales
async function guardarAlumno() {

    if (!validarDatosPersonales()) {
        return;
    }

    const matricula = document.getElementById("matricula").value;
    const nombre = document.getElementById("nombre-alumno").value;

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

    const resultado = await respuesta.json();

    console.log(resultado);

    if (respuesta.ok) {
        alert(resultado.mensaje);
    } else {
        alert("Ocurrió un error, alumno no guardado");
    }
}

// Validar datos de la experiencia
function validarDatosExperiencia() {
    const nombre = document.getElementById("nombre-experiencia").value;
    const creditos = Number(document.getElementById("creditos").value);
    const calificacion = Number(document.getElementById("calificacion").value);

    if (nombre.trim().length === 0 || creditos === undefined || calificacion === undefined) {
        alert("Complete los campos de datos de la Experiencia");
        return false;
    }

    return true;
}

// Función para agregar una experiencias educativa al alumno.
async function agregarExperiencia() {

    if (!validarDatosExperiencia()) {
        return;
    }

    const nombre = document.getElementById("nombre-experiencia").value;
    const creditos = Number(document.getElementById("creditos").value);
    const calificacion = Number(document.getElementById("calificacion").value);

    const respuesta = await fetch("/api/alumnos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nombre,
            creditos: creditos,
            calificacion: calificacion
        })
    });

    const resultado = await respuesta.json();

    console.log(resultado);

    if (respuesta.ok) {
        alert(resultado.mensaje);
    } else {
        alert("Ocurrió un error, Experiencia no guardada");
    }
}