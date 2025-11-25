// Fase 5: Módulos Finales y Configuración
const FASE5_FINALES = {
    id: 5,
    nombre: "Fase 5: Módulos Finales y Configuración",
    color: "#ff6a00",
    porcentaje: 18.0,
    horas: 22,
    descripcion: "Módulos de cancelaciones, reportes y configuración completa del sistema",
    rutaCritica: true,
    dependencias: ["FASE4_COBRANZAS"],
    hitos: [
        {
            nombre: "Módulo de cancelaciones con validación de Tesorería",
            fecha: "15/12/2025",
            critico: true
        },
        {
            nombre: "Módulo de reportes completo",
            fecha: "15/12/2025",
            critico: true
        },
        {
            nombre: "Módulo de configuraciones operativo",
            fecha: "15/12/2025",
            critico: true
        }
    ],
    riesgos: [
        {
            descripcion: "Complejidad del módulo de configuraciones (gestión completa del sistema)",
            impacto: "Alto",
            probabilidad: "Media"
        },
        {
            descripcion: "Lógica de rechazo de pagos y reactivación de cuotas",
            impacto: "Medio",
            probabilidad: "Baja"
        }
    ],
    tareas: [
        {
            id: "5.1",
            nombre: "Módulo de Cancelaciones con validación de Tesorería",
            descripcion: "Crear módulo que muestre informe unificado de pagos registrados con opción de rechazo por Tesorería, reactivando cuotas y saldos",
            horas: 8,
            inicio: "15/12",
            fin: "15/12",
            esfuerzo: "Alto",
            prioridad: "Crítica",
            dependencias: ["4.3"],
            rutaCritica: true,
            entregables: [
                "Módulo de cancelaciones",
                "Informe unificado de pagos",
                "Sistema de rechazo de pagos",
                "Reactivación automática de cuotas",
                "Notificaciones de rechazo",
                "API de gestión de cancelaciones"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        },
        {
            id: "5.2",
            nombre: "Módulo de Reportes (CXC, contratos activos/cancelados, gráficas)",
            descripcion: "Implementar módulo de reportes con cuentas por cobrar, contratos activos/cancelados y gráficas diversas",
            horas: 6,
            inicio: "15/12",
            fin: "15/12",
            esfuerzo: "Medio",
            prioridad: "Alta",
            dependencias: ["5.1"],
            rutaCritica: false,
            entregables: [
                "Reporte de Cuentas por Cobrar (CXC)",
                "Reporte de contratos activos",
                "Reporte de contratos cancelados",
                "Gráficas y visualizaciones",
                "Exportación de reportes",
                "API de reportes"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        },
        {
            id: "5.3",
            nombre: "Módulo de Configuraciones (gestión completa del sistema)",
            descripcion: "Crear módulo completo de configuraciones para gestionar empresas, marcas, países, provincias, sedes, usuarios, roles, permisos y tarifarios",
            horas: 8,
            inicio: "15/12",
            fin: "15/12",
            esfuerzo: "Muy Alto",
            prioridad: "Crítica",
            dependencias: ["5.2"],
            rutaCritica: true,
            entregables: [
                "Gestión de empresas",
                "Gestión de marcas",
                "Gestión de países, provincias y sedes",
                "Gestión de tarifarios por sede",
                "Gestión de usuarios",
                "Gestión de roles y permisos",
                "Interfaz completa de administración",
                "APIs de configuración"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend", "Analista de sistemas"]
        }
    ]
};

