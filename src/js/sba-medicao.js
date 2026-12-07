/* SBA Advogados — medição do site (visitas e cliques de contato), sem cookies.
 * Gerado pelo sistema SBA (Marketing → SEO e Analytics → Configurar). Não edite à mão:
 * a próxima instalação pelo sistema sobrescreve este arquivo.
 * Visitas: Counterscale (https://github.com/benvinegar/counterscale), hospedado pelo escritório. */
(function () {
  var C = {"url":"https://counterscale.adv-mateuscerqueirabarros.workers.dev","site":"sba-site","cliques":true,"whatsapp":true};
  if (!C.url || window.__sbaMedicao) return;
  window.__sbaMedicao = true;
  var host = location.hostname;
  if (!host || location.protocol === "file:" || /^(localhost|127\.|0\.0\.0\.0|\[::1\]|.+\.local$|.+\.localhost$)/.test(host)) return;

  // 1) Visitas — tracker oficial do Counterscale.
  if (!document.getElementById("counterscale-script")) {
    var s = document.createElement("script");
    s.id = "counterscale-script";
    s.defer = true;
    s.src = C.url + "/tracker.js";
    s.setAttribute("data-site-id", C.site);
    document.head.appendChild(s);
  }

  // 2) Cliques de contato.
  function caminho() {
    var c = document.querySelector('link[rel="canonical"][href]');
    try { return c ? new URL(c.href, location.href).pathname : location.pathname; } catch (e) { return location.pathname; }
  }
  function tipoDoLink(href) {
    if (/^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href) || /^whatsapp:/i.test(href)) return "whatsapp";
    if (/^tel:/i.test(href)) return "telefone";
    if (/^mailto:/i.test(href)) return "email";
    var m = /^(?:https?:)?\/\/([^\/?#]+)/i.exec(href);
    if (!m) return null;
    var h = m[1].toLowerCase().replace(/^www\./, "");
    if (h === host.replace(/^www\./, "")) return null;
    if (/(^|\.)(instagram|facebook|linkedin|youtube|tiktok|threads)\.(com|net)$|(^|\.)(x|twitter)\.com$/.test(h)) return "rede_social";
    return "externo";
  }
  function destino(tipo, href) {
    try {
      if (tipo === "telefone") return href.replace(/^tel:/i, "").replace(/[^\d+]/g, "");
      if (tipo === "email") return href.replace(/^mailto:/i, "").split("?")[0];
      var u = new URL(href, location.href);
      if (tipo === "whatsapp") return "wa.me/" + (u.pathname.replace(/\D/g, "") || u.searchParams.get("phone") || "");
      return u.hostname.replace(/^www\./, "") + (tipo === "rede_social" ? u.pathname.split("/").slice(0, 2).join("/") : "");
    } catch (e) { return ""; }
  }
  function enviar(tipo, dest) {
    var q = "sid=" + encodeURIComponent(C.site + "-eventos") +
      "&h=" + encodeURIComponent(location.protocol + "//" + host) +
      "&p=" + encodeURIComponent("/" + tipo) +
      "&r=" + encodeURIComponent(caminho()) +
      "&uc=" + encodeURIComponent(dest || "") + "&ht=1";
    var u = C.url + "/collect?" + q;
    try { if (window.fetch) { fetch(u, { mode: "no-cors", keepalive: true, credentials: "omit" }); return; } } catch (e) {}
    try { (new Image()).src = u; } catch (e) {}
  }

  // 3) "(Vim pela página: …)" no WhatsApp.
  function paginaAtual() {
    var t = (document.title || "").split(/\s+[|–—]\s+|\s+-\s+/)[0];
    return t.replace(/\s+/g, " ").trim().slice(0, 90);
  }
  function marcarWhatsapp(a) {
    try {
      var u = new URL(a.href, location.href);
      var texto = u.searchParams.get("text") || "";
      if (/\(vim pela p[aá]gina:/i.test(texto)) return;
      var p = paginaAtual();
      if (!p) return;
      u.searchParams.set("text", (texto ? texto + "\n\n" : "") + "(Vim pela página: " + p + ")");
      a.href = u.toString();
    } catch (e) {}
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target;
    var a = el && el.closest ? el.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var tipo = tipoDoLink(href);
    if (!tipo) return;
    if (tipo === "whatsapp" && C.whatsapp) marcarWhatsapp(a);
    if (C.cliques) enviar(tipo, destino(tipo, a.href || href));
  }, true);
})();
