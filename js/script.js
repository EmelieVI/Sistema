// ===== FUNCIONES GLOBALES DE JAVASCRIPT =====

// Validaciones comunes
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function mostrarMensaje(mensaje, tipo = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${tipo}`;
    alertDiv.textContent = mensaje;
    
    const container = document.querySelector('.container');
    if (container) {
        container.insertBefore(alertDiv, container.firstChild);
        
        // Retirar después de 5 segundos
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}

// Utilidades de Fecha
function formatearFecha(fecha) {
    return new Date(fecha).toLocaleDateString('es-ES');
}

function obtenerFechaActual() {
    return new Date().toISOString().split('T')[0];
}

// Funciones de Tabla
function filtrarTabla(inputId, tableId) {
    const input = document.getElementById(inputId);
    const filter = input.value.toUpperCase();
    const table = document.getElementById(tableId);
    const tr = table.getElementsByTagName('tr');

    for (let i = 1; i < tr.length; i++) {
        const td = tr[i].getElementsByTagName('td');
        let mostrar = false;

        for (let j = 0; j < td.length; j++) {
            if (td[j].textContent.toUpperCase().indexOf(filter) > -1) {
                mostrar = true;
                break;
            }
        }

        tr[i].style.display = mostrar ? '' : 'none';
    }
}

function editarEstudiante(id) {
    // Lógica para editar estudiante
    console.log(`Editar estudiante con ID: ${id}`);
}

function editarCurso(id) {
    // Lógica para editar curso
    console.log(`Editar curso con ID: ${id}`);
}

// Exportar tabla a CSV
function exportarCSV(tableId, nombreArchivo = 'reporte.csv') {
    const table = document.getElementById(tableId);
    let csv = [];
    
    // Obtener headers
    const headers = [];
    table.querySelectorAll('th').forEach(th => {
        headers.push(th.textContent);
    });
    csv.push(headers.join(','));
    
    // Obtener datos
    table.querySelectorAll('tbody tr').forEach(tr => {
        const row = [];
        tr.querySelectorAll('td').forEach(td => {
            row.push('"' + td.textContent.trim() + '"');
        });
        csv.push(row.join(','));
    });
    
    // Descargar
    const contenido = csv.join('\n');
    const blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = nombreArchivo;
    link.click();
}

// Exportar tabla a PDF (requiere librería externa como jsPDF)
function exportarPDF(tableId, nombreArchivo = 'reporte.pdf') {
    alert('Función de exportación a PDF en desarrollo');
}

// Confirmación de acción
function confirmarAccion(mensaje) {
    return confirm(mensaje);
}

// Funciones de Autenticación
function mostrarPassword(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

// Validación de Formularios
function validarFormulario(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;

    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    for (let input of inputs) {
        if (!input.value.trim()) {
            alert(`Por favor completa el campo: ${input.name}`);
            input.focus();
            return false;
        }
    }
    
    return true;
}

// AJAX Helper
async function hacerFetch(url, opciones = {}) {
    try {
        const response = await fetch(url, opciones);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error en fetch:', error);
        mostrarMensaje('Error en la solicitud', 'danger');
        return null;
    }
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    // Agregar efecto a botones
    document.querySelectorAll('a').forEach(link => {
        if (link.classList.contains('btn') && link.getAttribute('onclick')) {
            link.style.cursor = 'pointer';
        }
    });

    // Validar fecha actual en inputs de fecha
    document.querySelectorAll('input[type="date"]').forEach(input => {
        if (!input.value) {
            input.value = obtenerFechaActual();
        }
    });
});

// Función para copiar al portapapeles
function copiarAlPortapapeles(texto) {
    navigator.clipboard.writeText(texto).then(() => {
        mostrarMensaje('✓ Copiado al portapapeles', 'success');
    }).catch(err => {
        mostrarMensaje('Error al copiar', 'danger');
    });
}

// Formatear números de teléfono
function formatearTelefono(telefono) {
    return telefono.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
}

// Debug de desarrollador
function debug(mensaje, datos = null) {
    if (typeof datos !== 'undefined') {
        console.log(`🐛 ${mensaje}:`, datos);
    } else {
        console.log(`🐛 ${mensaje}`);
    }
}
