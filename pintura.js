
const canvas = document.getElementById("canvas-pintura");
const ctx = canvas.getContext("2d");

let painting = false;
let color = "#000000";
let size = 12;
let erasing = false;

const silhouette = new Image();
silhouette.src = "silueta.png";

// Dibujar la silueta
silhouette.onload = () => {
    ctx.drawImage(silhouette, 0, 0, 600, 600);
};

// Obtener posición del dedo o ratón
function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

// Comenzar a pintar
canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();

    painting = true;
    canvas.setPointerCapture(e.pointerId);

    const pos = getPosition(e);

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineTo(pos.x + 0.1, pos.y + 0.1);
    ctx.strokeStyle = erasing ? "#ffffff" : color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.stroke();
});

// Dibujar
canvas.addEventListener("pointermove", (e) => {
    if (!painting) return;

    e.preventDefault();

    const pos = getPosition(e);

    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Pincel principal
    ctx.strokeStyle = erasing ? "#ffffff" : color;
    ctx.globalAlpha = 1;

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    // Textura de pincel
    if (!erasing) {
        ctx.globalAlpha = 0.18;
        ctx.lineWidth = size * 0.5;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
    }

    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
});

// Terminar trazo
function stopPainting() {
    painting = false;
    ctx.beginPath();
}

canvas.addEventListener("pointerup", stopPainting);
canvas.addEventListener("pointercancel", stopPainting);

// Seleccionar colores
document.querySelectorAll(".color-pintura").forEach(button => {
    button.addEventListener("click", () => {
        color = button.dataset.color;
        erasing = false;

        document.querySelectorAll(".color-pintura").forEach(b => {
            b.classList.remove("seleccionado");
        });

        button.classList.add("seleccionado");
    });
});

// Color personalizado
document.getElementById("color-personalizado")
.addEventListener("input", e => {
    color = e.target.value;
    erasing = false;
});

// Borrador
document.getElementById("borrador-pintura")
.addEventListener("click", () => {
    erasing = true;
});
