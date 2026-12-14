var PASSES = [
  {n:"Primera Hora CDMX", p:149, w:"8:00 – 9:00 am", a:480, b:540, d:"Ingreso muy temprano, el más barato de la mañana.", i:"bi-sunrise-fill"},
  {n:"Acceso Madrugador CDMX", p:299, w:"9:00 – 10:00 am", a:540, b:600, d:"Promoción especial de fines de semana.", i:"bi-brightness-alt-high-fill"},
  {n:"Acceso Michin CDMX STD", p:379, w:"Horario general", a:0, b:1440, d:"Acceso total, sin ventana de ingreso estricta.", i:"bi-ticket-perforated-fill"},
  {n:"Atardecer Invernal", p:329, w:"6:00 – 7:00 pm", a:1080, b:1140, d:"Tarde especial, ambiente invernal.", i:"bi-sunset-fill"},
  {n:"Acceso Noche Buena", p:149, w:"7:00 – 8:00 pm", a:1140, b:1200, d:"Ingreso nocturno económico.", i:"bi-moon-stars-fill"},
  {n:"Michin Tarde de Viernes", p:199, w:"Desde 5:00 pm", a:1020, b:1440, d:"No disponible por ahora; sujeto a condiciones.", i:"bi-lock-fill", off:true}
];

var STEPS = [
  ["Tren El Insurgente hasta Observatorio", 55, "Aborda con Tarjeta MI o QR. Dirección Observatorio.", "bi-train-front-fill"],
  ["Salida y conexión al Metro", 5, "Pasa tu tarjeta en la salida y sigue letreros a Línea 1.", "bi-box-arrow-right"],
  ["Metro Línea 1 a Candelaria", 25, "Dirección Pantitlán. Baja en Candelaria.", "bi-subway"],
  ["Transbordo a Línea 4", 5, "Pasillo de correspondencia, dirección Martín Carrera.", "bi-arrow-left-right"],
  ["Metro Línea 4 a Martín Carrera", 21, "Terminal de la línea.", "bi-subway"],
  ["Caminata a Parque Tepeyac", 14, "1.1 km por Calz. San Juan de Aragón (o Metrobús L6).", "bi-person-walking"]
];

function $(id) { return document.getElementById(id); }

function hm(m) {
  m = Math.round(m);
  var h = Math.floor(m / 60) % 24, mm = m % 60;
  return h + ":" + (mm < 10 ? "0" : "") + mm;
}
