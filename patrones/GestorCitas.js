import { EstrategiaCita } from "./EstrategiaCitas.js";

// Después de refactorizar: esta clase solo gestiona, no calcula duración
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
}

export { GestorCitas };
