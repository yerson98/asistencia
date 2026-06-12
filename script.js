/* =====================================================
   VARIABLES GLOBALES
===================================================== */

let estudiantes = [];
let asistencias = [];

const STORAGE_ESTUDIANTES = "estudiantes";
const STORAGE_ASISTENCIAS = "asistencias";

/* =====================================================
   INICIO DEL SISTEMA
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    cargarDatos();

    inicializarMenu();

    listarEstudiantes();

    actualizarDashboard();

    eventosEstudiantes();

});

/* =====================================================
   LOCAL STORAGE
===================================================== */

function cargarDatos() {

    estudiantes = JSON.parse(
        localStorage.getItem(STORAGE_ESTUDIANTES)
    ) || [];

    asistencias = JSON.parse(
        localStorage.getItem(STORAGE_ASISTENCIAS)
    ) || [];

}

function guardarDatos() {

    localStorage.setItem(
        STORAGE_ESTUDIANTES,
        JSON.stringify(estudiantes)
    );

    localStorage.setItem(
        STORAGE_ASISTENCIAS,
        JSON.stringify(asistencias)
    );

}

/* =====================================================
   NAVEGACIÓN
===================================================== */

function inicializarMenu() {

    const items = document.querySelectorAll(".menu li");

    items.forEach(item => {

        item.addEventListener("click", () => {

            items.forEach(i =>
                i.classList.remove("active")
            );

            item.classList.add("active");

            const destino =
                item.dataset.section;

            document
                .querySelectorAll(".section")
                .forEach(sec =>
                    sec.classList.remove("active")
                );

            document
                .getElementById(destino)
                .classList.add("active");

            document
                .getElementById("tituloPagina")
                .textContent =
                item.textContent.trim();

        });

    });

}

/* =====================================================
   DASHBOARD
===================================================== */

function actualizarDashboard() {

    document.getElementById(
        "totalEstudiantes"
    ).textContent =
        estudiantes.length;

    const activos =
        estudiantes.filter(
            e => e.estado === "Activo"
        ).length;

    document.getElementById(
        "estudiantesActivos"
    ).textContent =
        activos;

    document.getElementById(
        "totalAsistencias"
    ).textContent =
        asistencias.length;

    const hoy =
        new Date().toLocaleDateString();

    const asistenciasHoy =
        asistencias.filter(
            a => a.fecha === hoy
        ).length;

    document.getElementById(
        "asistenciasHoy"
    ).textContent =
        asistenciasHoy;

    document.getElementById(
        "resumenEstudiantes"
    ).textContent =
        estudiantes.length;

    document.getElementById(
        "resumenAsistencias"
    ).textContent =
        asistencias.length;

    document.getElementById(
        "resumenActivos"
    ).textContent =
        activos;

    mostrarUltimaAsistencia();

}

function mostrarUltimaAsistencia() {

    const contenedor =
        document.getElementById(
            "ultimaAsistencia"
        );

    if (asistencias.length === 0) {

        contenedor.innerHTML =
            "No existen registros.";

        return;
    }

    const ultima =
        asistencias[
        asistencias.length - 1
        ];

    contenedor.innerHTML = `
        <strong>${ultima.nombre}</strong>
        <br>
        DNI: ${ultima.dni}
        <br>
        Fecha: ${ultima.fecha}
        <br>
        Hora: ${ultima.hora}
    `;

}

/* =====================================================
   EVENTOS ESTUDIANTES
===================================================== */

function eventosEstudiantes() {

    document
        .getElementById(
            "btnAgregarEstudiante"
        )
        ?.addEventListener(
            "click",
            nuevoEstudiante
        );

    document
        .getElementById(
            "btnNuevoEstudiante"
        )
        ?.addEventListener(
            "click",
            nuevoEstudiante
        );

    document
        .getElementById(
            "buscarEstudiante"
        )
        ?.addEventListener(
            "keyup",
            buscarEstudiante
        );

}

/* =====================================================
   NUEVO ESTUDIANTE
===================================================== */

