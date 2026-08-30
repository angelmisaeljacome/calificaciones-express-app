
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

// Agrega los event a los botones
document.addEventListener("DOMContentLoaded", () => {
    const btnVerDatosAlumno = document.getElementById("boton-ver-datos-alumno");

    if (btnVerDatosAlumno) {
        btnVerDatosAlumno.addEventListener("click", verDatosAlumno);
    }

    const btnCalcularPromedio = document.getElementById("boton-calcular-promedio");

    if (btnCalcularPromedio) {
        btnCalcularPromedio.addEventListener("click", calcularPromedio);
    }
    
});

// Funcion ligada a un event inicial
// Funcion usada para pintar las matriculas en la tabla de alumnos registrados
document.addEventListener('DOMContentLoaded' , async() => {
    const matriculas = await obtenerMatriculas();

    if(!matriculas || matriculas.length === 0){
        alert("BD vacia");//Pendiente arreglar
        return;
    }

    let cadena = '';

    for (const matricula of matriculas) {
        cadena += 
        `<tr>   <td>${matricula}</td>   </tr>`;
    }

    document.querySelector("#tabla-alumnos tbody").innerHTML = cadena;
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
// Funcion ligada a un button/event
async function verDatosAlumno() {
    const filaSeleccionada = document.querySelector("#tabla-alumnos tbody tr.selected");

    if(!filaSeleccionada){
        alert("Seleccione algun alumno en la tabla");
        return;
    }

    const matricula = filaSeleccionada.cells[0].textContent.trim();
    const alumno = await obtenerDatosAlumno(matricula);

    document.getElementById("nombre-alumno").value = alumno.nombre;
    document.getElementById("matricula").value = alumno.matricula;


    if(!alumno || alumno.experiencias.length === 0){
        return;
    }
    let cadena = '';

    for (const experiencia of alumno.experiencias) {
        cadena += 
        `<tr>   <td>${experiencia.nombre}</td>
                <td>${experiencia.creditos}</td>
                <td>${experiencia.calificacion}</td> </tr>`;
        
    }

    document.querySelector("#tabla-experiencias-cursadas tbody").innerHTML = cadena;
}

// Se asigna su ejecucion al inicio de la pagina, para cargar odas las matriculas/alumnos registrados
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

// Calcula el promedio del alumno con la matricula en el recuadro matricula del formulario
// Funcion ligada a un button/event
async function calcularPromedio() {
    const matricula = document.getElementById("matricula").value;
    const alumno = await obtenerDatosAlumno(matricula);

    if(!alumno){
        alert("No se encontro el alumno, con la matricula del campo matricula");
        return;
    }
    
    document.getElementById("promedio").textContent = alumno.promedio;
}