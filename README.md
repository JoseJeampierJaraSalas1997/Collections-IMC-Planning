# Sistema de Cobranzas - Planificación del Proyecto

## 📋 Descripción

Aplicación web para visualizar la planificación del proyecto del **Sistema de Cobranzas para las marcas Miller, Nielsen y Maxwell**. Incluye diagrama de Gantt, línea de tiempo, detalles por fase, hitos, ruta crítica y análisis de riesgos.

## 🗂️ Estructura del Proyecto

```
planificaion del proyecto/
├── index.html              # Archivo principal HTML
├── css/
│   └── styles.css          # Estilos CSS del proyecto
├── js/
│   ├── main.js            # Lógica principal de la aplicación
│   └── data/
│       ├── config.js      # Configuración general del proyecto
│       ├── fase1-arquitectura.js    # Datos de Fase 1
│       ├── fase2-autenticacion.js   # Datos de Fase 2
│       ├── fase3-contratos.js       # Datos de Fase 3
│       ├── fase4-cobranzas.js       # Datos de Fase 4
│       └── fase5-finales.js         # Datos de Fase 5
└── README.md              # Este archivo
```

## 📊 Fases del Proyecto

### Fase 1: Arquitectura Base (35h - 28.7%)
- Diseño de arquitectura multicapa
- Configuración BD y modelos base
- Sistema jerárquico de configuración

### Fase 2: Autenticación y Usuarios (24h - 19.7%)
- Sistema de login con tokens refresh y WSK
- Roles y permisos configurables
- Configuración multi-empresa/marca/sede

### Fase 3: Módulo de Contratos (44h - 36.1%)
- Creación de clientes y pacientes
- Sistema de contratos con tarifarios
- Generación automática de cuotas (algoritmo PEAC)
- Registro de pagos con evidencias
- Carga de documentos

### Fase 4: Módulo de Cobranzas (23h - 18.9%)
- Dashboard principal
- Modal de detalles con submenú
- Gestión de riesgo de no pago

### Fase 5: Módulos Finales (22h - 18.0%)
- Módulo de Cancelaciones
- Módulo de Reportes
- Módulo de Configuraciones

## 🎯 Características

- **Diagrama de Gantt**: Visualización completa de tareas y fases
- **Línea de Tiempo**: Cronología del proyecto con hitos
- **Detalles por Fase**: Información detallada de cada fase incluyendo:
  - Esfuerzo estimado
  - Hitos críticos
  - Ruta crítica
  - Dependencias entre tareas
  - Riesgos identificados
  - Entregables
- **Resumen Ejecutivo**: Información general del proyecto

## 📅 Información del Proyecto

- **Fecha de Inicio**: 25/11/2025
- **Fecha de Entrega**: 15/12/2025
- **Días Disponibles**: 20 días
- **Horas Totales Disponibles**: 121 horas
- **Horas Estimadas**: 122 horas

### Horario de Trabajo
- **Lunes a Sábado**: 21:00 - 02:00 (5 horas diarias) = 85 horas
- **Domingos**: 09:00 - 21:00 (12 horas) = 36 horas
- **Total**: 121 horas

## 🚀 Uso

Simplemente abre `index.html` en tu navegador web. No requiere servidor ni dependencias externas.

## 📝 Estructura de Datos

Cada archivo de fase (`faseX-*.js`) contiene:

```javascript
{
    id: número,
    nombre: "Nombre de la fase",
    color: "#hexcolor",
    porcentaje: número,
    horas: número,
    descripcion: "Descripción de la fase",
    rutaCritica: boolean,
    dependencias: ["array", "de", "dependencias"],
    hitos: [
        {
            nombre: "Nombre del hito",
            fecha: "DD/MM/YYYY",
            critico: boolean
        }
    ],
    riesgos: [
        {
            descripcion: "Descripción del riesgo",
            impacto: "Alto/Medio/Bajo",
            probabilidad: "Alta/Media/Baja"
        }
    ],
    tareas: [
        {
            id: "X.Y",
            nombre: "Nombre de la tarea",
            descripcion: "Descripción detallada",
            horas: número,
            inicio: "DD/MM",
            fin: "DD/MM",
            esfuerzo: "Muy Alto/Alto/Medio/Bajo",
            prioridad: "Crítica/Alta/Media/Baja",
            dependencias: ["array", "de", "ids"],
            rutaCritica: boolean,
            entregables: ["array", "de", "entregables"],
            recursos: ["array", "de", "recursos"]
        }
    ]
}
```

## ⚠️ Consideraciones

El margen de tiempo es muy ajustado (122h estimadas vs 121h disponibles). Se recomienda:
- Priorizar funcionalidades críticas
- Considerar simplificar características secundarias si es necesario
- Monitorear constantemente el progreso

## 🔧 Modificación de Datos

Para actualizar la planificación:
1. Edita los archivos en `js/data/` según corresponda
2. Cada fase tiene su propio archivo para facilitar el mantenimiento
3. La configuración general está en `js/data/config.js`

## 📱 Responsive

La aplicación es responsive y se adapta a diferentes tamaños de pantalla.

## 🖨️ Impresión

La aplicación está optimizada para impresión. Las pestañas se ocultan automáticamente al imprimir.