function nuevoEstudiante() {

    Swal.fire({

        title: "Registrar Estudiante",

        width: 800,

        html: `

        <input
        id="dni"
        class="swal2-input"
        placeholder="DNI">

        <input
        id="nombres"
        class="swal2-input"
        placeholder="Nombres">

        <input
        id="apellidos"
        class="swal2-input"
        placeholder="Apellidos">

        <input
        id="sexo"
        class="swal2-input"
        placeholder="Sexo">

        <input
        id="fechaNacimiento"
        type="date"
        class="swal2-input">

        <input
        id="correo"
        class="swal2-input"
        placeholder="Correo">

        <input
        id="telefono"
        class="swal2-input"
        placeholder="Teléfono">

        <input
        id="direccion"
        class="swal2-input"
        placeholder="Dirección">

        <input
        id="carrera"
        class="swal2-input"
        placeholder="Carrera">

        <select
        id="estado"
        class="swal2-input">

            <option>
                Activo
            </option>

            <option>
                Inactivo
            </option>

        </select>
        `,

        focusConfirm: false,

        preConfirm: () => {

            const dni =
                document
                .getElementById("dni")
                .value
                .trim();

            if (!dni) {

                Swal.showValidationMessage(
                    "Ingrese DNI"
                );

                return false;
            }

            const existe =
                estudiantes.some(
                    e => e.dni === dni
                );

            if (existe) {

                Swal.showValidationMessage(
                    "DNI ya registrado"
                );

                return false;
            }

            return {

                dni,

                nombres:
                document
                .getElementById(
                    "nombres"
                ).value,

                apellidos:
                document
                .getElementById(
                    "apellidos"
                ).value,

                sexo:
                document
                .getElementById(
                    "sexo"
                ).value,

                fechaNacimiento:
                document
                .getElementById(
                    "fechaNacimiento"
                ).value,

                correo:
                document
                .getElementById(
                    "correo"
                ).value,

                telefono:
                document
                .getElementById(
                    "telefono"
                ).value,

                direccion:
                document
                .getElementById(
                    "direccion"
                ).value,

                carrera:
                document
                .getElementById(
                    "carrera"
                ).value,

                estado:
                document
                .getElementById(
                    "estado"
                ).value

            };

        }

    }).then(resultado => {

        if (!resultado.isConfirmed)
            return;

        estudiantes.push(
            resultado.value
        );

        guardarDatos();

        listarEstudiantes();

        actualizarDashboard();

        Swal.fire(
            "Éxito",
            "Estudiante registrado",
            "success"
        );

    });

}

/* =====================================================
   LISTAR ESTUDIANTES
===================================================== */

function listarEstudiantes() {

    const tbody =
        document.getElementById(
            "tbodyEstudiantes"
        );

    if (!tbody) return;

    tbody.innerHTML = "";

    estudiantes.forEach(
        (estudiante, index) => {

            tbody.innerHTML += `

            <tr>

                <td>
                    ${estudiante.dni}
                </td>

                <td>
                    ${estudiante.nombres}
                </td>

                <td>
                    ${estudiante.apellidos}
                </td>

                <td>
                    ${estudiante.sexo}
                </td>

                <td>
                    ${estudiante.carrera}
                </td>

                <td>

                <span class="${
                    estudiante.estado === "Activo"
                    ? "estado-activo"
                    : "estado-inactivo"
                }">

                    ${estudiante.estado}

                </span>

                </td>

                <td>

                    <button
                    class="action-btn edit-btn"
                    onclick="editarEstudiante(${index})">

                    Editar

                    </button>

                    <button
                    class="action-btn delete-btn"
                    onclick="eliminarEstudiante(${index})">

                    Eliminar

                    </button>

                </td>

            </tr>

            `;

        }
    );

}

/* =====================================================
   BUSCAR ESTUDIANTE
===================================================== */

function buscarEstudiante() {

    const texto =
        document
        .getElementById(
            "buscarEstudiante"
        )
        .value
        .toLowerCase();

    const filas =
        document.querySelectorAll(
            "#tbodyEstudiantes tr"
        );

    filas.forEach(fila => {

        fila.style.display =
            fila.textContent
            .toLowerCase()
            .includes(texto)
                ? ""
                : "none";

    });

}



/* =====================================================
   EDITAR ESTUDIANTE
===================================================== */

