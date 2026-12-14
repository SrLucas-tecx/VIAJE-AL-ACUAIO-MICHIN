var PASSES = [
  {n:"Primera Hora CDMX", p:149, w:"8:00 – 9:00 am", a:480, b:540, d:"Ingreso muy temprano, el más barato de la mañana.", i:"bi-sunrise-fill"},
  {n:"Acceso Madrugador CDMX", p:299, w:"9:00 – 10:00 am", a:540, b:600, d:"Promoción especial de fines de semana.", i:"bi-brightness-alt-high-fill"},
  {n:"Acceso Michin CDMX STD", p:379, w:"Horario general", a:0, b:1440, d:"Acceso total, sin ventana de ingreso estricta.", i:"bi-ticket-perforated-fill"},
  {n:"Atardecer Invernal", p:329, w:"6:00 – 7:00 pm", a:1080, b:1140, d:"Tarde especial, ambiente invernal.", i:"bi-sunset-fill", nogo:true},
  {n:"Acceso Noche Buena", p:149, w:"7:00 – 8:00 pm", a:1140, b:1200, d:"Ingreso nocturno económico.", i:"bi-moon-stars-fill", nogo:true},
  {n:"Michin Tarde de Viernes", p:199, w:"Desde 5:00 pm", a:1020, b:1440, d:"No disponible por ahora; sujeto a condiciones.", i:"bi-lock-fill", off:true}
];

/* Días del viaje: primeros dos fines de semana (edita aquí las fechas).
   open = minuto en que abre El Insurgente ese día (sábado 6:00, domingo 7:00). */
var DIAS = [
  {l:"Sáb 19 dic", f:"Sábado 19 de diciembre de 2026", open:360},
  {l:"Dom 20 dic", f:"Domingo 20 de diciembre de 2026", open:420},
  {l:"Sáb 26 dic", f:"Sábado 26 de diciembre de 2026", open:360},
  {l:"Dom 27 dic", f:"Domingo 27 de diciembre de 2026", open:420}
];

/* Hora límite para estar de regreso en Toluca (7:00 pm). NO NEGOCIABLE. */
var DEADLINE = 1140;

var STEPS = [
  ["Tren El Insurgente hasta Observatorio", 55, "Aborda con Tarjeta MI o QR. Dirección Observatorio.", "bi-train-front-fill"],
  ["Salida y conexión al Metro", 5, "Pasa tu tarjeta en la salida y sigue letreros a Línea 1.", "bi-box-arrow-right"],
  ["Metro Línea 1 a Candelaria", 25, "Dirección Pantitlán. Baja en Candelaria.", "bi-subway"],
  ["Transbordo a Línea 4", 5, "Pasillo de correspondencia, dirección Martín Carrera.", "bi-arrow-left-right"],
  ["Metro Línea 4 a Martín Carrera", 21, "Terminal de la línea.", "bi-subway"],
  ["Caminata a Parque Tepeyac", 14, "1.1 km por Calz. San Juan de Aragón (o Metrobús L6).", "bi-person-walking"]
];

var BACK = [
  ["Salida del acuario y caminata a Martín Carrera", 14, "1.1 km por Calz. San Juan de Aragón (o Metrobús L6 hasta Martín Carrera).", "bi-person-walking"],
  ["Metro Línea 4 a Candelaria", 21, "Dirección Santa Anita. Baja en Candelaria.", "bi-subway"],
  ["Transbordo a Línea 1", 5, "Pasillo de correspondencia, dirección Observatorio.", "bi-arrow-left-right"],
  ["Metro Línea 1 a Observatorio", 25, "Dirección Observatorio (terminal).", "bi-subway"],
  ["Conexión al tren y entrada", 5, "Sigue letreros a El Insurgente y pasa tu Tarjeta MI.", "bi-box-arrow-in-right"],
  ["Espera del tren", 15, "Pasa cada 10 a 15 min aprox.; aquí se cuenta el máximo.", "bi-hourglass-split"],
  ["Tren El Insurgente a Toluca", 55, "Dirección Zinacantepec. Baja en tu estación (Lerma, Metepec o Toluca Centro).", "bi-train-front-fill"]
];

function $(id) { return document.getElementById(id); }

function hm(m) {
  m = Math.round(m);
  var h = Math.floor(m / 60) % 24, mm = m % 60;
  return h + ":" + (mm < 10 ? "0" : "") + mm;
}

/* Formato 12 horas: 4:30 pm */
function hmf(m) {
  m = Math.round(m);
  var h = Math.floor(m / 60) % 24, mm = m % 60;
  return (h % 12 || 12) + ":" + (mm < 10 ? "0" : "") + mm + " " + (h < 12 ? "am" : "pm");
}

function sumMin(arr) { return arr.reduce(function (a, x) { return a + x[1]; }, 0); }

/* ---- Modo de salida: "toluca" (tren + metro) o "cdmx" (solo metro) ---- */
/* s = paradas de Línea 1 hasta Candelaria (~2.1 min por parada) */
var ORIGENES = [
  {n:"Observatorio", s:12}, {n:"Tacubaya", s:11}, {n:"Chapultepec", s:9},
  {n:"Insurgentes", s:7}, {n:"Balderas", s:5}, {n:"Salto del Agua", s:4},
  {n:"Pino Suárez", s:2}, {n:"Candelaria (o ya voy en Línea 4)", s:0}
];

function getModo() {
  try { return localStorage.getItem("michin_modo") || "toluca"; } catch (e) { return "toluca"; }
}
function setModo(m) {
  try { localStorage.setItem("michin_modo", m); } catch (e) {}
}

/* Pase disponible según el modo: con regreso a Toluca antes de las 7 pm, los pases nocturnos no sirven */
function avail(x) { return !x.off && (getModo() === "cdmx" || !x.nogo); }

function modoPicker(id, cb) {
  var box = $(id);
  function draw() {
    var m = getModo();
    box.innerHTML = '<div class="segs">' +
      '<button type="button" class="seg' + (m === "toluca" ? ' on' : '') + '" data-m="toluca"><i class="bi bi-train-front-fill"></i> Vengo de Toluca</button>' +
      '<button type="button" class="seg' + (m === "cdmx" ? ' on' : '') + '" data-m="cdmx"><i class="bi bi-buildings-fill"></i> Ya estoy en CDMX</button></div>';
    Array.prototype.forEach.call(box.querySelectorAll(".seg"), function (b) {
      b.onclick = function () { setModo(b.getAttribute("data-m")); draw(); if (cb) cb(); };
    });
  }
  draw();
}
