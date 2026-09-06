export { pintarMatriculas, verDatosAlumno };

/**
 * Funcion usada para el resalte de la fila seleccionada en alguna tabla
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
 * Agrega los event a los botones
 */
document.addEventListener("DOMContentLoaded", () => {
    const btnVerDatosAlumno = document.getElementById("boton-ver-datos-alumno");

    if (btnVerDatosAlumno) {
        btnVerDatosAlumno.addEventListener("click", () => {verDatosAlumno()});
    }

    const btnCalcularPromedio = document.getElementById("boton-calcular-promedio");

    if (btnCalcularPromedio) {
        btnCalcularPromedio.addEventListener("click", calcularPromedio);
    }
    
});

/**
 * Funcion ligada a un event inicial
 * Se asigna su ejecucion al inicio de la pagina, 
 * para cargar todas las matriculas/alumnos registrados
 */
document.addEventListener('DOMContentLoaded' , async() => {
    await pintarMatriculas();
});

/**
 * Obtiene los datos del alumno buscado
 * @param {*} matricula matricula a buscar
 * @returns el alumno con datos
 */
async function obtenerAlumno(matricula) {
    
    // Incluimos la matrícula en la URL (Query Parameter)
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
 * Obtiene todas las matriculas regitradas
 * @returns array con las matriculas registradas
 */
async function obtenerMatriculas() {
    
    // Incluimos la matrícula en la URL (Query Parameter)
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

    // Convertido a un array de matriculas
    const matriculas = datos.data || [];

    return matriculas;
}

/**
 * Calcula el promedio del alumno con la matricula en el recuadro matricula del formulario
 * @returns usado para detener la ejecucucion de la funcion
 */
async function calcularPromedio() {
    const matricula = document.getElementById("input-matricula").value.trim();

    // Incluimos la matrícula en la URL (Query Parameter)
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
 * Funcion usada para pintar las matriculas en la tabla de alumnos registrados
 * @returns usado para detener la ejecucucion de la funcion
 */
async function pintarMatriculas() {
    //Obtencion datos
    const matriculas = await obtenerMatriculas() || [];

    if(matriculas.length === 0){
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
 * Escribe los datos de los alumnos en los campos correspondientes
 * 
 * @param {*} matriculaOpcional  Puede provenir desde la interfaz(tabla) 
 * o desde la actualizacion cuando hay una baja o alta de experiencias
 */
async function verDatosAlumno(matriculaOpcional) {
    document.getElementById("promedio").textContent = '--';
    const filaSeleccionada = document.querySelector("#tabla-alumnos tbody tr.selected");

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