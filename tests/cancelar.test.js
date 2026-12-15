import { describe, test, expect } from "vitest";
import { GestorCitas } from "../patrones/GestorCitas.js";

describe("Cancelar cita", () => {
    test("cancela una cita existente por su id", () => {
        const gestor = new GestorCitas();
        gestor.citas.push({ id: 1, paciente: "Juan" });
        expect(gestor.cancelarCita(1)).toBe(true);
        expect(gestor.listarCitas()).toHaveLength(0);
    });

    test("devuelve false si la cita no existe", () => {
        const gestor = new GestorCitas();
        expect(gestor.cancelarCita(99)).toBe(false);
    });
});
