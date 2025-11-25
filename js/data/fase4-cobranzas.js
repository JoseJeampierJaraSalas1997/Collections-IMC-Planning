// Fase 4: Módulo de Cobranzas y Abandonos
const FASE4_COBRANZAS = {
    id: 4,
    nombre: "Fase 4: Módulo de Cobranzas y Abandonos",
    color: "#30cfd0",
    porcentaje: 18.9,
    horas: 23,
    descripcion: "Dashboard de cobranzas con gestión de vencimientos, morosos, abandonos y riesgo de no pago",
    rutaCritica: true,
    dependencias: ["FASE3_CONTRATOS"],
    hitos: [
        {
            nombre: "Dashboard principal de cobranzas operativo",
            fecha: "13/12/2025",
            critico: true
        },
        {
            nombre: "Modal de detalles con submenú completo",
            fecha: "14/12/2025",
            critico: true
        },
        {
            nombre: "Gestión de riesgo de no pago implementada",
            fecha: "14/12/2025",
            critico: true
        }
    ],
    riesgos: [
        {
            descripcion: "Complejidad del modal con múltiples submenús y funcionalidades",
            impacto: "Medio",
            probabilidad: "Media"
        },
        {
            descripcion: "Integración de gráficos y visualización de datos",
            impacto: "Bajo",
            probabilidad: "Baja"
        }
    ],
    tareas: [
        {
            id: "4.1",
            nombre: "Dashboard principal (vencimientos, próximos, morosos)",
            descripcion: "Crear dashboard que muestre contratos con cuotas que vencen hoy, próximos vencimientos y morosos en una tabla con filtros",
            horas: 10,
            inicio: "13/12",
            fin: "13/12",
            esfuerzo: "Alto",
            prioridad: "Crítica",
            dependencias: ["3.5"],
            rutaCritica: true,
            entregables: [
                "Dashboard de cobranzas",
                "Tabla de vencimientos",
                "Filtros y búsqueda",
                "API de consulta de cobranzas",
                "Cálculo de días de mora"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        },
        {
            id: "4.2",
            nombre: "Modal de detalles: datos del paciente, gráficos, documentos",
            descripcion: "Implementar modal con submenú que incluya: datos generales del paciente con gráficos, riesgo de no pago, documentos del paciente y detalles del contrato",
            horas: 8,
            inicio: "14/12",
            fin: "14/12",
            esfuerzo: "Muy Alto",
            prioridad: "Crítica",
            dependencias: ["4.1"],
            rutaCritica: true,
            entregables: [
                "Modal de detalles",
                "Submenú de navegación",
                "Gráficos de monto cobrado, cuotas por vencer, vencidas",
                "Visualización de documentos",
                "Estado de cuenta descargable",
                "Gestión de solicitudes de cambio"
            ],
            recursos: ["Desarrollador Frontend", "Diseñador UI/UX"]
        },
        {
            id: "4.3",
            nombre: "Gestión de riesgo de no pago y áreas afectadas",
            descripcion: "Implementar sistema de registro de riesgo de no pago con grado de afectación, áreas afectadas (selector múltiple), descripción, evidencias y grado de afectación a la empresa",
            horas: 5,
            inicio: "14/12",
            fin: "14/12",
            esfuerzo: "Medio",
            prioridad: "Alta",
            dependencias: ["4.2"],
            rutaCritica: false,
            entregables: [
                "Modelo de Riesgo de No Pago",
                "Formulario de registro de riesgo",
                "Selector múltiple de áreas afectadas",
                "Carga de evidencias",
                "API de gestión de riesgos"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        }
    ]
};