function editarEstudiante(index) {

    const estudiante = estudiantes[index];

    Swal.fire({

        title: "Editar Estudiante",

        width: 800,

        html: `

        <input
        id="editDni"
        class="swal2-input"
        value="${estudiante.dni}"
        readonly>

        <input
        id="editNombres"
        class="swal2-input"
        value="${estudiante.nombres}">

        <input
        id="editApellidos"
        class="swal2-input"
        value="${estudiante.apellidos}">

        <input
        id="editSexo"
        class="swal2-input"
        value="${estudiante.sexo}">

        <input
        id="editCorreo"
        class="swal2-input"
        value="${estudiante.correo || ''}">

        <input
        id="editTelefono"
        class="swal2-input"
        value="${estudiante.telefono || ''}">

        <input
        id="editDireccion"
        class="swal2-input"
        value="${estudiante.direccion || ''}">

        <input
        id="editCarrera"
        class="swal2-input"
        value="${estudiante.carrera || ''}">

        <select
        id="editEstado"
        class="swal2-input">

            <option value="Activo"
            ${estudiante.estado === "Activo" ? "selected" : ""}>
            Activo
            </option>

            <option value="Inactivo"
            ${estudiante.estado === "Inactivo" ? "selected" : ""}>
            Inactivo
            </option>

        </select>

        `,

        preConfirm: () => {

            return {

                ...estudiante,

                nombres:
                document.getElementById(
                    "editNombres"
                ).value,

                apellidos:
                document.getElementById(
                    "editApellidos"
                ).value,

                sexo:
                document.getElementById(
                    "editSexo"
                ).value,

                correo:
                document.getElementById(
                    "editCorreo"
                ).value,

                telefono:
                document.getElementById(
                    "editTelefono"
                ).value,

                direccion:
                document.getElementById(
                    "editDireccion"
                ).value,

                carrera:
                document.getElementById(
                    "editCarrera"
                ).value,

                estado:
                document.getElementById(
                    "editEstado"
                ).value

            };

        }

    }).then(result => {

        if (!result.isConfirmed)
            return;

        estudiantes[index] =
            result.value;

        guardarDatos();

        listarEstudiantes();

        actualizarDashboard();

        Swal.fire(
            "Actualizado",
            "Registro actualizado correctamente",
            "success"
        );

    });

}

/* =====================================================
   ELIMINAR ESTUDIANTE
===================================================== */

function eliminarEstudiante(index) {

    Swal.fire({

        title: "¿Eliminar estudiante?",

        text: "Esta acción no se puede deshacer.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Eliminar",

        cancelButtonText: "Cancelar"

    }).then(result => {

        if (!result.isConfirmed)
            return;

        estudiantes.splice(index, 1);

        guardarDatos();

        listarEstudiantes();

        actualizarDashboard();

        Swal.fire(
            "Eliminado",
            "Estudiante eliminado correctamente",
            "success"
        );

    });

}

/* =====================================================
   EVENTOS ASISTENCIA
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById(
            "btnRegistrarAsistencia"
        )
        ?.addEventListener(
            "click",
            registrarAsistenciaManual
        );

});

/* =====================================================
   REGISTRAR ASISTENCIA MANUAL
===================================================== */

function registrarAsistenciaManual() {

    if (estudiantes.length === 0) {

        Swal.fire(
            "Sin estudiantes",
            "Debe registrar estudiantes primero",
            "warning"
        );

        return;
    }

    let opciones = "";

    estudiantes.forEach(est => {

        opciones += `
        <option value="${est.dni}">
            ${est.dni} - ${est.nombres} ${est.apellidos}
        </option>
        `;

    });

    Swal.fire({

        title: "Registrar Asistencia",

        html: `

        <select
        id="dniAsistencia"
        class="swal2-input">

        ${opciones}

        </select>

        <select
        id="estadoAsistencia"
        class="swal2-input">

            <option value="Presente">
                Presente
            </option>

            <option value="Tardanza">
                Tardanza
            </option>

            <option value="Falta">
                Falta
            </option>

        </select>

        <input
        id="observacion"
        class="swal2-input"
        placeholder="Observación">

        `,

        preConfirm: () => {

            return {

                dni:
                document.getElementById(
                    "dniAsistencia"
                ).value,

                estado:
                document.getElementById(
                    "estadoAsistencia"
                ).value,

                observacion:
                document.getElementById(
                    "observacion"
                ).value

            };

        }

    }).then(result => {

        if (!result.isConfirmed)
            return;

        registrarAsistencia(
            result.value.dni,
            result.value.estado,
            result.value.observacion
        );

    });

}

/* =====================================================
   REGISTRAR ASISTENCIA
===================================================== */

