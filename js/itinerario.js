var h0 = "";
for (var m = 360; m <= 600; m += 30) {
  h0 += '<option value="' + m + '"' + (m === 480 ? ' selected' : '') + '>' + hm(m) + ' ' + (m < 720 ? 'am' : 'pm') + '</option>';
}
$("dep").innerHTML = h0;

function plan() {
  var s = +$("dep").value, t = s, h = "";
  STEPS.forEach(function (x) {
    h += '<li><span class="t">' + hm(t) + '</span><div><i class="bi ' + x[3] + '"></i> <b>' + x[0] + '</b> ' +
      '<span class="note">(~' + x[1] + ' min)</span><small>' + x[2] + '</small></div></li>';
    t += x[1];
  });
  h += '<li><span class="t">' + hm(t) + '</span><div><i class="bi bi-geo-alt-fill"></i> <b>Llegada al Acuario Michin</b>' +
    '<small>Total ~' + (t - s) + ' min</small></div></li>';
  $("tl").innerHTML = h;
  var ok = PASSES.filter(function (x) { return !x.off && t >= x.a && t <= x.b; }).map(function (x) { return x.n; });
  var early = PASSES.filter(function (x) { return !x.off && x.b < 1020 && t > x.b; }).map(function (x) { return x.n; });
  $("fit").innerHTML = "Llegas ~" + hm(t) + ". Pases que puedes usar a esa hora: <b>" + (ok.join(", ") || "ninguno") + "</b>." +
    (early.length ? " Para " + early.join(" o ") + " tendrías que salir más temprano." : "");
}
$("dep").onchange = plan;
plan();
