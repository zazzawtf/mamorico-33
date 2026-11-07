document.addEventListener("DOMContentLoaded", () => {
const botonCandado = document.getElementById("boton-candado");
const zonaCandado = document.getElementById("zona-candado");

if (!botonCandado || !zonaCandado) {
    alert("Error: no se han encontrado los elementos del candado en el HTML.");
    return;
}

const formularioCandado = document.getElementById("formulario-candado");
const campoPalabra = document.getElementById("palabra-secreta");
const mensajeCandado = document.getElementById("mensaje-candado");
const botonContinuar = document.getElementById("boton-continuar");
const gifCandado = document.getElementById("gif-candado");

const palabraCorrecta = "agarrarse la mano";
const paginaDestino = "pt2.html";

// Mostrar u ocultar el formulario
botonCandado.addEventListener("click", () => {
    zonaCandado.hidden = !zonaCandado.hidden;

    if (!zonaCandado.hidden) {
        campoPalabra.focus();
    }
});

// Comprobar la palabra secreta
formularioCandado.addEventListener("submit", (event) => {
    event.preventDefault();

    const respuesta = campoPalabra.value.trim().toLowerCase();

    if (respuesta === palabraCorrecta) {
        mensajeCandado.textContent = "ok ahora noma ganate ajaa...";
        mensajeCandado.style.color = "#43845b";
        botonContinuar.hidden = false;

        // Iniciar la animación del GIF
        if (gifCandado) {
            gifCandado.src = "candado-abierto.gif";
        }

    } else {
        mensajeCandado.textContent = "ahhhh, mira vos, no me prestas luego atencion...";
        mensajeCandado.style.color = "#b34c62";
        botonContinuar.hidden = true;
        campoPalabra.value = "";
        campoPalabra.focus();
    }
});

// Ir a la siguiente página
botonContinuar.addEventListener("click", () => {
    window.location.href = paginaDestino;
});

});