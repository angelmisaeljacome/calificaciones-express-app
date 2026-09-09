/**
 * Funciones para consultar y mostrar información de los alumnos
 * y sus experiencias educativas en la interfaz.
 *
 * @module scriptConsulta
 */

export { pintarMatriculas, verDatosAlumno };

/**
 * Función usada para resaltar la fila seleccionada en alguna tabla.
 *
 * @function
 * @returns {void}
 */
document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', (event) => {
        // Buscar si el clic fue dentro de una celda (td) o fila (tr) de una tabla
        const fila = event.target.closest('tbody tr');
        if (!fila) return;

        // Obtener la tabla correspondiente a esa fila
        const tabla = fila.closest('table');

        // Quitar la clase 'selected' de las demás filas de esa tabla
        tabla.querySelectorAll('tbody tr').forEach(tr => tr.classList.remove('selected'));

        // Marcar solo la fila cliqueada
        fila.classList.add('selected');
    });
});

/**
 * Agrega los eventos a los botones de consulta y cálculo de promedio.
 *
 * @function
 * @returns {void}
 */
document.addEventListener("DOMContentLoaded", () => {
    const btnVerDatosAlumno = document.getElementById("boton-ver-datos-alumno");

    if (btnVerDatosAlumno) {
        btnVerDatosAlumno.addEventListener("click", () => {
            verDatosAlumno();
        });
    }

    const btnCalcularPromedio = document.getElementById("boton-calcular-promedio");

    if (btnCalcularPromedio) {
        btnCalcularPromedio.addEventListener("click", calcularPromedio);
    }
});

/**
 * Función ligada a un evento inicial.
 *
 * Se ejecuta al inicio de la página para cargar todas
 * las matrículas de los alumnos registrados.
 *
 * @async
 * @function
 * @returns {Promise<void>} Finaliza la carga inicial de las matrículas.
 */
document.addEventListener('DOMContentLoaded', async () => {
    await pintarMatriculas();
});

/**
 * Obtiene los datos del alumno buscado.
 *
 * @async
 * @function obtenerAlumno
 * @param {string} matricula - Matrícula del alumno a buscar.
 * @returns {Promise<Object|null>} Datos del alumno encontrado o null si ocurre un error.
 */
async function obtenerAlumno(matricula) {

    // Incluimos la matrícula en la URL
    const respuesta = await fetch(`/api/alumnos/${encodeURIComponent(matricula)}`, {
        method: "GET",
        headers: {
            "Accept": "application/json"
        }
    });

    // Validamos si la respuesta del servidor fue exitosa
    if (!respuesta.ok) {
        alert("Ocurrió un error, datos no obtenidos");
        return null;
    }

    // Obtenemos los datos del JSON
    const resultado = await respuesta.json();

    return resultado.data;
}

/**
 * Obtiene todas las matrículas registradas.
 *
 * @async
 * @function obtenerMatriculas
 * @returns {Promise<Array<string>>} Arreglo con las matrículas registradas.
 */
async function obtenerMatriculas() {

    // Incluimos la matrícula en la URL
    const respuesta = await fetch(`/api/alumnos/`, {
        method: "GET",
        headers: {
            "Accept": "application/json"
        }
    });

    // Validamos si la respuesta del servidor fue exitosa
    if (!respuesta.ok) {
        alert("Ocurrió un error, datos no obtenidos");
        return [];
    }

    // Obtenemos los datos del JSON
    const datos = await respuesta.json();

    // Convertido a un array de matrículas
    const matriculas = datos.data || [];

    return matriculas;
}

/**
 * Calcula el promedio del alumno cuya matrícula se encuentra
 * en el campo correspondiente del formulario.
 *
 * @async
 * @function calcularPromedio
 * @returns {Promise<void>} Finaliza el cálculo y muestra el promedio.
 */
async function calcularPromedio() {
    const matricula = document.getElementById("input-matricula").value.trim();

    // Incluimos la matrícula en la URL
    const respuesta = await fetch(`/api/alumnos/${encodeURIComponent(matricula)}/promedio`, {
        method: "GET",
        headers: {
            "Accept": "application/json"
        }
    });

    // Obtenemos los datos del JSON
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        alert(resultado.mensaje);
        return;
    } else {
        alert(resultado.mensaje);
    }

    document.getElementById("promedio").textContent = resultado.data;
}

/**
 * Pinta las matrículas en la tabla de alumnos registrados.
 *
 * Obtiene las matrículas desde el servidor y genera las filas
 * correspondientes dentro de la tabla.
 *
 * @async
 * @function pintarMatriculas
 * @returns {Promise<void>} Finaliza la actualización de la tabla.
 */
async function pintarMatriculas() {

    // Obtencion datos
    const matriculas = await obtenerMatriculas() || [];

    if (matriculas.length === 0) {
        alert("BD vacia");
        return;
    }

    let cadena = '';

    for (const matricula of matriculas) {
        cadena +=
            `<tr>   <td>${matricula}</td>   </tr>`;
    }

    document.querySelector("#tabla-alumnos tbody").innerHTML = cadena;
}

/**
 * Escribe los datos del alumno en los campos correspondientes
 * de la interfaz.
 *
 * La matrícula puede provenir de la interfaz, mediante la fila
 * seleccionada en la tabla, o de una llamada realizada desde otra
 * función después de una actualización.
 *
 * @async
 * @function verDatosAlumno
 * @param {string} [matriculaOpcional] - Matrícula del alumno. Es opcional
 * y puede obtenerse de la fila seleccionada si no se proporciona.
 * @returns {Promise<void>} Finaliza la actualización de los datos del alumno.
 */
async function verDatosAlumno(matriculaOpcional) {
    document.getElementById("promedio").textContent = '--';

    const filaSeleccionada =
        document.querySelector("#tabla-alumnos tbody tr.selected");

    let matricula = matriculaOpcional;

    if (!matricula && filaSeleccionada) {
        matricula = filaSeleccionada.cells[0].innerText.trim();
    }

    if (!matricula) {
        alert("Seleccione algún alumno en la tabla");
        return;
    }

    const alumno = await obtenerAlumno(matricula);

    // if(!alumno){
    //     return;
    // }

    document.getElementById("nombre-alumno").value = alumno.nombre;
    document.getElementById("input-matricula").value = alumno.matricula;

    const listExperiencias = alumno.experiencias || [];

    let cadena = '';

    for (const experiencia of listExperiencias) {
        cadena +=
            `<tr>   <td>${experiencia.nombre}</td>
                    <td>${experiencia.creditos}</td>
                    <td>${experiencia.calificacion}</td> </tr>`;
    }

    document.querySelector("#tabla-experiencias-cursadas tbody").innerHTML = cadena;
}