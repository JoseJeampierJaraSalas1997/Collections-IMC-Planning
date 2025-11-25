// Fase 2: Autenticación y Usuarios
const FASE2_AUTENTICACION = {
    id: 2,
    nombre: "Fase 2: Autenticación y Usuarios",
    color: "#43e97b",
    porcentaje: 19.7,
    horas: 24,
    descripcion: "Sistema de autenticación con tokens, roles configurables y permisos por módulo",
    rutaCritica: true,
    dependencias: ["FASE1_ARQUITECTURA"],
    hitos: [
        {
            nombre: "Sistema de login con tokens operativo",
            fecha: "04/12/2025",
            critico: true
        },
        {
            nombre: "Sistema de roles y permisos implementado",
            fecha: "05/12/2025",
            critico: true
        },
        {
            nombre: "Configuración multi-empresa/marca/sede por usuario",
            fecha: "06/12/2025",
            critico: true
        }
    ],
    riesgos: [
        {
            descripcion: "Integración con WSK (WebSocket) para estado de conexión",
            impacto: "Medio",
            probabilidad: "Media"
        },
        {
            descripcion: "Complejidad de permisos configurables por módulo",
            impacto: "Alto",
            probabilidad: "Baja"
        }
    ],
    tareas: [
        {
            id: "2.1",
            nombre: "Sistema de login con tokens refresh y WSK",
            descripcion: "Implementar sistema de autenticación con tokens de acceso, refresh tokens y WebSocket para estado de conexión",
            horas: 10,
            inicio: "03/12",
            fin: "04/12",
            esfuerzo: "Alto",
            prioridad: "Crítica",
            dependencias: ["1.3"],
            rutaCritica: true,
            entregables: [
                "API de autenticación",
                "Sistema de tokens JWT",
                "Refresh token mechanism",
                "WebSocket para estado de conexión",
                "Middleware de autenticación"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        },
        {
            id: "2.2",
            nombre: "Roles y permisos configurables por módulo",
            descripcion: "Crear sistema de roles y permisos configurables que permita controlar acceso a módulos específicos",
            horas: 8,
            inicio: "05/12",
            fin: "05/12",
            esfuerzo: "Alto",
            prioridad: "Crítica",
            dependencias: ["2.1"],
            rutaCritica: true,
            entregables: [
                "Sistema de roles",
                "Sistema de permisos por módulo",
                "Middleware de autorización",
                "API de gestión de roles",
                "Interfaz de asignación de permisos"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        },
        {
            id: "2.3",
            nombre: "Configuración multi-empresa/marca/sede por usuario",
            descripcion: "Permitir que cada usuario pueda configurarse para acceder a múltiples empresas, marcas o sedes con permisos específicos",
            horas: 6,
            inicio: "06/12",
            fin: "06/12",
            esfuerzo: "Medio",
            prioridad: "Alta",
            dependencias: ["2.2"],
            rutaCritica: false,
            entregables: [
                "Modelo de usuario-empresa-marca-sede",
                "API de configuración de acceso",
                "Interfaz de asignación de acceso",
                "Validaciones de acceso"
            ],
            recursos: ["Desarrollador Backend", "Desarrollador Frontend"]
        }
    ]
};

