import { EstrategiaCita } from "./EstrategiaCitas.js";

class GestorCitas {
    constructor() {
        this.citas = [];
    }

    tieneConflicto(nuevaCita, estrategia) {
        // Delega el cálculo a la estrategia
        return estrategia.hayConflicto(nuevaCita, this.citas);
    }

    agregarCita(nuevaCita, estrategia) {
        if (this.tieneConflicto(nuevaCita, estrategia)) {
            return false; // Hay conflicto
        }
        this.citas.push(nuevaCita);
        return true;
    }

    cancelarCita(id) {
        const indice = this.citas.findIndex(cita => cita.id === id);
        if (indice === -1) {
            return false; // No existe esa cita
        }
        this.citas.splice(indice, 1);
        return true;
    }

    listarCitas() {
        return [...this.citas];
    }
}

export { GestorCitas };
