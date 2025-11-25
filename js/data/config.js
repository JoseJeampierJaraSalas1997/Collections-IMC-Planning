// Configuración general del proyecto
const CONFIG = {
    proyecto: {
        nombre: "Sistema de Cobranzas Miller-Nielsen-Maxwell",
        cliente: "Miller - Nielsen - Maxwell",
        fechaInicio: "25/11/2025",
        fechaEntrega: "15/12/2025",
        diasDisponibles: 20
    },
    horario: {
        lunesSabado: {
            inicio: "21:00",
            fin: "02:00",
            horas: 5,
            dias: 17,
            totalHoras: 85
        },
        domingos: {
            fechas: ["01/12", "08/12", "15/12"],
            inicio: "09:00",
            fin: "21:00",
            horas: 12,
            dias: 3,
            totalHoras: 36
        },
        totalHoras: 121
    },
    estimaciones: {
        horasEstimadas: 122,
        horasDisponibles: 121,
        margen: -1,
        advertencia: "El margen es muy ajustado. Se recomienda priorizar las funcionalidades críticas y considerar simplificar algunas características secundarias si es necesario."
    }
};

