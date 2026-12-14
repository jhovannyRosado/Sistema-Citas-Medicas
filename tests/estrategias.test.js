import { describe, it, expect } from "vitest";

import {
    CitaGeneral,
    CitaPediatria,
    CitaCardiologia
} from "../patrones/EstrategiaCitas.js";

describe("Pruebas del patrón Strategy", () => {

    it("CP-01: Medicina general debe durar 30 minutos", () => {
        const estrategia = new CitaGeneral();
        expect(estrategia.duracion).toBe(30);
    });

    it("CP-02: Pediatría debe durar 45 minutos", () => {
        const estrategia = new CitaPediatria();
        expect(estrategia.duracion).toBe(45);
    });

    it("CP-03: Cardiología debe durar 60 minutos", () => {
        const estrategia = new CitaCardiologia();
        expect(estrategia.duracion).toBe(60);
    });

    it("CP-04: Debe detectar horarios que se cruzan", () => {
        const estrategia = new CitaGeneral();
        const nuevaCita = {
            medico: "Dr. Pérez",
            fecha: "2026-12-01",
            hora: "09:15"
        };
        const citas = [{
            medico: "Dr. Pérez",
            fecha: "2026-12-01",
            hora: "09:00",
            duracion: 30,
            estado: "Pendiente"
        }];
        expect(estrategia.hayConflicto(nuevaCita, citas)).toBe(true);
    });

    it("CP-05: Debe permitir horarios sin conflictos", () => {
        const estrategia = new CitaGeneral();
        const nuevaCita = {
            medico: "Dr. Pérez",
            fecha: "2026-12-01",
            hora: "10:00"
        };
        const citas = [{
            medico: "Dr. Pérez",
            fecha: "2026-12-01",
            hora: "09:00",
            duracion: 30,
            estado: "Pendiente"
        }];
        expect(estrategia.hayConflicto(nuevaCita, citas)).toBe(false);
    });
it("CP-06: Debe utilizar la duración predeterminada si la cita no tiene duración", () => {
    const estrategia = new CitaGeneral();

    const nuevaCita = {
        medico: "Dr. Pérez",
        fecha: "2026-12-01",
        hora: "09:15"
    };

    const citas = [{
        medico: "Dr. Pérez",
        fecha: "2026-12-01",
        hora: "09:00",
        estado: "Pendiente"
    }];

    expect(estrategia.hayConflicto(nuevaCita, citas)).toBe(true);
});
});
