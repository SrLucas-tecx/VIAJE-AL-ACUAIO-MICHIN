$("dias").innerHTML = DIAS.map(function (d) {
  return '<span class="day"><i class="bi bi-calendar-event-fill"></i> ' + d.l + '</span>';
}).join("");

function homeNote() {
  $("modo-note").textContent = getModo() === "toluca"
    ? "Tren El Insurgente + Metro. Debes estar de regreso en Toluca antes de las 7:00 pm."
    : "Solo Metro (Línea 1 → Línea 4). Sin hora límite de regreso a Toluca; todos los pases disponibles.";
  var dl = document.querySelector(".deadline");
  if (dl) dl.style.display = getModo() === "toluca" ? "flex" : "none";
}
modoPicker("modo-home", homeNote);
homeNote();