function registrarAsistencia(
    dni,
    estado = "Presente",
    observacion = ""
) {

    const estudiante =
        estudiantes.find(
            e => e.dni === dni
        );

    if (!estudiante)
        return;

    const fecha =
        new Date()
        .toLocaleDateString();

    const existe =
        asistencias.find(a =>
            a.dni === dni &&
            a.fecha === fecha
        );

    if (existe) {

        Swal.fire(
            "Duplicado",
            "La asistencia ya fue registrada hoy.",
            "warning"
        );

        return;
    }

    const hora =
        new Date()
        .toLocaleTimeString();

    asistencias.push({

        dni: estudiante.dni,

        nombre:
        estudiante.nombres +
        " " +
        estudiante.apellidos,

        fecha,

        hora,

        estado,

        observacion

    });

    guardarDatos();

    listarAsistencias();

    actualizarDashboard();

    Swal.fire(
        "Correcto",
        "Asistencia registrada",
        "success"
    );

}

/* =====================================================
   LISTAR ASISTENCIAS
===================================================== */

function listarAsistencias() {

    const tbody =
        document.getElementById(
            "tbodyAsistencias"
        );

    if (!tbody)
        return;

    tbody.innerHTML = "";

    asistencias.forEach(
        (asistencia, index) => {

            tbody.innerHTML += `

            <tr>

                <td>${asistencia.dni}</td>

                <td>${asistencia.nombre}</td>

                <td>${asistencia.fecha}</td>

                <td>${asistencia.hora}</td>

                <td>${asistencia.estado}</td>

                <td>${asistencia.observacion}</td>

                <td>

                    <button
                    class="action-btn edit-btn"
                    onclick="editarAsistencia(${index})">

                    Editar

                    </button>

                    <button
                    class="action-btn delete-btn"
                    onclick="eliminarAsistencia(${index})">

                    Eliminar

                    </button>

                </td>

            </tr>

            `;

        }
    );

}

/* =====================================================
   EDITAR ASISTENCIA
===================================================== */

function editarAsistencia(index) {

    const asistencia =
        asistencias[index];

    Swal.fire({

        title: "Editar Asistencia",

        html: `

        <select
        id="nuevoEstado"
        class="swal2-input">

            <option
            ${asistencia.estado === "Presente" ? "selected" : ""}>
            Presente
            </option>

            <option
            ${asistencia.estado === "Tardanza" ? "selected" : ""}>
            Tardanza
            </option>

            <option
            ${asistencia.estado === "Falta" ? "selected" : ""}>
            Falta
            </option>

        </select>

        <input
        id="nuevaObs"
        class="swal2-input"
        value="${asistencia.observacion || ''}">

        `

    }).then(result => {

        if (!result.isConfirmed)
            return;

        asistencia.estado =
            document.getElementById(
                "nuevoEstado"
            ).value;

        asistencia.observacion =
            document.getElementById(
                "nuevaObs"
            ).value;

        guardarDatos();

        listarAsistencias();

    });

}

/* =====================================================
   ELIMINAR ASISTENCIA
===================================================== */

function eliminarAsistencia(index) {

    Swal.fire({

        title: "¿Eliminar asistencia?",

        icon: "warning",

        showCancelButton: true

    }).then(result => {

        if (!result.isConfirmed)
            return;

        asistencias.splice(index, 1);

        guardarDatos();

        listarAsistencias();

        actualizarDashboard();

        Swal.fire(
            "Eliminado",
            "Registro eliminado",
            "success"
        );

    });

}


/* =====================================================
   VARIABLES QR
===================================================== */

let html5QrCode = null;
let qrActivo = false;

/* =====================================================
   EVENTO BOTÓN QR
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("btnEscanearQR")
        ?.addEventListener(
            "click",
            iniciarEscanerQR
        );

});

/* =====================================================
   INICIAR ESCÁNER QR
===================================================== */

async function iniciarEscanerQR() {

    if (estudiantes.length === 0) {

        Swal.fire(
            "Sin estudiantes",
            "Debe registrar estudiantes primero",
            "warning"
        );

        return;
    }

    const reader =
        document.getElementById("reader");

    reader.style.display = "block";

    if (qrActivo) {

        detenerEscanerQR();

        return;
    }

    try {

        html5QrCode =
            new Html5Qrcode("reader");

        qrActivo = true;

        await html5QrCode.start(

            {
                facingMode: "environment"
            },

            {
                fps: 10,
                qrbox: {
                    width: 250,
                    height: 250
                }
            },

            onScanSuccess,
            onScanError

        );

        Swal.fire({

            icon: "info",

            title: "Escáner Activado",

            text: "Apunte la cámara hacia el código QR.",

            timer: 2000,

            showConfirmButton: false

        });

    } catch (error) {

        console.error(error);

        qrActivo = false;

        Swal.fire(
            "Error",
            "No se pudo acceder a la cámara.",
            "error"
        );

    }

}

