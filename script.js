function verificarDia() {
  // Definimos el día correcto (puede cambiarlo si quiere)
  const diaCorrecto = "lunes";

  // Obtenemos el valor ingresado
  let diaIngresado = document.getElementById("diaInput").value.toLowerCase();

  // Verificamos
  if (diaIngresado === diaCorrecto) {
    document.getElementById("resultado").innerText = "🎉 ¡Felicidades, es el correcto!";
    document.getElementById("resultado").style.color = "green";
  } else {
    document.getElementById("resultado").innerText = "❌ Incorrecto, intenta de nuevo.";
    document.getElementById("resultado").style.color = "red";
  }
}