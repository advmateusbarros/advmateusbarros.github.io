/* SBA Advogados — medição do site (visitas e cliques de contato), sem cookies.
 * Gerado pelo sistema SBA (Marketing → SEO e Analytics → Configurar). Não edite à mão:
 * a próxima instalação pelo sistema sobrescreve este arquivo.
 * Visitas: Counterscale (https://github.com/benvinegar/counterscale), hospedado pelo escritório. */
(function () {
  var C = {"url":"https://counterscale.adv-mateuscerqueirabarros.workers.dev","site":"sba-site","cliques":true,"whatsapp":true,"v":2};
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
  // Onde fica o botão: a marca data-sba-pos (páginas do sistema) ou, nas páginas
  // feitas à mão, o lugar em que ele está.
  function posicao(a) {
    try {
      var m = a.closest("[data-sba-pos]");
      if (m) return String(m.getAttribute("data-sba-pos") || "").toLowerCase().replace(/[^a-z_]/g, "").slice(0, 20) || "conteudo";
      if (a.closest(".sba-cta-fixa")) return "barra";
      if (a.hasAttribute("data-sba-cta")) return "heroi";
      if (a.closest(".sbaf")) return "ferramenta";
      var h = a.closest("header, [role=banner]");
      if (h && !h.closest("article, main")) return "cabecalho";
      var f = a.closest("footer, [role=contentinfo]");
      if (f && !f.closest("article, main")) return "rodape";
      for (var e = a, i = 0; e && e !== document.body && i < 6; e = e.parentElement, i++) {
        if (window.getComputedStyle(e).position === "fixed") return "flutuante";
      }
    } catch (x) {}
    return "conteudo";
  }
  // O texto do botão (o que o visitante leu), para comparar chamadas.
  function rotulo(a) {
    try { return String(a.getAttribute("aria-label") || a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60); } catch (x) { return ""; }
  }
  function enviar(tipo, dest, pos, rot) {
    var q = "sid=" + encodeURIComponent(C.site + "-eventos") +
      "&h=" + encodeURIComponent(location.protocol + "//" + host) +
      "&p=" + encodeURIComponent("/" + tipo) +
      "&r=" + encodeURIComponent(caminho()) +
      "&uc=" + encodeURIComponent(dest || "") +
      (pos ? "&ut=" + encodeURIComponent(pos) : "") +
      (rot ? "&uco=" + encodeURIComponent(rot) : "") + "&ht=1";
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
    if (C.cliques) enviar(tipo, destino(tipo, a.href || href), posicao(a), rotulo(a));
  }, true);

  // 4) Ferramentas interativas: começou a usar / chegou ao resultado (sem respostas).
  if (C.cliques) document.addEventListener("sba:ferramenta", function (ev) {
    var d = (ev && ev.detail) || {};
    if (d.evento === "inicio" || d.evento === "resultado") enviar("ferramenta_" + d.evento, String(d.tipo || "").slice(0, 30), "ferramenta", "");
  });
})();
