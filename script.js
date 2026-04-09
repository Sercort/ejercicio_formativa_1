// Obtener elementos del DOM
const boton = document.getElementById('miBoton');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');

let numClics = 0;

// Agregar evento al botón
boton.addEventListener('click', function() {
    numClics++;
    contador.textContent = numClics;
    
    mensaje.textContent = '¡Felicidades! Has hecho clic en el botón. 🎉';
    boton.style.backgroundColor = '#28a745';
    
    // Volver al color original después de 2 segundos
    setTimeout(function() {
        boton.style.backgroundColor = '#667eea';
        mensaje.textContent = '';
    }, 2000);
});
