const boton = document.getElementById('btnContacto')
const mensaje = document.getElementById('mensaje')
boton.addEventListener('click', function(){ 
    boton.style.background='blue';
    boton.style.color='white';
    boton.disabled = true;
      boton.innerHTML = 'Reservando... <span class="spinner"></span>';

  // Simular espera de servidor (2 segundos)
  setTimeout(function () {
    // Cambiar botón a estado final
    boton.textContent = "Ya lo reservaste";
    boton.style.background = "green";
    boton.style.color = "white";

    // Mensaje adicional
    mensaje.textContent = "Reserva confirmada 🎉";
    mensaje.style.color = "green";

    // Confeti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });

  }, 1000);
});
const form = document.getElementById("formReserva");
const mensaje = document.getElementById("mensaje");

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
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(datosReserva)
  })
  .then(res => res.json())
  .then(data => {
    mensaje.textContent = "✅ " + data.mensaje;
    mensaje.style.color = "green";

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });

    form.reset();
  })
  .catch(error => {
    mensaje.textContent = "❌ Error al enviar reserva";
    mensaje.style.color = "red";
  });
});