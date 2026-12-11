/* Property pop-up: image gallery + full property details. Opened by clicking a property card. */
(function () {
  let box, imgEl, countEl, thumbsEl, prevBtn, nextBtn, infoEl, closeBtn;
  let imgs = [], i = 0, lastFocus = null, startX = 0, title = "";

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function build() {
    box = document.createElement("div");
    box.className = "gal";
    box.hidden = true;
    box.innerHTML =
      '<div class="pm" role="dialog" aria-modal="true" aria-label="Property details">' +
      '<button class="pm-close" type="button" aria-label="Close">&times;</button>' +
      '<div class="pm-body">' +
      '<div class="pm-media">' +
      '<div class="gal-stage">' +
      '<button class="gal-nav gal-prev" type="button" aria-label="Previous photo">&#10094;</button>' +
      '<img class="gal-img" alt="">' +
      '<button class="gal-nav gal-next" type="button" aria-label="Next photo">&#10095;</button>' +
      '<span class="gal-count" aria-live="polite"></span></div>' +
      '<div class="gal-thumbs"></div></div>' +
      '<div class="pm-info"></div>' +
      '</div></div>';
    document.body.appendChild(box);

    imgEl = box.querySelector(".gal-img");
    countEl = box.querySelector(".gal-count");
    thumbsEl = box.querySelector(".gal-thumbs");
    prevBtn = box.querySelector(".gal-prev");
    nextBtn = box.querySelector(".gal-next");
    infoEl = box.querySelector(".pm-info");
    closeBtn = box.querySelector(".pm-close");

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));
    box.addEventListener("click", e => { if (e.target === box) close(); });

    const stage = box.querySelector(".gal-stage");
    stage.addEventListener("touchstart", e => { startX = e.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    });

    document.addEventListener("keydown", e => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "Tab") trap(e);
    });
  }

  function trap(e) {
    const f = [...box.querySelectorAll("button:not([hidden]), a[href]")];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function show(n) {
    i = (n + imgs.length) % imgs.length;
    imgEl.src = imgs[i];
    imgEl.alt = title + " photo " + (i + 1) + " of " + imgs.length;
    countEl.textContent = imgs.length > 1 ? (i + 1) + " / " + imgs.length : "";
    thumbsEl.querySelectorAll("button").forEach((b, k) => {
      const on = k === i;
      b.classList.toggle("on", on);
      b.setAttribute("aria-current", on ? "true" : "false");
      if (on) thumbsEl.scrollTo({ left: b.offsetLeft - (thumbsEl.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
    });
    [i - 1, i + 1].forEach(k => { new Image().src = imgs[(k + imgs.length) % imgs.length]; });
  }

  function go(d) { if (imgs.length > 1) show(i + d); }

  // Right-hand details panel, built from the optional fields in data.js
  function infoHTML(p) {
    const facts = p.details ? Object.entries(p.details) : [];
    const about = [].concat(p.about || p.description || []);
    const feats = p.features || [];
    const hasWa = typeof wa === "function" && typeof SITE !== "undefined";
    const msg = "Hello, I’m interested in: " + p.name + " (" + p.location + ")";
    let h = '<span class="pm-tag">' + esc(p.status) + "</span>" +
      '<h2 class="pm-title">' + esc(p.name) + "</h2>" +
      '<p class="pm-loc">' + esc(p.location) + "</p>" +
      '<p class="pm-price">' + esc(p.price) + "</p>";
    if (facts.length)
      h += '<dl class="pm-facts">' + facts.map(([k, v]) => "<div><dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd></div>").join("") + "</dl>";
    if (about.length)
      h += "<h3>About this property</h3>" + about.map(t => "<p>" + esc(t) + "</p>").join("");
    if (feats.length)
      h += "<h3>Features</h3><ul class=\"pm-feats\">" + feats.map(f => "<li>" + esc(f) + "</li>").join("") + "</ul>";
    if (hasWa)
      h += '<div class="pm-cta"><a class="btn" target="_blank" rel="noopener" href="' + wa(msg) + '">Inquire on WhatsApp</a>' +
        '<a class="btn line-g" href="tel:+' + esc(SITE.phone) + '">Call us</a></div>';
    return h;
  }

  function open(p, start) {
    if (!box) build();
    imgs = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
    title = p.name + ", " + p.location;
    infoEl.innerHTML = infoHTML(p);
    infoEl.scrollTop = 0;
    box.querySelector(".pm-body").scrollTop = 0;
    thumbsEl.innerHTML = imgs.map((src, k) =>
      '<button type="button" aria-label="Show photo ' + (k + 1) + '"><img src="' + esc(src) + '" alt=""></button>').join("");
    thumbsEl.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => show(k)));
    const multi = imgs.length > 1;
    prevBtn.hidden = nextBtn.hidden = thumbsEl.hidden = !multi;
    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.classList.add("gal-open");
    show(start || 0);
    closeBtn.focus();
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove("gal-open");
    imgEl.removeAttribute("src");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  window.openGallery = function (idx) {
    const p = PROPERTIES[idx];
    if (p) open(p, 0);
  };

  // Click (or Enter/Space) on a property card opens its pop-up; the Inquire link still goes to WhatsApp
  function fromEvent(e) {
    if (e.target.closest("a")) return;
    const c = e.target.closest(".card[data-idx]");
    if (c) { e.preventDefault(); window.openGallery(+c.dataset.idx); }
  }
  document.addEventListener("click", fromEvent);
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".card[data-idx]")) fromEvent(e);
  });
})();