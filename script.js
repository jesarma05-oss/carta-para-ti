// Lluvia
const container = document.getElementById('rain-container');
const elements = ['❤️', '❤️', '❤️', '❤️' ,'⭐','⭐','⭐']; // más corazones que estrellas
function createRain() {
    const el = document.createElement('div');
    el.innerHTML = elements[Math.floor(Math.random() * elements.length)];
    el.classList.add('falling-element');
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (Math.random() * 5 + 5) + 's';
    container.appendChild(el);
    setTimeout(() => el.remove(), 10000);
}
setInterval(() => {
    for (let i = 0; i < 3; i++) { // crea 3 elementos por cada intervalo
        createRain();
    }
}, 400);

// Mostrar carta
function mostrarCarta() {
    document.getElementById('tarjeta-1').style.display = 'none';
    document.getElementById('tarjeta-2').style.display = 'block';
}