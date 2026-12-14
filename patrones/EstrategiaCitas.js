class EstrategiaCita {
    constructor(duracion) {
        this.duracion = duracion;
    }

    hayConflicto(nuevaCita, citas) {
        const inicioNuevo = this.convertirHora(nuevaCita.hora);
        const finNuevo = inicioNuevo + this.duracion;

        return citas.some(cita => {

            if (
                cita.medico !== nuevaCita.medico ||
                cita.fecha !== nuevaCita.fecha ||
                cita.estado !== "Pendiente"
            ) {
                return false;
            }

            const inicioExistente = this.convertirHora(cita.hora);
            const finExistente = inicioExistente +
                (cita.duracion || this.duracion);

            return inicioNuevo < finExistente &&
                   inicioExistente < finNuevo;
        });
    }

    convertirHora(hora) {
        const [horas, minutos] = hora.split(":").map(Number);
        return horas * 60 + minutos;
    }
}

class CitaGeneral extends EstrategiaCita {
    constructor() {
        super(30);
    }
}

class CitaPediatria extends EstrategiaCita {
    constructor() {
        super(45);
    }
}

class CitaCardiologia extends EstrategiaCita {
    constructor() {
        super(60);
    }
}

export {
    EstrategiaCita,
    CitaGeneral,
    CitaPediatria,
    CitaCardiologia
};
