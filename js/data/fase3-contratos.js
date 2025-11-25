// Fase 3: Módulo de Contratos
const FASE3_CONTRATOS = {
    id: 3,
    nombre: "Fase 3: Módulo de Contratos",
    color: "#fa709a",
    porcentaje: 36.1,
    horas: 44,
    descripcion: "Módulo completo para creación de contratos, gestión de clientes/pacientes, tarifarios, cuotas y documentos",
    rutaCritica: true,
    dependencias: ["FASE2_AUTENTICACION"],
    hitos: [
        {
            nombre: "Creación de clientes y pacientes operativa",
            fecha: "07/12/2025",
            critico: true
        },
        {
            nombre: "Sistema de contratos con tarifarios por sede",
            fecha: "09/12/2025",
            critico: true
        },
        {
            nombre: "Generación automática de cuotas con algoritmo PEAC",
            fecha: "10/12/2025",
            critico: true
        },
        {
            nombre: "Registro de pagos con evidencias fotográficas",
            fecha: "11/12/2025",
            critico: true
        },
        {
            nombre: "Carga de documentos del contrato",
            fecha: "12/12/2025",
            critico: true
        }
    ],
    riesgos: [
        {
            descripcion: "Complejidad del algoritmo PEAC (Principio de Equiparidad y Anexación de Cuotas)",
            impacto: "Alto",
            probabilidad: "Media"
        },
        {
            descripcion: "Gestión de tarifarios por sede con diferentes precios",
            impacto: "Medio",
            probabilidad: "Baja"
        },
        {
            descripcion: "Creación progresiva en backend con manejo de errores",
            impacto: "Alto",
            probabilidad: "Media"
        }
    ],
    tareas: [
        {
            id: "3.1",
            nombre: "Paso 1: Creación de clientes y pacientes (apoderado/paciente)",
            descripcion: "Crear formulario y lógica para registro de datos del apoderado y paciente con todos los campos requeridos",
            horas: 8,
            inicio: "07/12",
            fin: "07/12",
            esfuerzo: "Medio",
            prioridad: "Crítica",
            dependencias: ["2.3"],
            rutaCritica: true,
            entregables: [
                "Modelos de Cliente y Paciente",
                "API de creación de clientes/pacientes",
                "Formulario de registro",
                "Validaciones de datos",
                "Relación apoderado-paciente"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        },
        {
            id: "3.2",
            nombre: "Paso 2: Sistema de contratos con tarifarios por sede",
            descripcion: "Implementar creación de contratos asociados a sedes con sus respectivos tarifarios (precios al contado, cuotas, descuentos máximos)",
            horas: 12,
            inicio: "08/12",
            fin: "09/12",
            esfuerzo: "Alto",
            prioridad: "Crítica",
            dependencias: ["3.1"],
            rutaCritica: true,
            entregables: [
                "Modelo de Contrato",
                "Sistema de tarifarios por sede",
                "API de creación de contratos",
                "Validación de precios y descuentos",
                "Interfaz de creación de contratos"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        },
        {
            id: "3.3",
            nombre: "Paso 3: Generación automática de cuotas y algoritmo PEAC",
            descripcion: "Implementar generación automática de cuotas basada en fecha de inicio, con algoritmo PEAC para distribución equitativa y manejo de decimales",
            horas: 10,
            inicio: "10/12",
            fin: "10/12",
            esfuerzo: "Muy Alto",
            prioridad: "Crítica",
            dependencias: ["3.2"],
            rutaCritica: true,
            entregables: [
                "Algoritmo PEAC",
                "Generación automática de cuotas",
                "Cálculo de fechas de vencimiento",
                "Manejo de redondeo en última cuota",
                "API de gestión de cuotas"
            ],
            recursos: ["Desarrollador Backend", "Analista de negocio"]
        },
        {
            id: "3.4",
            nombre: "Paso 4: Registro de pagos/abonos con evidencias fotográficas",
            descripcion: "Sistema para registrar cancelaciones de cuotas o pago total, con asignación automática de importes y carga de evidencias fotográficas",
            horas: 8,
            inicio: "11/12",
            fin: "11/12",
            esfuerzo: "Alto",
            prioridad: "Crítica",
            dependencias: ["3.3"],
            rutaCritica: true,
            entregables: [
                "Modelo de Pago/Abono",
                "Sistema de asignación automática de pagos",
                "Carga de evidencias fotográficas",
                "API de registro de pagos",
                "Interfaz de registro de pagos"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        },
        {
            id: "3.5",
            nombre: "Paso 5: Carga de documentos (contrato, consentimiento, letras de cambio)",
            descripcion: "Implementar carga de documentos del contrato: contrato, consentimiento informado, declaraciones de conformidad y letras de cambio (una por cuota)",
            horas: 6,
            inicio: "12/12",
            fin: "12/12",
            esfuerzo: "Medio",
            prioridad: "Alta",
            dependencias: ["3.4"],
            rutaCritica: false,
            entregables: [
                "Sistema de carga de documentos",
                "Gestión de archivos",
                "Generación de letras de cambio",
                "API de documentos",
                "Interfaz de carga de documentos"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        }
    ]
};

