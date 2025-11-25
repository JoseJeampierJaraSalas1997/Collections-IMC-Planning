// Función para cambiar de tab
function showTab(tabName) {
    // Ocultar todos los contenidos
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Desactivar todos los tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Mostrar el contenido seleccionado
    document.getElementById(tabName).classList.add('active');
    
    // Activar el tab seleccionado
    event.target.classList.add('active');
}

// Función para obtener todas las fases en formato compatible
function obtenerFases() {
    return [
        FASE1_ARQUITECTURA,
        FASE2_AUTENTICACION,
        FASE3_CONTRATOS,
        FASE4_COBRANZAS,
        FASE5_FINALES
    ];
}

// Función para formatear tareas para visualización simple
function formatearTareasParaVisualizacion(fase) {
    return fase.tareas.map(tarea => ({
        nombre: tarea.nombre,
        horas: tarea.horas,
        inicio: tarea.inicio,
        fin: tarea.fin
    }));
}

// Generar tabla Gantt
function generarTablaGantt() {
    const tbody = document.getElementById('ganttTableBody');
    let html = '';
    
    const fases = obtenerFases();
    
    fases.forEach((fase, index) => {
        // Fila de fase
        const claseRutaCritica = fase.rutaCritica ? 'critical-path' : '';
        html += `
            <tr class="fase-row ${claseRutaCritica}">
                <td colspan="5">
                    <span class="fase-indicator" style="background: ${fase.color};"></span>
                    ${fase.nombre}
                    ${fase.rutaCritica ? '<span class="risk-badge">RUTA CRÍTICA</span>' : ''}
                </td>
            </tr>
        `;
        
        // Filas de tareas
        fase.tareas.forEach(tarea => {
            const claseRutaCritica = tarea.rutaCritica ? 'critical-path' : '';
            const milestone = tarea.entregables && tarea.entregables.length > 0 ? 
                '<span class="milestone-badge">HITO</span>' : '';
            
            html += `
                <tr class="task-row ${claseRutaCritica}">
                    <td class="task-name">
                        ${tarea.nombre}
                        ${milestone}
                        ${tarea.rutaCritica ? '<span class="risk-badge">CRÍTICA</span>' : ''}
                    </td>
                    <td class="date-cell">
                        <span class="hours-badge" style="background: ${fase.color};">${tarea.horas}h</span>
                    </td>
                    <td class="date-cell">${tarea.inicio}</td>
                    <td class="date-cell">${tarea.fin}</td>
                    <td class="date-cell">
                        <span class="status-badge status-pending">Pendiente</span>
                    </td>
                </tr>
            `;
            
            // Mostrar dependencias si existen
            if (tarea.dependencias && tarea.dependencias.length > 0) {
                html += `
                    <tr class="task-row">
                        <td class="task-name" colspan="5" style="padding-left: 50px; font-size: 0.85em;">
                            <span class="dependency-info">📌 Depende de: ${tarea.dependencias.join(', ')}</span>
                        </td>
                    </tr>
                `;
            }
        });
    });
    
    tbody.innerHTML = html;
}

