function buildPass() {
  var prev = $("pass").value || "379";
  $("pass").innerHTML = PASSES.filter(avail).map(function (x) {
    return '<option value="' + x.p + '">' + x.n + ' ($' + x.p + ')</option>';
  }).join("");
  $("pass").value = prev;
  if (!$("pass").value) $("pass").selectedIndex = 0;
}

function money() {
  var cdmx = getModo() === "cdmx";
  $("wrap-orig").style.display = cdmx ? "none" : "block";
  var t = cdmx ? 0 : +$("orig").value, e = +$("pass").value, n = +$("trip").value,
      c = +$("card").value, mb = +$("mb").value;
  var tren = t * n, met = 5 * n, mbt = mb * n, tot = tren + met + mbt + e + c;
  var rows = [];
  if (!cdmx) rows.push(["Tren El Insurgente ×" + n, tren]);
  rows.push(["Metro ×" + n, met]);
  if (mb) rows.push(["Metrobús L6 ×" + n, mbt]);
  rows.push(["Entrada acuario", e]);
  if (c) rows.push(["Tarjeta MI", c]);
  $("brk").innerHTML = rows.map(function (x) {
    return '<div class="row"><span>' + x[0] + '</span><span>$' + x[1] + '</span></div>';
  }).join("");
  $("tot").textContent = "$" + tot + " MXN";
}

["orig", "pass", "trip", "card", "mb"].forEach(function (i) { $(i).onchange = money; });
modoPicker("modo-costos", function () { buildPass(); money(); });
buildPass();
money();
