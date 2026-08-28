export class Alumno {

    constructor(nombre, matricula, experiencias = []) {
        this._nombre = nombre;
        this._matricula = matricula;
        this._experiencias = experiencias;
    }

    get nombre() { return this._nombre; }

    get matricula() { return this._matricula; }

    get experiencias() { return this._experiencias; }

    agregarExperiencia(experiencia) {
        this._experiencias.push(experiencia);
    }

    set nombre(nNombre) { this._nombre = nNombre; }

    set matricula(nMatricula) { this._matricula = nMatricula; }

    set experiencias(nExperiencias) { this._experiencias = nExperiencias; }

    obtenerPromedio() {
        let creditos = 0;
        let suma = 0;

        for (let experiencia of this._experiencias) {
            suma += experiencia.calificacion * experiencia.creditos;
            creditos += experiencia.creditos;
        }
        return suma / creditos;
    }
}