// Generar línea de tiempo
function generarTimeline() {
    const container = document.getElementById('timelineContainer');
    let html = '';
    
    const fases = obtenerFases();
    
    fases.forEach(fase => {
        const totalHoras = fase.tareas.reduce((sum, t) => sum + t.horas, 0);
        const fechaInicio = fase.tareas[0].inicio;
        const fechaFin = fase.tareas[fase.tareas.length - 1].fin;
        
        // Mostrar hitos
        const hitosHtml = fase.hitos ? fase.hitos.map(hito => 
            `<li style="color: ${hito.critico ? '#dc3545' : '#6c757d'};">
                ${hito.critico ? '🔴' : '🟡'} <strong>${hito.nombre}</strong> - ${hito.fecha}
            </li>`
        ).join('') : '';
        
        html += `
            <div class="timeline-item">
                <div class="timeline-content" style="border-left: 4px solid ${fase.color};">
                    <h4>
                        ${fase.nombre}
                        ${fase.rutaCritica ? '<span class="risk-badge">RUTA CRÍTICA</span>' : ''}
                    </h4>
                    <div class="meta">
                        📅 ${fechaInicio} - ${fechaFin} | ⏰ ${totalHoras} horas (${fase.porcentaje}%)
                    </div>
                    <p style="margin: 10px 0; color: #495057;">${fase.descripcion}</p>
                    ${fase.hitos && fase.hitos.length > 0 ? `
                        <div style="margin-top: 15px;">
                            <strong style="color: #1e3c72;">🎯 Hitos:</strong>
                            <ul style="margin-top: 5px; padding-left: 20px;">
                                ${hitosHtml}
                            </ul>
                        </div>
                    ` : ''}
                    <ul class="tasks">
                        ${fase.tareas.map(t => `
                            <li>
                                • ${t.nombre} (${t.horas}h)
                                ${t.rutaCritica ? '<span class="risk-badge">CRÍTICA</span>' : ''}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Generar detalles por fase
function generarDetalles() {
    const container = document.getElementById('detallesContainer');
    let html = '';
    
    const fases = obtenerFases();
    
    fases.forEach((fase, index) => {
        const totalHoras = fase.tareas.reduce((sum, t) => sum + t.horas, 0);
        
        // Riesgos
        const riesgosHtml = fase.riesgos ? fase.riesgos.map(riesgo => 
            `<li style="margin-bottom: 8px;">
                <strong>⚠️ ${riesgo.descripcion}</strong><br>
                <span style="font-size: 0.9em; color: #6c757d;">
                    Impacto: ${riesgo.impacto} | Probabilidad: ${riesgo.probabilidad}
                </span>
            </li>`
        ).join('') : '';
        
        html += `
            <div class="info-box" style="border-left-color: ${fase.color}; margin-bottom: 25px;">
                <h3 style="color: ${fase.color};">
                    ${fase.nombre} - ${totalHoras} horas (${fase.porcentaje}%)
                    ${fase.rutaCritica ? '<span class="risk-badge">RUTA CRÍTICA</span>' : ''}
                </h3>
                <p style="margin-bottom: 15px; color: #495057;">${fase.descripcion}</p>
                
                ${fase.hitos && fase.hitos.length > 0 ? `
                    <div style="margin-bottom: 15px;">
                        <strong style="color: #1e3c72;">🎯 Hitos Principales:</strong>
                        <ul style="margin-top: 5px; padding-left: 20px;">
                            ${fase.hitos.map(hito => `
                                <li style="color: ${hito.critico ? '#dc3545' : '#495057'};">
                                    ${hito.critico ? '🔴' : '🟡'} ${hito.nombre} - ${hito.fecha}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                ${fase.riesgos && fase.riesgos.length > 0 ? `
                    <div style="margin-bottom: 15px; padding: 15px; background: #fff3cd; border-radius: 8px;">
                        <strong style="color: #856404;">⚠️ Riesgos Identificados:</strong>
                        <ul style="margin-top: 10px; padding-left: 20px;">
                            ${riesgosHtml}
                        </ul>
                    </div>
                ` : ''}
                
                <table style="width: 100%; margin-top: 15px;">
                    <thead style="background: #f8f9fa;">
                        <tr>
                            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">Tarea</th>
                            <th style="padding: 10px; text-align: center; border-bottom: 2px solid #dee2e6; width: 80px;">Horas</th>
                            <th style="padding: 10px; text-align: center; border-bottom: 2px solid #dee2e6; width: 150px;">Periodo</th>
                            <th style="padding: 10px; text-align: center; border-bottom: 2px solid #dee2e6; width: 100px;">Prioridad</th>
                            <th style="padding: 10px; text-align: center; border-bottom: 2px solid #dee2e6; width: 100px;">Esfuerzo</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${fase.tareas.map(t => `
                            <tr class="${t.rutaCritica ? 'critical-path' : ''}">
                                <td style="padding: 10px; border-bottom: 1px solid #dee2e6;">
                                    <strong>${t.id}</strong> - ${t.nombre}
                                    ${t.rutaCritica ? '<span class="risk-badge">CRÍTICA</span>' : ''}
                                    ${t.dependencias && t.dependencias.length > 0 ? `
                                        <div class="dependency-info">📌 Depende de: ${t.dependencias.join(', ')}</div>
                                    ` : ''}
                                </td>
                                <td style="padding: 10px; text-align: center; border-bottom: 1px solid #dee2e6;">
                                    <span class="hours-badge" style="background: ${fase.color};">${t.horas}h</span>
                                </td>
                                <td style="padding: 10px; text-align: center; border-bottom: 1px solid #dee2e6; color: #6c757d;">
                                    ${t.inicio} - ${t.fin}
                                </td>
                                <td style="padding: 10px; text-align: center; border-bottom: 1px solid #dee2e6;">
                                    <span style="padding: 3px 8px; border-radius: 12px; font-size: 0.8em; 
                                        background: ${t.prioridad === 'Crítica' ? '#dc3545' : t.prioridad === 'Alta' ? '#ffc107' : '#28a745'}; 
                                        color: white; font-weight: 600;">
                                        ${t.prioridad}
                                    </span>
                                </td>
                                <td style="padding: 10px; text-align: center; border-bottom: 1px solid #dee2e6;">
                                    <span style="color: #6c757d; font-size: 0.9em;">${t.esfuerzo}</span>
                                </td>
                            </tr>
                            ${t.entregables && t.entregables.length > 0 ? `
                                <tr>
                                    <td colspan="5" style="padding: 5px 10px 5px 50px; font-size: 0.85em; color: #6c757d; border-bottom: 1px solid #dee2e6;">
                                        📦 Entregables: ${t.entregables.join(', ')}
                                    </td>
                                </tr>
                            ` : ''}
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Actualizar resumen con datos de configuración
function actualizarResumen() {
    const totalHoras = document.getElementById('totalHoras');
    if (totalHoras && CONFIG) {
        totalHoras.textContent = `${CONFIG.horario.totalHoras}h`;
    }
}

// Función para parsear fecha DD/MM a objeto Date
function parsearFecha(fechaStr) {
    const [dia, mes] = fechaStr.split('/');
    const año = 2025; // Año del proyecto
    return new Date(año, parseInt(mes) - 1, parseInt(dia));
}

// Función para generar días entre dos fechas
function generarDias(fechaInicio, fechaFin) {
    const dias = [];
    const fecha = new Date(fechaInicio);
    
    while (fecha <= fechaFin) {
        dias.push(new Date(fecha));
        fecha.setDate(fecha.getDate() + 1);
    }
    
    return dias;
}

// Función para alternar entre vista tabla y gráfico
function mostrarVistaGantt(vista) {
    const vistaTabla = document.getElementById('vistaTablaGantt');
    const vistaGrafico = document.getElementById('vistaGraficoGantt');
    const btnTabla = document.getElementById('btnVistaTabla');
    const btnGrafico = document.getElementById('btnVistaGrafico');
    
    if (vista === 'tabla') {
        vistaTabla.style.display = 'block';
        vistaGrafico.style.display = 'none';
        btnTabla.classList.add('active');
        btnGrafico.classList.remove('active');
    } else {
        vistaTabla.style.display = 'none';
        vistaGrafico.style.display = 'block';
        btnTabla.classList.remove('active');
        btnGrafico.classList.add('active');
        generarGraficoGantt();
    }
}

// Función para generar gráfico de Gantt visual
function generarGraficoGantt() {
    const container = document.getElementById('ganttChartContainer');
    const fases = obtenerFases();
    
    // Usar fechas del proyecto desde CONFIG
    const fechaInicioProyecto = parsearFecha(CONFIG.proyecto.fechaInicio);
    const fechaFinProyecto = parsearFecha(CONFIG.proyecto.fechaEntrega);
    const dias = generarDias(fechaInicioProyecto, fechaFinProyecto);
    const totalDias = dias.length;
    const anchoPorDia = 60; // Ancho en píxeles por día
    const anchoTotal = totalDias * anchoPorDia;
    
    let html = '<div class="gantt-chart" style="min-width: ' + anchoTotal + 'px;">';
    
    // Generar header con TODAS las fechas día a día
    html += '<div class="gantt-header" style="min-width: ' + anchoTotal + 'px;">';
    html += '<div class="gantt-row-label" style="background: #1e3c72; color: white; min-width: 300px;">Tarea</div>';
    dias.forEach((dia) => {
        const diaStr = dia.getDate();
        const mesStr = (dia.getMonth() + 1).toString().padStart(2, '0');
        const diaSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'][dia.getDay()];
        html += `<div class="gantt-header-date" style="min-width: ${anchoPorDia}px; font-size: 0.75em;">
                    <div style="font-weight: 600;">${diaStr}/${mesStr}</div>
                    <div style="font-size: 0.7em; color: #6c757d;">${diaSemana}</div>
                 </div>`;
    });
    html += '</div>';
    
    // Línea de "HOY"
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    if (hoy >= fechaInicioProyecto && hoy <= fechaFinProyecto) {
        const diasDesdeInicio = Math.floor((hoy - fechaInicioProyecto) / (1000 * 60 * 60 * 24));
        const posHoy = (diasDesdeInicio / totalDias) * 100;
        html += `<div class="gantt-today-line" style="left: ${posHoy}%;"></div>`;
    }
    
    // Generar filas para cada fase y tarea
    fases.forEach(fase => {
        // Fila de fase
        html += `<div class="gantt-row" style="min-width: ${anchoTotal}px;">`;
        html += `<div class="gantt-row-label fase-label" style="min-width: 300px;">${fase.nombre} ${fase.rutaCritica ? '<span class="risk-badge">RUTA CRÍTICA</span>' : ''}</div>`;
        html += `<div class="gantt-timeline"></div>`;
        html += `</div>`;
        
        // Filas de tareas
        fase.tareas.forEach((tarea, index) => {
            const inicio = parsearFecha(tarea.inicio);
            const fin = parsearFecha(tarea.fin);
            
            // Calcular posición y ancho en píxeles
            const diasDesdeInicio = Math.floor((inicio - fechaInicioProyecto) / (1000 * 60 * 60 * 24));
            const diasDuracion = Math.floor((fin - inicio) / (1000 * 60 * 60 * 24)) + 1;
            const posInicioPx = diasDesdeInicio * anchoPorDia;
            const anchoPx = diasDuracion * anchoPorDia;
            
            const claseCritica = tarea.rutaCritica ? 'critical' : '';
            const colorBarra = fase.color;
            
            html += `<div class="gantt-row" style="min-width: ${anchoTotal}px;">`;
            html += `<div class="gantt-row-label task-label" style="min-width: 300px;">${tarea.id} - ${tarea.nombre}</div>`;
            html += `<div class="gantt-timeline" style="position: relative; min-width: ${anchoTotal}px;">`;
            html += `<div class="gantt-bar ${claseCritica}" 
                        style="left: ${posInicioPx}px; 
                               width: ${anchoPx}px; 
                               background: ${colorBarra};"
                        title="${tarea.nombre} (${tarea.horas}h) - ${tarea.inicio} a ${tarea.fin}">
                        ${tarea.horas}h
                    </div>`;
            
            // Mostrar dependencias
            if (tarea.dependencias && tarea.dependencias.length > 0) {
                tarea.dependencias.forEach(depId => {
                    // Buscar la tarea dependiente
                    fases.forEach(f => {
                        f.tareas.forEach(t => {
                            if (t.id === depId) {
                                const depFin = parsearFecha(t.fin);
                                const depDiasDesdeInicio = Math.floor((depFin - fechaInicioProyecto) / (1000 * 60 * 60 * 24));
                                const depPosFinPx = (depDiasDesdeInicio + 1) * anchoPorDia; // Fin de la tarea dependiente
                                const depAnchoPx = posInicioPx - depPosFinPx;
                                const depTop = '50%';
                                
                                html += `<div class="gantt-dependency" 
                                            style="left: ${depPosFinPx}px; 
                                                   top: ${depTop}; 
                                                   width: ${Math.abs(depAnchoPx)}px;">
                                        </div>`;
                            }
                        });
                    });
                });
            }
            
            html += `</div></div>`;
        });
    });
    
    html += '</div>';
    container.innerHTML = html;
}

// Inicializar todo al cargar la página
window.onload = function() {
    actualizarResumen();
    generarTablaGantt();
    generarTimeline();
    generarDetalles();
};

