import { describe, it } from 'vitest';
import { CitaGeneral } from '../patrones/EstrategiaCitas.js';

describe('Rendimiento', () => {
  it('mide tiempo de verificar 1000 citas', () => {
    const estrategia = new CitaGeneral();
    const citas = [];
    for (let i = 0; i < 1000; i++) {
      citas.push({ medico: 'Dr. Perez', fecha: '2026-12-01', hora: '10:00', duracion: 30, estado: 'Pendiente' });
    }

    const nuevaCita = { medico: 'Dr. Perez', fecha: '2026-12-01', hora: '10:00', duracion: 30, estado: 'Pendiente' };

    console.time('Comprobar conflictos - 1000 citas');
    const resultado = estrategia.hayConflicto(nuevaCita, citas);
    console.timeEnd('Comprobar conflictos - 1000 citas');
    console.log('Resultado hayConflicto:', resultado);
  });
});