/* =====================================================
   DETENER ESCÁNER
===================================================== */

async function detenerEscanerQR() {

    try {

        if (
            html5QrCode &&
            qrActivo
        ) {

            await html5QrCode.stop();

            await html5QrCode.clear();

            qrActivo = false;

            document
                .getElementById("reader")
                .style.display = "none";

        }

    } catch (error) {

        console.error(error);

    }

}

/* =====================================================
   QR DETECTADO
===================================================== */

function onScanSuccess(decodedText) {

    registrarAsistenciaQR(
        decodedText.trim()
    );

}

/* =====================================================
   ERROR QR
===================================================== */

function onScanError(error) {

    // silencioso

}

/* =====================================================
   REGISTRAR DESDE QR
===================================================== */

function registrarAsistenciaQR(dniLeido) {

    const estudiante =
        estudiantes.find(
            e =>
            e.dni.trim() ===
            dniLeido.trim()
        );

    if (!estudiante) {

        Swal.fire({

            icon: "error",

            title: "DNI no encontrado",

            text:
            "El DNI leído no pertenece a ningún estudiante registrado."

        });

        return;
    }

    const fecha =
        new Date()
        .toLocaleDateString();

    const existe =
        asistencias.find(
            a =>
            a.dni === estudiante.dni &&
            a.fecha === fecha
        );

    if (existe) {

        Swal.fire({

            icon: "warning",

            title: "Asistencia duplicada",

            text:
            "El estudiante ya registró asistencia hoy."

        });

        return;
    }

    registrarAsistencia(

        estudiante.dni,

        "Presente",

        "Registro mediante QR"

    );

    Swal.fire({

        icon: "success",

        title: "Asistencia registrada",

        html: `

        <strong>
        ${estudiante.nombres}
        ${estudiante.apellidos}
        </strong>

        <br><br>

        DNI:
        ${estudiante.dni}

        `,

        timer: 2500,

        showConfirmButton: false

    });

}

/* =====================================================
   VALIDAR FORMATO DNI
===================================================== */

function validarDNI(dni) {

    return /^[0-9]{8}$/.test(dni);

}

/* =====================================================
   PROCESAR TEXTO QR
===================================================== */

function procesarContenidoQR(textoQR) {

    const contenido =
        textoQR.trim();

    if (!validarDNI(contenido)) {

        Swal.fire({

            icon: "error",

            title: "QR inválido",

            text:
            "El código QR debe contener un DNI válido de 8 dígitos."

        });

        return;
    }

    registrarAsistenciaQR(
        contenido
    );

}

/* =====================================================
   CERRAR ESCÁNER AL SALIR
===================================================== */

window.addEventListener(

    "beforeunload",

    async () => {

        if (qrActivo) {

            try {

                await detenerEscanerQR();

            } catch (e) {

                console.error(e);

            }

        }

    }

);

/* =====================================================
   MOSTRAR U OCULTAR QR
===================================================== */

function toggleQR() {

    if (qrActivo) {

        detenerEscanerQR();

    } else {

        iniciarEscanerQR();

    }

}

/* =====================================================
   BACKUP - EXPORTAR
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById("btnExportar")
        ?.addEventListener(
            "click",
            exportarBackup
        );

    document
        .getElementById("btnImportar")
        ?.addEventListener(
            "click",
            () => {

                document
                    .getElementById(
                        "archivoBackup"
                    )
                    .click();

            }
        );

    document
        .getElementById(
            "archivoBackup"
        )
        ?.addEventListener(
            "change",
            importarBackup
        );

});

/* =====================================================
   EXPORTAR JSON
===================================================== */

