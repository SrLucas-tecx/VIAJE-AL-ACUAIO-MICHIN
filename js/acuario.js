function renderPasses() {
  var tol = getModo() === "toluca";
  $("passes").innerHTML = PASSES.map(function (x) {
    return '<div class="pass' + (x.off ? ' off' : '') + '">' +
      '<b><i class="bi ' + x.i + '"></i> ' + x.n + '</b><br>' +
      '<b class="p">$' + x.p + '</b> <span class="note">por persona</span>' +
      '<div><i class="bi bi-clock"></i> ' + x.w + '</div>' +
      '<div class="note">' + x.d + '</div>' +
      (x.nogo && tol ? '<div class="badge no"><i class="bi bi-exclamation-triangle-fill"></i> No compatible: debes estar en Toluca antes de las 7:00 pm</div>' : '') +
      '</div>';
  }).join("");
}
modoPicker("modo-acu", renderPasses);
renderPasses();
