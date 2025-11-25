// Fase 1: Arquitectura Base
const FASE1_ARQUITECTURA = {
    id: 1,
    nombre: "Fase 1: Arquitectura Base",
    color: "#667eea",
    porcentaje: 28.7,
    horas: 35,
    descripcion: "Creación de la arquitectura multicapa y configuración de la estructura base del sistema",
    rutaCritica: true,
    dependencias: [],
    hitos: [
        {
            nombre: "Arquitectura multicapa definida",
            fecha: "26/11/2025",
            critico: true
        },
        {
            nombre: "Base de datos y modelos base configurados",
            fecha: "29/11/2025",
            critico: true
        },
        {
            nombre: "Sistema jerárquico de configuración operativo",
            fecha: "02/12/2025",
            critico: true
        }
    ],
    riesgos: [
        {
            descripcion: "Complejidad de la estructura jerárquica (empresas > marcas > países > provincias > sedes)",
            impacto: "Alto",
            probabilidad: "Media"
        },
        {
            descripcion: "Definición de configuraciones por nivel (monedas, zonas horarias)",
            impacto: "Medio",
            probabilidad: "Baja"
        }
    ],
    tareas: [
        {
            id: "1.1",
            nombre: "Diseño de arquitectura multicapa",
            descripcion: "Diseñar la arquitectura por capas que soporte múltiples empresas, marcas, países, provincias y sedes",
            horas: 8,
            inicio: "25/11",
            fin: "26/11",
            esfuerzo: "Alto",
            prioridad: "Crítica",
            dependencias: [],
            rutaCritica: true,
            entregables: [
                "Documento de arquitectura",
                "Diagrama de capas",
                "Especificación de relaciones jerárquicas"
            ],
            recursos: ["Arquitecto de software", "Analista de sistemas"]
        },
        {
            id: "1.2",
            nombre: "Configuración BD y modelos base (empresas, marcas, países, provincias, sedes)",
            descripcion: "Crear la estructura de base de datos y modelos para empresas, marcas, países, provincias y sedes con todas sus configuraciones",
            horas: 12,
            inicio: "27/11",
            fin: "29/11",
            esfuerzo: "Alto",
            prioridad: "Crítica",
            dependencias: ["1.1"],
            rutaCritica: true,
            entregables: [
                "Esquema de base de datos",
                "Modelos de datos",
                "Migraciones de BD",
                "Seeders con datos de prueba"
            ],
            recursos: ["Desarrollador Backend", "DBA"]
        },
        {
            id: "1.3",
            nombre: "Sistema jerárquico de configuración (monedas, zonas horarias)",
            descripcion: "Implementar el sistema de configuración jerárquico que permita definir monedas permitidas, moneda predeterminada y zona horaria por cada nivel",
            horas: 15,
            inicio: "30/11",
            fin: "02/12",
            esfuerzo: "Muy Alto",
            prioridad: "Crítica",
            dependencias: ["1.2"],
            rutaCritica: true,
            entregables: [
                "Sistema de configuración jerárquico",
                "API de configuración",
                "Validaciones de monedas y zonas horarias",
                "Documentación técnica"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        }
    ]
};

