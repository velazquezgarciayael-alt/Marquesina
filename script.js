// Obtener el elemento de la marquesina
const track = document.getElementById('track');

// Detener cuando el mouse entra
track.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
});

// Continuar cuando el mouse sale
track.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
});

console.log("Marquesina de Yael - Campus Texcoco ejecutándose.");