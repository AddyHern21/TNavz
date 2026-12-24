const modal = document.getElementById("miModal");
const boton = document.getElementById("btnRegalo");
const btnCerrar = document.getElementById("btnCerrar");
const tarjeta = document.getElementById("tarjeta");
const contenedorNieve = document.getElementById("nieve");

// 1. Nieve pixelada
function crearNieve() {
    const totalCopos = 42;
    for (let i = 0; i < totalCopos; i++) {
        const copo = document.createElement("span");
        copo.className = "copo";
        const size = Math.random() > 0.5 ? 6 : 4;
        copo.style.width = `${size}px`;
        copo.style.height = `${size}px`;
        copo.style.left = `${Math.random() * 100}vw`;
        copo.style.animationDuration = `${Math.random() * 5 + 5}s`;
        copo.style.animationDelay = `${Math.random() * 6}s`;
        copo.style.setProperty("--desvio", `${Math.random() * 50 - 25}px`);
        contenedorNieve.appendChild(copo);
    }
}

// 2. Confeti retro al abrir el regalo
function lanzarConfeti() {
    const colores = ["#d92638", "#22b14c", "#ffe066", "#fff9e6", "#00a2e8"];
    const centroX = window.innerWidth / 2;
    const centroY = window.innerHeight / 2;

    for (let i = 0; i < 36; i++) {
        const pieza = document.createElement("div");
        pieza.className = "confeti";
        pieza.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
        pieza.style.left = `${centroX}px`;
        pieza.style.top = `${centroY}px`;

        const angulo = Math.random() * Math.PI * 2;
        const distancia = Math.random() * 240 + 90;
        pieza.style.setProperty("--dx", `${Math.cos(angulo) * distancia}px`);
        pieza.style.setProperty("--dy", `${Math.sin(angulo) * distancia - 30}px`);

        document.body.appendChild(pieza);
        setTimeout(() => pieza.remove(), 950);
    }
}

// 3. Abrir / cerrar sobre y modal
function abrirModal(event) {
    event.preventDefault();
    tarjeta.classList.add("abierto-sobre");
    modal.classList.add("abierto");
    lanzarConfeti();
}

function cerrarModal() {
    modal.classList.remove("abierto");
    tarjeta.classList.remove("abierto-sobre");
}

boton.addEventListener("click", abrirModal);
btnCerrar.addEventListener("click", cerrarModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        cerrarModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("abierto")) {
        cerrarModal();
    }
});

crearNieve();