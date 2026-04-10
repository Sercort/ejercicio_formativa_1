// Obtener elementos del DOM
const botonRegistro = document.getElementById('botonRegistro');
const botonRegistroFinal = document.getElementById('botonRegistroFinal');
const mensajeRegistro = document.getElementById('mensaje-registro');
const contador = document.getElementById('contador');

let numInscritos = 0;
const maxInscritos = 30;

// Función para procesar registro
function procesarRegistro(boton, mensaje) {
    if (numInscritos < maxInscritos) {
        numInscritos++;
        contador.textContent = numInscritos;
        
        mensaje.textContent = '¡Genial! Te has inscrito exitosamente. 🎉';
        boton.style.backgroundColor = '#28a745';
        boton.textContent = 'Inscripción Completada ✓';
        boton.disabled = true;
        
        // Volver al estado original después de 3 segundos
        setTimeout(function() {
            boton.style.backgroundColor = '#667eea';
            boton.textContent = 'Registraré Ahora';
            mensaje.textContent = '';
            boton.disabled = false;
        }, 3000);
    } else {
        mensaje.textContent = '⚠️ Lo siento, el taller está lleno. Espera próximas ediciones.';
        mensaje.style.color = '#dc3545';
    }
}

// Evento para el botón de registro en la sección destacada
botonRegistro.addEventListener('click', function() {
    procesarRegistro(botonRegistro, mensajeRegistro);
});

// Evento para el botón de registro final
botonRegistroFinal.addEventListener('click', function() {
    procesarRegistro(botonRegistroFinal, mensajeRegistro);
});

// Smooth scroll para los enlaces de navegación
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
