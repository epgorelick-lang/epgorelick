/* EP Gorelick website: shared behavior for every page.
   Nothing here sends data anywhere. The request form only writes a message
   that the visitor then sends from their own Instagram or email. */
(function () {
  "use strict";
  var S = Object.assign({
    name: "EP Gorelick", tagline: "Thread, Clay & Paint", instagram: "epart_333", instagramMain: "",
    email: "", location: "", commissionsOpen: true, priceFrom: "", turnaround: "", delivery: "", deposit: "", forSale: true
  }, window.SITE || {});
  var WORKS = (window.WORKS || []).filter(function (w) { return w.show !== false; });
  /* if an edit broke settings.js or works.js, say so instead of quietly showing half a page */
  var unread = [window.SITE ? "" : "settings.js", window.WORKS ? "" : "works.js"].filter(String);
  if (unread.length) {
    var note = document.createElement("p");
    note.className = "file-note"; note.setAttribute("role", "status");
    note.textContent = "Part of this page could not load. For the site owner: " + unread.join(" and ") +
      " could not be read. That usually means a quotation mark or a comma went missing in the last edit.";
    document.body.insertBefore(note, document.body.firstChild);
  }
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var igUrl = function (h) { return "https://www.instagram.com/" + encodeURIComponent(h) + "/"; };
  var dmUrl = function (h) { return "https://ig.me/m/" + encodeURIComponent(h); };
  var copyText = function (t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
    return new Promise(function (res) {
      var box = document.querySelector("dialog[open]") || document.body;
      var ta = document.createElement("textarea"); ta.value = t; box.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {} box.removeChild(ta); res();
    });
  };

  /* ---------- for sale: each piece in works.js says "yes", "order", "sold" or "" ---------- */
  var SALE = { yes: "For sale", order: "Made to order", sold: "Sold" };
  var sale = function (w) { return S.forSale && SALE[w.sale] ? w.sale : ""; };
  var hasSale = WORKS.some(function (w) { return sale(w) === "yes"; });
  $$("[data-if-sale]").forEach(function (el) { el.hidden = !hasSale; });

  /* ---------- settings.js fills these in ---------- */
  $$("[data-s]").forEach(function (el) { var v = S[el.getAttribute("data-s")]; if (v) el.textContent = v; });
  $$("[data-ig]").forEach(function (el) {
    el.href = igUrl(S.instagram);
    if (el.getAttribute("data-ig") === "text") el.textContent = "@" + S.instagram;
  });
  $$("[data-dm]").forEach(function (el) { el.href = dmUrl(S.instagram); });
  $$("[data-ig-main]").forEach(function (el) {
    if (!S.instagramMain) { (el.closest("[data-wrap]") || el).hidden = true; return; }
    el.href = igUrl(S.instagramMain); el.textContent = "@" + S.instagramMain;
  });
  $$("[data-email]").forEach(function (el) {
    if (!S.email) { (el.closest("[data-wrap]") || el).hidden = true; return; }
    el.href = "mailto:" + S.email;
    if (el.getAttribute("data-email") === "text") el.textContent = S.email;
  });
  $$("[data-location]").forEach(function (el) {
    if (!S.location) { (el.closest("[data-wrap]") || el).hidden = true; return; }
    el.textContent = S.location;
  });
  $$("[data-open]").forEach(function (el) {
    el.textContent = S.commissionsOpen ? "Commissions open" : "Commissions closed for now";
    var k = el.closest(".kicker"); if (k && !S.commissionsOpen) k.classList.add("closed");
  });
  $$("[data-closed-note]").forEach(function (el) { el.hidden = !!S.commissionsOpen; });
  /* optional lines: shown only once the matching setting is filled in */
  var opt = { priceFrom: function (v) { return "From " + v; }, turnaround: String, delivery: String, deposit: String };
  $$("[data-opt]").forEach(function (el) {
    var key = el.getAttribute("data-opt"), v = S[key];
    if (v) el.innerHTML = esc(opt[key] ? opt[key](v) : v) + (el.getAttribute("data-note") ? "<small>" + esc(el.getAttribute("data-note")) + "</small>" : "");
  });
  $$("[data-show-if]").forEach(function (el) { el.hidden = !S[el.getAttribute("data-show-if")]; });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  if (reduce) $$("video[autoplay]").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });

  /* a small "-sm" copy of each photo is optional: if it is missing, use the full-size one */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.getAttribute("data-full") && t.src.indexOf(t.getAttribute("data-full")) < 0) {
      var full = t.getAttribute("data-full"); t.removeAttribute("data-full"); t.src = full;
    }
  }, true);

  /* ---------- menu on small screens ---------- */
  var toggle = $(".nav-toggle"), nav = $("#nav");
  if (toggle && nav) toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* ---------- reveal on scroll ---------- */
  var rv = $$(".rv");
  if (reduce || !("IntersectionObserver" in window)) rv.forEach(function (el) { el.classList.add("in"); });
  else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* ---------- chart / stitches slider ---------- */
  $$("[data-compare]").forEach(function (fig) {
    var input = $("input", fig), touched = false;
    var set = function (v) { fig.style.setProperty("--pos", v + "%"); };
    input.addEventListener("input", function () { touched = true; set(input.value); });
    set(input.value);
    if (reduce || !("IntersectionObserver" in window)) return;
    var once = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      once.disconnect();
      var t0 = null, from = 50, keys = [[0, 50], [0.3, 20], [0.75, 82], [1, 50]], dur = 2600;
      var ease = function (p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; };
      (function tick(ts) {
        if (touched) return;
        if (t0 === null) t0 = ts || performance.now();
        var p = Math.min(1, ((ts || performance.now()) - t0) / dur), v = from;
        for (var i = 1; i < keys.length; i++) if (p <= keys[i][0]) {
          var a = keys[i - 1], b = keys[i]; v = a[1] + (b[1] - a[1]) * ease((p - a[0]) / (b[0] - a[0])); break;
        }
        input.value = v; set(v);
        if (p < 1) requestAnimationFrame(tick);
      })();
    }, { threshold: 0.55 });
    once.observe(fig);
  });

  /* ---------- gallery ---------- */
  var TYPES = { thread: "Thread", clay: "Clay", paint: "Paint", film: "Film" };
  var img = function (key, small) { return "img/" + key + (small ? "-sm" : "") + ".jpg"; };
  function card(w) {
    var p = w.photos[0];
    return '<button class="card rv in" type="button" data-work="' + esc(w.id) + '">' +
      '<span class="card-pic"><img loading="lazy" src="' + img(p[0], true) + '" data-full="' + img(p[0]) + '" alt="' + esc(p[1]) + '">' +
      (w.photos.length > 1 ? '<span class="count">' + w.photos.length + " photos</span>" : "") +
      (sale(w) ? '<span class="tag ' + sale(w) + '">' + SALE[sale(w)] + (sale(w) === "yes" && w.price ? " · " + esc(w.price) : "") + "</span>" : "") + "</span>" +
      '<span class="card-meta"><b>' + esc(w.title) + "</b><span>" + esc(TYPES[w.type] || "") + " · " + esc(w.year) + "</span></span>" +
      '<span class="card-sub">' + esc(w.medium) + "</span></button>";
  }
  var lb = null, cur = null, idx = 0;
  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement("dialog");
    lb.className = "lightbox";
    lb.innerHTML = '<button class="lb-close" type="button" aria-label="Close">✕</button><div class="lb">' +
      '<div class="lb-stage"><img alt=""><button class="lb-nav lb-prev" type="button" aria-label="Previous photo">←</button>' +
      '<button class="lb-nav lb-next" type="button" aria-label="Next photo">→</button></div><div class="lb-info"></div></div>';
    document.body.appendChild(lb);
    $(".lb-close", lb).addEventListener("click", function () { lb.close(); });
    $(".lb-prev", lb).addEventListener("click", function () { show(idx - 1); });
    $(".lb-next", lb).addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    return lb;
  }
  function show(i) {
    var n = cur.photos.length; idx = (i + n) % n;
    var p = cur.photos[idx], im = $(".lb-stage img", lb);
    im.src = img(p[0]); im.alt = p[1];
    $$(".lb-thumbs button", lb).forEach(function (b, k) { b.setAttribute("aria-current", k === idx ? "true" : "false"); });
    $$(".lb-nav", lb).forEach(function (b) { b.hidden = n < 2; });
  }
  function openWork(id) {
    cur = WORKS.filter(function (w) { return w.id === id; })[0]; if (!cur) return;
    ensureLightbox();
    var rows = [["Medium", cur.medium], ["How", cur.how], ["Size", cur.size], ["Note", cur.note]].filter(function (r) { return r[1]; });
    var s = sale(cur), box = "", ask;
    if (s === "yes") box = '<div class="lb-sale"><p class="kicker"><span class="dot"></span>For sale</p><p class="lb-price">' +
      (cur.price ? esc(cur.price) : "Message for the price") + "</p>" + (S.delivery ? "<p>" + esc(S.delivery) + "</p>" : "") +
      "<p>One of one. Ask first, in case it has just found a home.</p></div>";
    else if (s === "order") box = '<div class="lb-sale"><p class="kicker"><span class="dot"></span>Made to order</p>' +
      "<p>Blankets are made one at a time, from your photo or your idea.</p></div>";
    else if (s === "sold") box = '<div class="lb-sale"><p class="kicker">Sold</p><p>This piece has gone to a new home.</p></div>';
    var msg = "Hi " + S.name.split(" ")[0] + '! Is "' + cur.title + '" still available? I would like to buy it.';
    if (s === "yes") ask = '<button class="btn btn-sm" type="button" id="lb-buy">Ask to buy on Instagram</button>' +
      (S.email ? '<a class="btn btn-sm btn-ink" id="lb-mail" href="mailto:' + esc(S.email) + "?subject=" + encodeURIComponent(cur.title) +
        "&amp;body=" + encodeURIComponent(msg) + '">Ask by email</a>' : "");
    else if (cur.type === "thread") ask = '<a class="btn btn-sm" href="commissions.html#request">Ask for one like this</a>';
    else ask = '<a class="btn btn-sm" href="' + dmUrl(S.instagram) + '" target="_blank" rel="noopener">Ask about this piece</a>';
    $(".lb-info", lb).innerHTML = '<p class="kicker">' + esc(TYPES[cur.type] || "") + " · " + esc(cur.year) + "</p><h2>" + esc(cur.title) + "</h2>" + box +
      (cur.words ? "<blockquote>“" + esc(cur.words) + "”<cite>" + esc(S.name) + ", from the original post</cite></blockquote>" : "") +
      "<dl>" + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (cur.photos.length > 1 ? '<div class="lb-thumbs">' + cur.photos.map(function (p, k) {
        return '<button type="button" data-k="' + k + '" aria-label="Photo ' + (k + 1) + '"><img src="' + img(p[0], true) + '" data-full="' + img(p[0]) + '" alt=""></button>';
      }).join("") + "</div>" : "") +
      '<div class="lb-ask"><div class="cta-row">' + ask + '</div><p class="toast" id="lb-toast" role="status"></p></div>';
    var buy = $("#lb-buy", lb);
    if (buy) {
      buy.setAttribute("data-msg", msg);
      buy.addEventListener("click", function () {
        var toast = $("#lb-toast", lb);
        copyText(msg).then(function () { toast.textContent = "Copied. Instagram is opening: paste the message there."; },
                           function () { toast.textContent = "Instagram is opening. Say which piece you would like."; });
        window.open(dmUrl(S.instagram), "_blank", "noopener");
      });
    }
    $$(".lb-thumbs button", lb).forEach(function (b) { b.addEventListener("click", function () { show(+b.getAttribute("data-k")); }); });
    show(0);
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-work]");
    if (b) openWork(b.getAttribute("data-work"));
  });

  var gallery = $("#gallery");
  if (gallery) {
    var chips = $("#chips"), present = ["thread", "clay", "paint", "film"].filter(function (t) { return WORKS.some(function (w) { return w.type === t; }); });
    var list = [["all", "All"]].concat(present.map(function (t) { return [t, TYPES[t]]; })).concat(hasSale ? [["for-sale", "For sale"]] : []);
    var read = function () {
      var a = (location.hash || "").replace("#", "");
      return list.some(function (c) { return c[0] === a; }) ? a : "all";
    };
    var active = read();
    var draw = function () {
      gallery.innerHTML = WORKS.filter(function (w) {
        return active === "all" || (active === "for-sale" ? sale(w) === "yes" : w.type === active);
      }).map(card).join("");
      $$(".chip", chips).forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-t") === active ? "true" : "false"); });
    };
    chips.innerHTML = list.map(function (c) {
      return '<button class="chip" type="button" data-t="' + c[0] + '">' + c[1] + "</button>";
    }).join("");
    window.addEventListener("hashchange", function () { active = read(); draw(); });
    chips.addEventListener("click", function (e) {
      var c = e.target.closest(".chip"); if (!c) return;
      active = c.getAttribute("data-t"); history.replaceState(null, "", active === "all" ? location.pathname : "#" + active); draw();
    });
    draw();
  }
  $$("[data-works]").forEach(function (el) {          /* small rows of cards on other pages */
    var types = el.getAttribute("data-works").split(","), max = +(el.getAttribute("data-max") || 6);
    el.innerHTML = WORKS.filter(function (w) { return types.indexOf(w.type) >= 0; }).slice(0, max).map(card).join("");
  });

  /* ---------- the request form: writes a message, sends nothing ---------- */
  var form = $("#request-form");
  if (form) {
    var out = $("#request-text"), toast = $("#request-toast");
    var val = function (n) { var f = form.elements[n]; return f ? String(f.value || "").trim() : ""; };
    var build = function () {
      var lines = ["Hi " + S.name.split(" ")[0] + "! I'd like to ask about a custom blanket.", ""];
      var add = function (label, v) { if (v) lines.push(label + ": " + v); };
      add("Name", val("name")); add("Reach me at", val("reach")); add("I'm looking for", val("kind"));
      add("About it", val("about")); add("Size", val("size")); add("Colors", val("colors"));
      add("Needed by", val("date")); add("Pickup or shipping", val("where"));
      lines.push("", "I'll send my photos in this chat.");
      out.textContent = lines.join("\n");
    };
    form.addEventListener("input", build); build();
    var copy = function () { return copyText(out.textContent); };
    var say = function (m) { toast.textContent = m; };
    $("#request-copy").addEventListener("click", function () { copy().then(function () { say("Copied. Paste it wherever you like."); }); });
    $("#request-ig").addEventListener("click", function () {
      copy().then(function () { say("Copied. Instagram is opening: paste the message there and add your photos."); },
                  function () { say("Instagram is opening: copy the message above and paste it there."); });
      window.open(dmUrl(S.instagram), "_blank", "noopener");
    });
    var mail = $("#request-email");
    if (S.email) mail.addEventListener("click", function () {
      location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Custom blanket request") + "&body=" + encodeURIComponent(out.textContent);
    }); else mail.hidden = true;
  }
})();
