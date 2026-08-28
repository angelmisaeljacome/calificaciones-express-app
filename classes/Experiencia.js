export class Experiencia {
    constructor(nombre, creditos, calificacion) {
        this._nombre = nombre;
        this._creditos = creditos;
        this._calificacion = calificacion;
    }

    get nombre() { return this._nombre; }

    get creditos() { return this._creditos }

    get calificacion() { return this._calificacion; }

    set nombre(nNombre) { this._nombre = nNombre; }

    set creditos(nCreditos) { this._creditos = nCreditos; }

    set calificacion(nCalificacion) { this._calificacion = nCalificacion; }
}
