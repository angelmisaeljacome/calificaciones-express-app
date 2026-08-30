import { Alumno } from "../classes/Alumno";

// Funcion usada para el resalte de la fila seleccionada en alguna tabla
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


//Obtiene del servidor los datos del alumno buscado
async function obtenerDatosAlumno(matricula) {
    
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
    const datos = await respuesta.json();
    console.log(datos); // Corregido: imprimir la variable correcta

    // Instanciamos el objeto Alumno y sus Experiencias asociadas
    const alumno = new Alumno(
        datos.matricula,
        datos.nombre,
        datos.experiencias ? datos.experiencias.map(exp => new Experiencia(exp.nombre, exp.creditos, exp.calificacion)) : []
    );

    console.log("Alumno instanciado:", alumno);
    console.log("Promedio:", alumno.promedio);

    return alumno;
}

// Funcion usada para pintar los datos en los campos de datos personales
// y en la tabla de experiencias cursadas/registradas
async function verDatosAlumno() {
    const filaSeleccionada = document.querySelector("#tabla-alumnos tbody tr.selected");

    if(!filaSeleccionada){
        alert("Seleccione algun alumno en la tabla");
        return;
    }

    const matricula = filaSeleccionada.cells[0].textContent.trim();
    const alumno = await obtenerDatosAlumno(matricula);

    document.getElementById("nombre-alumno").textContent = alumno.nombre;
    document.getElementById("matricula").textContent = alumno.matricula;


    if(alumno.experiencias.length === 0){
        return;
    }
    let cadena = '';

    for (const experiencia of alumno.experiencias) {
        cadena = 
        `<tr>   <td>${experiencia.nombre}</td>
                <td>${experiencia.creditos}</td>
                <td>${experiencia.calificacion}</td> </tr>`;
        
    }

    document.querySelector("#tabla-experiencias-cursadas tbody").innerHTML = cadena;
}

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
        return null;
    }

    // Obtenemos los datos del JSON
    const datos = await respuesta.json();
    console.log(datos); 

    // Convertido a un array de matriculas
    const matriculas = datos.matriculas || [];

    console.log("Alumnos matriculas:", matriculas);

    return matriculas;
}

// Funcion usada para pintar las matriculas en la tabla de alumnos registrados
async function verAlumnos() {
    const matriculas = obtenerMatriculas();

    if(matriculas.length === 0){
        return;
    }

    let cadena = '';

    for (const matricula of matriculas) {
        cadena = 
        `<tr>   <td>${matricula}</td>   </tr>`;
    }

    document.querySelector("#tabla-alumnos tbody").innerHTML = cadena;
}


async function calcularPromedio() {
    const matricula = document.getElementById("matricula").value;
    const alumno = await obtenerDatosAlumno(matricula);

    if(!alumno){
        alert("No se encontro el alumno");
        return;
    }
    
    document.getElementById("promedio").textContent = alumno.promedio;
}