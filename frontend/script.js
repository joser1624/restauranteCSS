/* ================= SISTEMA DE RESERVAS ================= */

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("formReserva");
  const mensaje = document.getElementById("mensaje");

  if (!form) return;

  // ENVÍO DE FORMULARIO
  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    // Datos
    const nombreCliente = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const fecha = document.getElementById("fecha").value;
    const inicio = document.getElementById("inicio").value;
    const final = document.getElementById("final").value;
    const personas = document.getElementById("personas").value;

    // Validación básica
    if (!inicio) {
      mensaje.textContent = "Selecciona una hora";
      mensaje.style.color = "red";
      return;
    }

    // Mesa (mejor forma)
    const botonPulsado = e.submitter.value;
    let idMesa = 1;

    if (botonPulsado === "azar") {

      idMesa = Math.floor(Math.random() * 10) + 1;

    } else {

      idMesa = Number(prompt("Ingresa el número de mesa (1-10):"));

      if (isNaN(idMesa) || idMesa < 1 || idMesa > 10) {

        mensaje.textContent = "Número de mesa inválido";
        mensaje.style.color = "red";
        return;
      }
    }

    // Objeto backend
    const reserva = {

      restauranteId: 1,
      idMesa: idMesa,
      nombreCliente: nombreCliente,
      fecha: fecha,
      inicio: inicio,
      final: final,
      personas: Number(personas),
      telefonoCliente: telefono // opcional si backend lo soporta
    };

    // Enviar
    mensaje.textContent = "⏳ Enviando reserva...";
    mensaje.style.color = "black";

    try {

      const response = await fetch(
        "http://192.168.1.29:3000/api/reservaciones",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(reserva)
        }
      );

      const data = await response.json();

      if (response.ok) {

        mensaje.textContent =
        `✅ Mesa #${data.mesa_id} reservada para ${data.personas} personas
el ${data.fecha.split("T")[0]} de ${data.hora_inicio} a ${data.hora_final}`;

        mensaje.style.color = "green";

        if (typeof confetti === "function") {

          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        }

        form.reset();

      } else {

        mensaje.textContent =
          data.error || "Error al crear la reserva";

        mensaje.style.color = "red";
      }

    } catch (err) {

      console.error(err);

      mensaje.textContent =
        "No se pudo conectar al servidor";

      mensaje.style.color = "red";
    }

  });

});


/* ================= UTILIDAD ================= */

function sumarHoras(hora, duracion) {

  let [h, m] = hora.split(":").map(Number);

  h += duracion;

  if (h >= 24) h -= 24;

  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}


