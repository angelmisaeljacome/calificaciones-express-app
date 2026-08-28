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