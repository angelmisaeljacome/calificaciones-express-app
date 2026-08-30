import { Alumno } from "../classes/Alumno";

async function eliminarAlumno() {
    const filaSeleccionada = document.querySelector("#tabla-alumnos tbody tr.selected");

    if(!filaSeleccionada){
        alert("Seleccione algun alumno en la tabla");
        return;
    }

    const matricula = filaSeleccionada.cells[0].textContent.trim();
    
    // Incluimos la matrícula en la URL (Query Parameter)
    const respuesta = await fetch(`/api/alumnos/${encodeURIComponent(matricula)}`, {
        method: "DELETE",
        headers: {
            "Accept": "application/json"
        }
    });

    // Validamos si la respuesta del servidor fue exitosa
    if (!respuesta.ok) {
        alert("Ocurrió un error, datos no obtenidos");
        return null;
    }

    await verAlumnos();
}

async function eliminarExperiencia() {
    const filaSeleccionada = document.querySelector("#tabla-experiencias-cursadas tbody tr.selected");

    if(!filaSeleccionada){
        alert("Seleccione alguna experiencia en la tabla");
        return;
    }

    const experiencia = filaSeleccionada.cells[0].textContent.trim();
    const matricula = document.getElementById("matricula").value;
    
    // Incluimos la matrícula en la URL (Query Parameter)
    const respuesta = await fetch(`/api/alumnos/${encodeURIComponent(matricula)}/experiencias/${encodeURIComponent(experiencia)}`, {
        method: "DELETE",
        headers: {
            "Accept": "application/json"
        }
    });

    // Validamos si la respuesta del servidor fue exitosa
    if (!respuesta.ok) {
        alert("Ocurrió un error, datos no obtenidos");
        return null;
    }

}