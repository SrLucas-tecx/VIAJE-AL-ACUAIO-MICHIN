(function () {
  var links = [
    ["index.html", "bi-house-fill", "Inicio"],
    ["costos.html", "bi-cash-coin", "Costos"],
    ["acuario.html", "bi-water", "Acuario"],
    ["mapa.html", "bi-map-fill", "Mapa"],
    ["itinerario.html", "bi-stopwatch-fill", "Itinerario"],
    ["abordaje.html", "bi-signpost-split-fill", "Abordaje"],
    ["formulario.html", "bi-clipboard-check-fill", "Formulario"]
  ];
  var cur = location.pathname.split("/").pop() || "index.html";
  var nav = links.map(function (l) {
    return '<a href="' + l[0] + '"' + (l[0] === cur ? ' class="on"' : '') + '><i class="bi ' + l[1] + '"></i> ' + l[2] + '</a>';
  }).join("");
  var h = document.getElementById("site-header");
  if (h) h.innerHTML = '<header class="hdr"><div class="in"><a class="brand" href="index.html"><img src="img/logo.svg" alt="" width="34" height="34"> <span>Michin Trip</span></a><nav class="nav">' + nav + '</nav></div></header>';
  var f = document.getElementById("site-footer");
  if (f) f.innerHTML = '<footer class="ftr">Precios y horarios de referencia; confirma en <a href="https://www.acuariomichin.com/tickets/CDMX/" target="_blank" rel="noopener">acuariomichin.com</a></footer>';

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
