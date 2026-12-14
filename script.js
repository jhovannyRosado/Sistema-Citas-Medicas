
const formulario = document.getElementById("formularioCita");
const listaCitas = document.getElementById("listaCitas");

let citas = JSON.parse(localStorage.getItem("citasMedicas")) || [];

// Estrategias de las especialidades
const estrategias = {
    general: new CitaGeneral(),
    pediatria: new CitaPediatria(),
    cardiologia: new CitaCardiologia()
};

// Nombres de las especialidades
const nombresEspecialidades = {
    general: "Medicina general",
    pediatria: "Pediatría",
    cardiologia: "Cardiología"
};

// Guardar citas
function guardarCitas() {
    localStorage.setItem("citasMedicas", JSON.stringify(citas));
}

// Registrar una cita
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const paciente = document.getElementById("paciente").value.trim();
    const medico = document.getElementById("medico").value;
    const especialidad = document.getElementById("especialidad").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;

    if (!paciente || !medico || !especialidad || !fecha || !hora) {
        alert("Complete todos los campos.");
        return;
    }

    // Validar fecha
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const fechaSeleccionada = new Date(fecha + "T00:00:00");

    if (fechaSeleccionada < hoy) {
        alert("No puede registrar citas en fechas pasadas.");
        return;
    }

    // Seleccionar estrategia
    const estrategia = estrategias[especialidad];

    // Crear la cita con sus campos correspondientes
    const nuevaCita = {
        id: Date.now(),
        paciente: paciente,
        medico: medico,
        especialidad: especialidad,
        fecha: fecha,
        hora: hora,
        duracion: estrategia.duracion,
        estado: "Pendiente"
    };

    // Comprobar conflictos de horario
    if (estrategia.hayConflicto(nuevaCita, citas)) {
        alert("El médico ya tiene una cita en ese horario.");
        return;
    }

    citas.push(nuevaCita);

    guardarCitas();
    mostrarCitas();

    formulario.reset();

    alert("Cita registrada correctamente.");
});

// Crear celdas de la tabla
function crearCelda(fila, contenido) {
    const celda = document.createElement("td");
    celda.textContent = contenido;
    fila.appendChild(celda);
}

// Mostrar citas
function mostrarCitas() {
    listaCitas.innerHTML = "";

    citas.forEach(function(cita) {

        const fila = document.createElement("tr");

        crearCelda(fila, cita.paciente);
        crearCelda(fila, cita.medico);

        crearCelda(
            fila,
            nombresEspecialidades[cita.especialidad] || "No especificada"
        );

        crearCelda(fila, cita.fecha);
        crearCelda(fila, cita.hora);
        crearCelda(fila, cita.estado);

        // Botones de acciones
        const acciones = document.createElement("td");

        if (cita.estado === "Pendiente") {
            const completar = document.createElement("button");

            completar.textContent = "Completar";

            completar.onclick = function() {
                completarCita(cita.id);
            };

            acciones.appendChild(completar);
        }

        const eliminar = document.createElement("button");

        eliminar.textContent = "Eliminar";
        eliminar.style.marginLeft = "5px";

        eliminar.onclick = function() {
            eliminarCita(cita.id);
        };

        acciones.appendChild(eliminar);
        fila.appendChild(acciones);

        listaCitas.appendChild(fila);
    });

    actualizarEstadisticas();
}

// Completar una cita
function completarCita(id) {
    const cita = citas.find(c => c.id === id);

    if (cita) {
        cita.estado = "Completada";

        guardarCitas();
        mostrarCitas();
    }
}

// Eliminar una cita
function eliminarCita(id) {
    citas = citas.filter(c => c.id !== id);

    guardarCitas();
    mostrarCitas();
}

// Actualizar estadísticas
function actualizarEstadisticas() {
    document.getElementById("totalCitas").textContent = citas.length;

    document.getElementById("citasPendientes").textContent =
        citas.filter(c => c.estado === "Pendiente").length;

    document.getElementById("citasCompletadas").textContent =
        citas.filter(c => c.estado === "Completada").length;
}

// Cargar citas guardadas
mostrarCitas();
