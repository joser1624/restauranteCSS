// ================= BOTÓN RESERVA =================
const boton = document.getElementById('btnContacto');
const mensaje = document.getElementById('mensaje');

if (boton) {
  boton.addEventListener('click', function(){ 
      boton.style.background='blue';
      boton.style.color='white';
      boton.disabled = true;
      boton.innerHTML = 'Reservando... <span class="spinner"></span>';

      setTimeout(function () {
        boton.textContent = "Ya lo reservaste";
        boton.style.background = "green";
        boton.style.color = "white";

        mensaje.textContent = "Reserva confirmada 🎉";
        mensaje.style.color = "green";

        if (typeof confetti === "function") {
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      }, 1000);
  });
}


// ================= FORMULARIO RESERVA =================
const form = document.getElementById("formReserva");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const datosReserva = {
      nombre: document.getElementById("nombre").value,
      telefono: document.getElementById("telefono").value,
      fecha: document.getElementById("fecha").value,
      hora: document.getElementById("hora").value,
      personas: document.getElementById("personas").value
    };

    mensaje.textContent = "⏳ Enviando reserva...";
    mensaje.style.color = "black";

    fetch("http://localhost:3000/reservas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datosReserva)
    })
    .then(res => res.json())
    .then(data => {
      mensaje.textContent = "✅ " + data.mensaje;
      mensaje.style.color = "green";

      if (typeof confetti === "function") {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      form.reset();
    })
    .catch(() => {
      mensaje.textContent = "❌ Error al enviar reserva";
      mensaje.style.color = "red";
    });
  });
};

document.addEventListener("DOMContentLoaded", function () {
  const hero = document.getElementById("hero");
  const boton = document.getElementById("cambiarFondo");

  const fondos = [
    "img/fondo1.jpg",
    "img/fondo2.jpg",
    "img/fondo3.jpg"
  ];

  let index = 0;

  boton.addEventListener("click", function () {
    index = (index + 1) % fondos.length;
    hero.style.backgroundImage = `url('${fondos[index]}')`;
  });
});
