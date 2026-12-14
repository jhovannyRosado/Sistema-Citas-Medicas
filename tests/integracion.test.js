import { describe, it, expect } from "vitest";

import {
    CitaGeneral,
    CitaPediatria,
    CitaCardiologia
} from "../patrones/EstrategiaCitas.js";

// Función que simula lo que hace tu script.js al agendar
function obtenerEstrategia(especialidad) {
    if (especialidad === "Pediatría") return new CitaPediatria();
    if (especialidad === "Cardiología") return new CitaCardiologia();
    return new CitaGeneral();
}

function agendarCita(nuevaCita, citasExistentes) {
    const estrategia = obtenerEstrategia(nuevaCita.especialidad);
    const citaConDuracion = {
        ...nuevaCita,
        duracion: estrategia.duracion,
        estado: "Pendiente"
    };

    if (estrategia.hayConflicto(citaConDuracion, citasExistentes)) {
        return { exito: false, mensaje: "Conflicto de horario" };
    }

    citasExistentes.push(citaConDuracion);
    return { exito: true, cita: citaConDuracion };
}

describe("Pruebas de Integración - Flujo completo de agendar", () => {

    it("INT-01: Debe agendar una cita general con duración 30 y guardarla", () => {
        const citas = [];
        const resultado = agendarCita({
            medico: "Dr. Pérez",
            fecha: "2026-12-01",
            hora: "09:00",
            especialidad: "Medicina General"
        }, citas);

        expect(resultado.exito).toBe(true);
        expect(resultado.cita.duracion).toBe(30);
        expect(citas.length).toBe(1);
    });

    it("INT-02: Debe agendar pediatría con 45 min y detectar que choca con la siguiente", () => {
        const citas = [];
        // Primera cita pediatría 09:00 - 09:45
        agendarCita({
            medico: "Dra. López",
            fecha: "2026-12-01",
            hora: "09:00",
            especialidad: "Pediatría"
        }, citas);

        // Segunda cita 09:30 choca porque la primera termina 09:45
        const resultado = agendarCita({
            medico: "Dra. López",
            fecha: "2026-12-01",
            hora: "09:30",
            especialidad: "Pediatría"
        }, citas);

        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("Conflicto de horario");
        expect(citas.length).toBe(1);
    });

    it("INT-03: Debe permitir dos citas de distinto médico a la misma hora", () => {
        const citas = [];
        agendarCita({
            medico: "Dr. Pérez",
            fecha: "2026-12-01",
            hora: "09:00",
            especialidad: "Medicina General"
        }, citas);

        const resultado = agendarCita({
            medico: "Dr. Gómez",
            fecha: "2026-12-01",
            hora: "09:00",
            especialidad: "Cardiología"
        }, citas);

        expect(resultado.exito).toBe(true);
        expect(resultado.cita.duracion).toBe(60);
        expect(citas.length).toBe(2);
    });

    it("INT-04: Debe permitir cardiología 10:00 si la anterior termina 09:30", () => {
        const citas = [];
        agendarCita({
            medico: "Dr. Pérez",
            fecha: "2026-12-01",
            hora: "09:00",
            especialidad: "Medicina General"
        }, citas);

        const resultado = agendarCita({
            medico: "Dr. Pérez",
            fecha: "2026-12-01",
            hora: "10:00",
            especialidad: "Cardiología"
        }, citas);

        expect(resultado.exito).toBe(true);
        expect(citas.length).toBe(2);
    });

});
