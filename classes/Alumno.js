class Alumno {
    #matricula;
    #nombre;
    #experiencias;

    constructor(matricula = "", nombre = "", experiencias = []) {
        this.#matricula = matricula;
        this.#nombre = nombre;
        this.#experiencias = experiencias;
    }

    get matricula() { return this.#matricula; }

    get nombre() { return this.#nombre; }

    get experiencias() { return this.#experiencias; }

    agregarExperiencia(experiencia) {
        this.#experiencias.push(experiencia);
    }

    set matricula(nMatricula) { this.#matricula = nMatricula; }

    set nombre(nNombre) { this.#nombre = nNombre; }

    set experiencias(nExperiencias) { this.#experiencias = nExperiencias; }

    get promedio() {
        let creditos = 0;
        let suma = 0;

        for (let experiencia of this.#experiencias) {
            suma += experiencia.calificacion * experiencia.creditos;
            creditos += experiencia.creditos;
        }
        return suma / creditos;
    }

    toJSON() {
        return {
            matricula: this.#matricula,
            nombre: this.#nombre,
            experiencias: this.#experiencias
        };
    }
}
module.exports = Alumno;