function exportarBackup() {

    try {

        const datos = {

            version: "1.0",

            fechaExportacion:
                new Date()
                .toISOString(),

            estudiantes,

            asistencias

        };

        const contenido =
            JSON.stringify(
                datos,
                null,
                4
            );

        const blob =
            new Blob(
                [contenido],
                {
                    type:
                    "application/json"
                }
            );

        const enlace =
            document.createElement("a");

        enlace.href =
            URL.createObjectURL(blob);

        const fecha =
            new Date()
            .toISOString()
            .split("T")[0];

        enlace.download =
            `backup_${fecha}.json`;

        document.body
            .appendChild(enlace);

        enlace.click();

        document.body
            .removeChild(enlace);

        Swal.fire({

            icon: "success",

            title:
            "Backup generado",

            text:
            "La exportación se realizó correctamente."

        });

    } catch (error) {

        console.error(error);

        Swal.fire({

            icon: "error",

            title:
            "Error",

            text:
            "No se pudo exportar la información."

        });

    }

}

/* =====================================================
   IMPORTAR BACKUP
===================================================== */

function importarBackup(event) {

    const archivo =
        event.target.files[0];

    if (!archivo)
        return;

    const lector =
        new FileReader();

    lector.onload =
        function (e) {

            try {

                const datos =
                    JSON.parse(
                        e.target.result
                    );

                if (
                    !datos.estudiantes ||
                    !datos.asistencias
                ) {

                    Swal.fire({

                        icon: "error",

                        title:
                        "Archivo inválido",

                        text:
                        "La estructura del backup no es válida."

                    });

                    return;
                }

                Swal.fire({

                    title:
                    "¿Importar backup?",

                    text:
                    "Los datos actuales serán reemplazados.",

                    icon:
                    "warning",

                    showCancelButton:
                    true,

                    confirmButtonText:
                    "Importar",

                    cancelButtonText:
                    "Cancelar"

                }).then(result => {

                    if (
                        !result.isConfirmed
                    )
                        return;

                    estudiantes =
                        datos.estudiantes;

                    asistencias =
                        datos.asistencias;

                    guardarDatos();

                    refrescarSistema();

                    Swal.fire({

                        icon:
                        "success",

                        title:
                        "Importación completada",

                        text:
                        "Los datos fueron restaurados correctamente."

                    });

                });

            } catch (error) {

                console.error(error);

                Swal.fire({

                    icon:
                    "error",

                    title:
                    "Error",

                    text:
                    "No se pudo leer el archivo."

                });

            }

        };

    lector.readAsText(
        archivo
    );

}

/* =====================================================
   REFRESCAR SISTEMA
===================================================== */

function refrescarSistema() {

    listarEstudiantes();

    listarAsistencias();

    actualizarDashboard();

}

/* =====================================================
   LIMPIAR SISTEMA
===================================================== */

function limpiarSistema() {

    Swal.fire({

        title:
        "¿Eliminar todos los datos?",

        text:
        "Se borrarán estudiantes y asistencias.",

        icon:
        "warning",

        showCancelButton:
        true,

        confirmButtonText:
        "Eliminar todo",

        cancelButtonText:
        "Cancelar"

    }).then(result => {

        if (!result.isConfirmed)
            return;

        estudiantes = [];

        asistencias = [];

        guardarDatos();

        refrescarSistema();

        Swal.fire({

            icon:
            "success",

            title:
            "Sistema limpio",

            text:
            "Todos los registros fueron eliminados."

        });

    });

}

/* =====================================================
   ESTADÍSTICAS
===================================================== */

function obtenerEstudiantesActivos() {

    return estudiantes.filter(
        e =>
        e.estado === "Activo"
    ).length;

}

function obtenerEstudiantesInactivos() {

    return estudiantes.filter(
        e =>
        e.estado === "Inactivo"
    ).length;

}

function obtenerAsistenciasHoy() {

    const hoy =
        new Date()
        .toLocaleDateString();

    return asistencias.filter(
        a =>
        a.fecha === hoy
    ).length;

}

/* =====================================================
   UTILIDADES
===================================================== */

function formatearFecha(fecha) {

    return new Date(fecha)
        .toLocaleDateString(
            "es-PE"
        );

}

function generarID() {

    return Date.now()
        .toString();

}

function mostrarLoader() {

    document
        .getElementById("loader")
        ?.classList.remove(
            "hidden"
        );

}

function ocultarLoader() {

    document
        .getElementById("loader")
        ?.classList.add(
            "hidden"
        );

}

/* =====================================================
   INICIALIZACIÓN FINAL
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        cargarDatos();

        listarEstudiantes();

        listarAsistencias();

        actualizarDashboard();

        console.log(
            "Sistema iniciado correctamente."
        );

    }
);

/* =====================================================
   FIN DEL SISTEMA
===================================================== */