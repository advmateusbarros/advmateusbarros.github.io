/* sba-leitura.js — gerado pela Central de Publicações (SBA Gestão Jurídica). Não edite à mão: a próxima publicação sobrescreve. v2026-12-15-premium1 */
(function () {
  "use strict";
  if (window.__sbaLeitura) return; window.__sbaLeitura = true;
  var d = document, w = window;
  var reduz = w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var OURO = "#9a7b34", OURO2 = "#c49b57";
  function pronto(fn) { if (d.readyState !== "loading") fn(); else d.addEventListener("DOMContentLoaded", fn); }
  function el(tag, attrs, html) { var e = d.createElement(tag); for (var k in attrs || {}) { if (k === "style") e.style.cssText = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function meta(n) { var m = d.querySelector('meta[name="' + n + '"]'); return m ? m.getAttribute("content") || "" : ""; }
  function canonica() { var l = d.querySelector('link[rel="canonical"]'); return (l && l.href) || location.href.split("#")[0]; }
  function semFim(u) { return String(u || "").replace(/[?#].*$/, "").replace(/\.html$/i, "").replace(/\/index$/i, "/").replace(/\/+$/, ""); }

  pronto(function () {
    var artigo = d.querySelector("article") || d.querySelector("main");
    if (!artigo) return;
    var tipo = meta("sba-tipo") || "artigo";
    var premium = d.body.classList.contains("sba-ap-cms");
    var url = canonica();
    var h1 = d.querySelector("h1");
    var titulo = (h1 && h1.textContent.trim()) || d.title;

    /* ── Tempo de leitura ─────────────────────────────────────────────── */
    try {
      var palavras = (artigo.innerText || "").split(/\s+/).filter(Boolean).length;
      var min = Math.max(1, Math.round(palavras / 200));
      var linhaMeta = artigo.querySelector("header p.mt-3") || artigo.querySelector("[data-sba-meta]");
      if (!premium && linhaMeta && tipo !== "landing" && !linhaMeta.querySelector(".sba-tempo")) {
        linhaMeta.insertAdjacentHTML("beforeend", ' <span class="sba-tempo" style="white-space:nowrap">· ⏱ ' + min + " min de leitura</span>");
      }
    } catch (e) {}

    /* ── Compartilhar ─────────────────────────────────────────────────── */
    function abrir(u) { w.open(u, "_blank", "noopener,noreferrer,width=640,height=620"); }
    function copiar(texto, botao) {
      var ok = function () { if (botao) { var t = botao.innerHTML; botao.innerHTML = "✓ Copiado"; setTimeout(function () { botao.innerHTML = t; }, 1600); } };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(ok, function () {});
      else { var ta = el("textarea", { style: "position:fixed;opacity:0" }); ta.value = texto; d.body.appendChild(ta); ta.select(); try { d.execCommand("copy"); ok(); } catch (e) {} ta.remove(); }
    }
    var BTN = "display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:999px;border:1px solid #e3cf9f;background:#fff;color:#1f2937;font-size:.85rem;font-weight:600;cursor:pointer;text-decoration:none;line-height:1";
    function barra(rotulo) {
      var b = el("div", { class: "not-prose sba-compartilhar", style: "display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:22px 0" });
      b.innerHTML = '<span style="font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;font-weight:800;color:' + OURO + ';margin-right:4px">' + esc(rotulo) + "</span>";
      var itens = [
        ["WhatsApp", '<i class="fab fa-whatsapp" style="color:#16a34a;font-size:1.05rem"></i>', function () { abrir("https://wa.me/?text=" + encodeURIComponent(titulo + "\n" + url)); }],
        ["LinkedIn", '<i class="fab fa-linkedin" style="color:#0a66c2;font-size:1.05rem"></i>', function () { abrir("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url)); }],
        ["Facebook", '<i class="fab fa-facebook" style="color:#1877f2;font-size:1.05rem"></i>', function () { abrir("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url)); }],
      ];
      itens.forEach(function (it) { var x = el("button", { type: "button", style: BTN, "aria-label": "Compartilhar no " + it[0] }, it[1] + "<span>" + it[0] + "</span>"); x.addEventListener("click", it[2]); b.appendChild(x); });
      var c = el("button", { type: "button", style: BTN, "aria-label": "Copiar o link" }, '<i class="fas fa-link" style="color:' + OURO + '"></i><span>Copiar link</span>');
      c.addEventListener("click", function () { copiar(url, c); }); b.appendChild(c);
      if (navigator.share) {
        var n = el("button", { type: "button", style: BTN, "aria-label": "Mais opções de compartilhar" }, '<i class="fas fa-share-nodes" style="color:' + OURO + '"></i><span>Mais</span>');
        n.addEventListener("click", function () { navigator.share({ title: titulo, url: url }).catch(function () {}); }); b.appendChild(n);
      }
      return b;
    }
    if (!premium && tipo !== "landing") {
      var rr = d.getElementById("resposta-rapida");
      if (rr) rr.insertAdjacentElement("afterend", barra("Compartilhe"));
      var fim = artigo.querySelector(":scope > footer") || artigo.lastElementChild;
      if (fim) fim.insertAdjacentElement("beforebegin", barra("Achou útil? Envie a quem precisa"));
    }

    /* ── Compartilhar um trecho selecionado ───────────────────────────── */
    var bolha = el("button", { type: "button", "aria-label": "Compartilhar o trecho no WhatsApp", style: "position:absolute;z-index:60;display:none;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;border:0;background:#111;color:#fff;font-size:.8rem;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer" }, '<i class="fab fa-whatsapp"></i> Compartilhar trecho');
    d.body.appendChild(bolha);
    var trecho = "";
    function mostrarBolha() {
      var s = w.getSelection ? w.getSelection() : null;
      var t = s && s.rangeCount ? String(s).trim() : "";
      if (t.length < 25 || t.length > 600 || !artigo.contains(s.anchorNode)) { bolha.style.display = "none"; return; }
      trecho = t;
      var r = s.getRangeAt(0).getBoundingClientRect();
      bolha.style.display = "inline-flex";
      var x = Math.max(8, Math.min(w.innerWidth - bolha.offsetWidth - 8, r.left + r.width / 2 - bolha.offsetWidth / 2));
      bolha.style.left = x + w.scrollX + "px";
      bolha.style.top = Math.max(8, r.top + w.scrollY - bolha.offsetHeight - 10) + "px";
    }
    d.addEventListener("selectionchange", function () { clearTimeout(bolha._t); bolha._t = setTimeout(mostrarBolha, 250); });
    bolha.addEventListener("mousedown", function (e) { e.preventDefault(); });
    bolha.addEventListener("click", function () { abrir("https://wa.me/?text=" + encodeURIComponent("“" + trecho + "”\n\n" + titulo + "\n" + url)); bolha.style.display = "none"; });

    /* ── Zoom nas imagens ─────────────────────────────────────────────── */
    var imgs = artigo.querySelectorAll("img[data-sba-zoom]");
    if (imgs.length) {
      var fundo = el("div", { role: "dialog", "aria-modal": "true", "aria-label": "Imagem ampliada", style: "position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom));background:rgba(10,10,10,.92);cursor:zoom-out" });
      var grande = el("img", { alt: "", style: "max-width:100%;max-height:100%;object-fit:contain;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.5)" });
      var leg = el("p", { style: "position:absolute;left:16px;right:16px;bottom:max(14px,env(safe-area-inset-bottom));margin:0;text-align:center;color:#e5e7eb;font-size:.85rem" });
      var fechar = el("button", { type: "button", "aria-label": "Fechar", style: "position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;width:44px;height:44px;border-radius:999px;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:1.4rem;cursor:pointer" }, "×");
      fundo.appendChild(grande); fundo.appendChild(leg); fundo.appendChild(fechar); d.body.appendChild(fundo);
      var some = function () { fundo.style.display = "none"; d.documentElement.style.overflow = ""; };
      fundo.addEventListener("click", some);
      d.addEventListener("keydown", function (e) { if (e.key === "Escape") some(); });
      Array.prototype.forEach.call(imgs, function (im) {
        im.style.cursor = "zoom-in";
        im.addEventListener("click", function () {
          grande.src = im.currentSrc || im.src; grande.alt = im.alt;
          var f = im.closest("figure"); var cap = f && f.querySelector("figcaption");
          leg.textContent = cap ? cap.textContent.trim() : "";
          fundo.style.display = "flex"; d.documentElement.style.overflow = "hidden"; fechar.focus();
        });
      });
    }

    /* ── Índice no celular e tablet (folha inferior) ──────────────────── */
    var secoes = Array.prototype.slice.call(artigo.querySelectorAll("section[id] > h2")).map(function (h) { return { id: h.parentNode.id, t: h.textContent.trim() }; });
    if (!premium && secoes.length >= 3) {
      var pilula = el("button", { type: "button", class: "sba-indice-btn", "aria-label": "Abrir o índice do artigo", style: "position:fixed;left:14px;bottom:max(16px,calc(env(safe-area-inset-bottom) + 10px));z-index:55;display:none;align-items:center;gap:7px;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #e3cf9f;background:rgba(255,255,255,.96);color:#1f2937;font-size:.85rem;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.14);backdrop-filter:blur(6px)" }, '<i class="fas fa-list-ul" style="color:' + OURO + '"></i> Índice');
      var folha = el("div", { role: "dialog", "aria-modal": "true", "aria-label": "Índice do artigo", style: "position:fixed;inset:0;z-index:85;display:none" });
      var lista = secoes.map(function (s, i) { return '<a href="#' + esc(s.id) + '" data-i="' + i + '" style="display:flex;gap:10px;align-items:flex-start;padding:12px 6px;border-bottom:1px solid #f1ead9;color:#1f2937;text-decoration:none;font-size:.98rem;line-height:1.4"><span style="flex:none;width:24px;height:24px;border-radius:999px;background:#faf7f0;color:' + OURO + ';font-size:.75rem;font-weight:800;display:inline-flex;align-items:center;justify-content:center">' + (i + 1) + "</span><span>" + esc(s.t) + "</span></a>"; }).join("");
      folha.innerHTML = '<div data-fundo style="position:absolute;inset:0;background:rgba(0,0,0,.35)"></div><div style="position:absolute;left:0;right:0;bottom:0;max-height:78vh;overflow:auto;background:#fff;border-radius:20px 20px 0 0;padding:10px 18px max(18px,env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(0,0,0,.2)"><div style="width:44px;height:5px;border-radius:9px;background:#e5e7eb;margin:2px auto 10px"></div><p style="margin:0 0 4px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:' + OURO + '">Neste artigo</p>' + lista + "</div>";
      d.body.appendChild(pilula); d.body.appendChild(folha);
      var largura = w.matchMedia("(max-width: 1023px)");
      var mostrarPilula = function () { pilula.style.display = largura.matches && w.scrollY > 500 ? "inline-flex" : "none"; };
      w.addEventListener("scroll", mostrarPilula, { passive: true }); if (largura.addEventListener) largura.addEventListener("change", mostrarPilula);
      pilula.addEventListener("click", function () { folha.style.display = "block"; });
      folha.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[data-i]");
        if (e.target.hasAttribute && e.target.hasAttribute("data-fundo")) folha.style.display = "none";
        if (a) { e.preventDefault(); folha.style.display = "none"; var alvo = d.getElementById(a.getAttribute("href").slice(1)); if (alvo) alvo.scrollIntoView({ behavior: reduz ? "auto" : "smooth" }); }
      });
    }

    /* ── Barra fixa de contato (landing, celular) ─────────────────────── */
    if (tipo === "landing") {
      var cta = d.querySelector("[data-sba-cta]");
      if (cta) {
        var fixa = el("div", { class: "sba-cta-fixa", style: "position:fixed;left:0;right:0;bottom:0;z-index:58;display:none;padding:10px 14px max(10px,env(safe-area-inset-bottom));background:rgba(17,17,17,.96);box-shadow:0 -8px 24px rgba(0,0,0,.25)" });
        fixa.innerHTML = '<a href="' + esc(cta.getAttribute("href")) + '" data-sba-pos="barra" style="display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:999px;background:' + OURO2 + ';color:#111;font-weight:800;text-decoration:none"><i class="fab fa-whatsapp" style="font-size:1.2rem"></i> ' + esc(cta.getAttribute("data-sba-cta") || "Falar com um advogado") + "</a>";
        d.body.appendChild(fixa);
        var celular = w.matchMedia("(max-width: 767px)");
        var heroi = d.querySelector("[data-sba-heroi]");
        var ver = function () { var passou = !heroi || heroi.getBoundingClientRect().bottom < 0; fixa.style.display = celular.matches && passou ? "block" : "none"; };
        w.addEventListener("scroll", ver, { passive: true }); ver();
      }
    }

    /* ── Entrada suave dos blocos ─────────────────────────────────────── */
    if (!premium && !reduz && "IntersectionObserver" in w) {
      var blocos = artigo.querySelectorAll(".not-prose, figure, section > h2");
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.style.opacity = "1"; en.target.style.transform = "none"; io.unobserve(en.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
      Array.prototype.forEach.call(blocos, function (b) {
        var r = b.getBoundingClientRect();
        if (r.top < w.innerHeight) return; // o que já está na tela não pisca
        b.style.opacity = "0"; b.style.transform = "translateY(14px)"; b.style.transition = "opacity .5s ease, transform .5s ease";
        io.observe(b);
      });
    }

    /* ── Continue lendo (índice publicado pelo sistema) ───────────────── */
    if (!w.fetch) return;
    var area = meta("sba-area"), tese = meta("sba-tese"), aqui = semFim(url);
    fetch("/publicacoes/indice.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.itens || !j.itens.length) return;
      var outros = j.itens.filter(function (x) { return x && x.url && semFim(x.url) !== aqui && x.tipo !== "landing"; });
      var peso = function (x) { return (tese && x.tese === tese ? 2 : 0) + (area && x.area === area ? 1 : 0); };
      outros.sort(function (a, b) { return peso(b) - peso(a) || String(b.data).localeCompare(String(a.data)); });
      var escolhidos = outros.slice(0, 3);
      if (!escolhidos.length) return;
      var caixa = el("section", { class: "not-prose sba-continue", "aria-label": "Continue lendo", style: "margin:36px 0 8px" });
      caixa.innerHTML = '<p style="margin:0 0 12px;font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:' + OURO + '">📚 Continue lendo</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">' +
        escolhidos.map(function (x) {
          return '<a href="' + esc(x.url) + '" style="display:flex;flex-direction:column;border:1px solid #eee3cb;border-radius:16px;overflow:hidden;background:#fff;text-decoration:none;color:#1f2937;box-shadow:0 1px 2px rgba(0,0,0,.04)">' +
            (x.imagem ? '<img src="' + esc(x.imagem) + '" alt="" loading="lazy" decoding="async" style="width:100%;aspect-ratio:16/9;object-fit:cover;background:#faf7f0">' : '<span style="display:block;height:6px;background:linear-gradient(90deg,' + OURO2 + ',#e3cf9f)"></span>') +
            '<span style="display:block;padding:12px 14px 14px"><span style="display:block;font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:' + OURO + '">' + esc(x.rotulo || "") + '</span><span style="display:block;margin-top:4px;font-weight:700;line-height:1.35">' + esc(x.titulo) + "</span></span></a>";
        }).join("") + "</div>";
      var antes = artigo.querySelector(".sba-compartilhar:last-of-type") || artigo.querySelector(":scope > footer");
      if (antes) antes.insertAdjacentElement("beforebegin", caixa); else artigo.appendChild(caixa);

      if (premium) return; // o modelo já tem navegação e CTA próprios
      // Convite discreto para o próximo artigo, uma vez por visita, perto do fim.
      var prox = escolhidos[0], mostrado = false;
      try { if (sessionStorage.getItem("sba-prox") === aqui) mostrado = true; } catch (e) {}
      var aviso = el("a", { href: prox.url, style: "position:fixed;right:14px;bottom:max(84px,calc(env(safe-area-inset-bottom) + 76px));z-index:57;display:none;max-width:min(330px,calc(100vw - 28px));gap:10px;align-items:center;padding:12px 14px;border-radius:16px;background:#111;color:#fff;text-decoration:none;box-shadow:0 12px 32px rgba(0,0,0,.3);font-size:.85rem;line-height:1.35" });
      aviso.innerHTML = '<span style="flex:1;min-width:0"><span style="display:block;font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;color:' + OURO2 + ';font-weight:800">Leia a seguir</span><span style="display:block;font-weight:700">' + esc(prox.titulo) + '</span></span><span aria-hidden="true" style="font-size:1.2rem;color:' + OURO2 + '">→</span>';
      var x = el("button", { type: "button", "aria-label": "Dispensar", style: "position:absolute;top:-10px;right:-6px;width:28px;height:28px;border-radius:999px;border:0;background:#fff;color:#111;font-weight:800;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer" }, "×");
      aviso.appendChild(x); d.body.appendChild(aviso);
      x.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); aviso.remove(); mostrado = true; });
      w.addEventListener("scroll", function () {
        if (mostrado) return;
        var h = d.documentElement, max = h.scrollHeight - h.clientHeight;
        if (max > 0 && h.scrollTop / max > 0.82) { mostrado = true; aviso.style.display = "flex"; try { sessionStorage.setItem("sba-prox", aqui); } catch (e) {} setTimeout(function () { if (aviso.parentNode) aviso.remove(); }, 14000); }
      }, { passive: true });
    }).catch(function () {});
  });
})();
