// Agrega los event a los botones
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

// Agrega los event a los inputs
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
                if (num < 1) e.target.value = 1;
                if (num > 10) e.target.value = 10;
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
                if (num < 6) e.target.value = 6;
                if (num > 10) e.target.value = 10;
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

// Validar datos personales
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
    const creditos = Number(document.getElementById("input-creditos").value);
    const calificacion = Number(document.getElementById("input-calificacion").value);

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

