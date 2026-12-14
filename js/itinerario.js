var idaArrival = 0;

function toluca() { return getModo() === "toluca"; }
function est() { return ORIGENES[+$("est").value]; }
function stMin(o) { return Math.round(o.s * 2.1); }

function idaSteps() {
  if (toluca()) return STEPS;
  var o = est(), st = [];
  if (o.s > 0) {
    st.push(["Metro Línea 1 a Candelaria", stMin(o), "Desde " + o.n + ", dirección Pantitlán. Baja en Candelaria.", "bi-subway"]);
    st.push(STEPS[3]);
  }
  st.push(STEPS[4]);
  st.push(STEPS[5]);
  return st;
}

function backSteps() {
  if (toluca()) return BACK;
  var o = est(), st = [BACK[0], BACK[1]];
  if (o.s > 0) {
    st.push(BACK[2]);
    st.push(["Metro Línea 1 a " + o.n, stMin(o), "Dirección Observatorio. Baja en " + o.n + ".", "bi-subway"]);
  }
  return st;
}

function timeline(steps, start) {
  var t = start, h = "";
  steps.forEach(function (x) {
    h += '<li><span class="t">' + hmf(t) + '</span><div><i class="bi ' + x[3] + '"></i> <b>' + x[0] + '</b> ' +
      '<span class="note">(~' + x[1] + ' min)</span><small>' + x[2] + '</small></div></li>';
    t += x[1];
  });
  return {html: h, end: t};
}

function fillDep() {
  var open = DIAS[+$("day").value].open;
  var prev = Math.max(+$("dep").value || 480, open);
  var h = "";
  for (var m = open; m <= 600; m += 30) {
    h += '<option value="' + m + '"' + (m === prev ? ' selected' : '') + '>' + hmf(m) + '</option>';
  }
  $("dep").innerHTML = h;
}

function fillRet() {
  var prev = +$("ret").value || 960, max = toluca() ? 1050 : 1290, h = "";
  if (prev > max) prev = 960;
  for (var m = 780; m <= max; m += 30) {
    h += '<option value="' + m + '"' + (m === prev ? ' selected' : '') + '>' + hmf(m) + '</option>';
  }
  $("ret").innerHTML = h;
}

function planIda() {
  var s = +$("dep").value;
  var r = timeline(idaSteps(), s);
  r.html += '<li><span class="t">' + hmf(r.end) + '</span><div><i class="bi bi-geo-alt-fill"></i> <b>Llegada al Acuario Michin</b>' +
    '<small>Total ~' + (r.end - s) + ' min</small></div></li>';
  $("tl").innerHTML = r.html;
  idaArrival = r.end;
  var ok = PASSES.filter(function (x) { return avail(x) && r.end >= x.a && r.end <= x.b; }).map(function (x) { return x.n; });
  var early = PASSES.filter(function (x) { return avail(x) && x.b < 1020 && r.end > x.b; }).map(function (x) { return x.n; });
  $("fit").innerHTML = "Llegas ~" + hmf(r.end) + ". Pases que puedes usar a esa hora: <b>" + (ok.join(", ") || "ninguno") + "</b>." +
    (early.length ? " Para " + early.join(" o ") + " tendrías que salir más temprano." : "");
  planBack();
}

function planBack() {
  var s = +$("ret").value, steps = backSteps();
  var r = timeline(steps, s);
  var dest = toluca() ? "Toluca" : est().n;
  r.html += '<li><span class="t">' + hmf(r.end) + '</span><div><i class="bi bi-house-heart-fill"></i> <b>Llegada a ' + dest + '</b>' +
    '<small>Total ~' + (r.end - s) + ' min' + (toluca() ? ' (incluye espera del tren)' : '') + '</small></div></li>';
  $("tl2").innerHTML = r.html;

  var stay = s - idaArrival;
  var stayTxt = stay > 0 ? 'Tiempo en el acuario con la ida elegida: ' + Math.floor(stay / 60) + ' h ' + (stay % 60) + ' min.' : 'Con esa salida llegarías al acuario después de la hora de regreso.';

  if (!toluca()) {
    $("verdict").innerHTML = '<div class="badge ok"><i class="bi bi-check-circle-fill"></i> Llegas ~' + hmf(r.end) + ' a ' + dest + '.</div><p class="note">' + stayTxt + '</p>';
    return;
  }
  var total = sumMin(BACK), latest = DEADLINE - total, margin = DEADLINE - r.end;
  var cls = margin >= 20 ? "ok" : (margin >= 0 ? "warn" : "no");
  var msg = margin >= 0
    ? 'Llegas ~' + hmf(r.end) + ': antes de las 7:00 pm (margen ' + margin + ' min).' + (margin < 20 ? ' Es muy justo; sal antes.' : '')
    : 'Llegas ~' + hmf(r.end) + ': NO llegas antes de las 7:00 pm. Sal del acuario antes de las ' + hmf(latest) + '.';
  $("verdict").innerHTML = '<div class="badge ' + cls + '"><i class="bi bi-' + (cls === 'no' ? 'x-octagon-fill' : 'check-circle-fill') + '"></i> ' + msg + '</div>' +
    '<p class="note">Hora límite de salida del acuario: <b>' + hmf(latest) + '</b>. Recomendado: <b>' + hmf(latest - 25) + '</b> o antes. ' + stayTxt + '</p>';
}

function refresh() {
  var tol = toluca();
  $("wrap-est").style.display = tol ? "none" : "block";
  $("dl").style.display = tol ? "flex" : "none";
  $("idaTitle").innerHTML = '<i class="bi bi-arrow-right-circle-fill"></i> ' + (tol ? 'Ida desde Toluca' : 'Ida desde CDMX');
  $("depLabel").textContent = tol ? "Hora de salida del tren" : "Hora de salida de tu estación";
  $("regnote").textContent = tol
    ? "Por esta hora límite, los pases Atardecer Invernal y Noche Buena no son compatibles con el regreso. El último tren sale a las 22:30 h hasta nuevo aviso (horario reducido), así que no es la restricción."
    : "En CDMX no hay hora límite de regreso, así que todos los pases sirven. Confirma el horario de cierre del Metro antes de salir tarde.";
  fillDep();
  fillRet();
  planIda();
}

$("day").innerHTML = DIAS.map(function (d, i) { return '<option value="' + i + '">' + d.f + '</option>'; }).join("");
$("est").innerHTML = ORIGENES.map(function (o, i) { return '<option value="' + i + '">' + o.n + '</option>'; }).join("");
$("day").onchange = function () { fillDep(); planIda(); };
$("dep").onchange = planIda;
$("ret").onchange = planBack;
$("est").onchange = planIda;
modoPicker("modo-iti", refresh);
refresh();
