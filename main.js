const wa = (msg) => "https://wa.me/" + SITE.phone + "?text=" + encodeURIComponent(msg);

function card(p) {
  const n = (p.images && p.images.length) || 1;
  return `<article class="card" data-idx="${PROPERTIES.indexOf(p)}" tabindex="0" role="button" aria-label="View details and photos of ${p.name}, ${p.location}"><div class="im"><img src="${p.image}" alt="${p.name}, ${p.location}" loading="lazy"><span class="tag">${p.status}</span><span class="ph">&#128247; ${n} ${n === 1 ? "photo" : "photos"}</span></div>
  <div class="cb"><h3>${p.name}</h3><p class="loc">${p.location}</p><p>${p.description}</p>
  <div class="pr"><strong>${p.price}</strong><a class="lk" target="_blank" rel="noopener" href="${wa("Hello, I’m interested in: " + p.name + " (" + p.location + ")")}">Inquire</a></div></div></article>`;
}

// Mobile menu
const mb = document.getElementById("menuBtn"), nav = document.getElementById("nav");
if (mb) mb.addEventListener("click", () => mb.setAttribute("aria-expanded", nav.classList.toggle("open")));

// Navbar: hide when scrolling down, show again when scrolling up or at the top
const siteHeader = document.querySelector(".site-header");
if (siteHeader) {
  let lastY = window.scrollY, ticking = false;
  const onScroll = () => {
    const y = Math.max(window.scrollY, 0), diff = y - lastY;
    const menuOpen = nav && nav.classList.contains("open");
    if (y < 80 || menuOpen) {
      siteHeader.classList.remove("nav-hidden");
    } else if (diff > 6) {
      siteHeader.classList.add("nav-hidden");
    } else if (diff < -6) {
      siteHeader.classList.remove("nav-hidden");
    }
    if (Math.abs(diff) > 6) lastY = y;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  // keep the bar visible while keyboard users tab through the menu
  siteHeader.addEventListener("focusin", () => siteHeader.classList.remove("nav-hidden"));
}

// WhatsApp links and contact details
document.querySelectorAll("[data-wa]").forEach(a => a.href = wa(a.dataset.wa));
document.querySelectorAll("[data-tel]").forEach(a => a.href = "tel:+" + SITE.phone);
document.querySelectorAll("[data-site]").forEach(el => el.textContent = SITE[el.dataset.site]);

// Featured properties (home)
const featured = document.getElementById("featured");
if (featured) featured.innerHTML = PROPERTIES.slice(0, 3).map(card).join("");

// Properties page with filters
const plist = document.getElementById("plist");
if (plist) {
  const PAGE_SIZE = 6; // properties shown per page: change this number to show more or fewer
  const ft = document.getElementById("ftype"), fl = document.getElementById("flocation"), count = document.getElementById("count"), pager = document.getElementById("pager");
  let page = 1;

  // Read filters and page number from the address bar (e.g. properties.html?type=House&area=Karen&page=2)
  const readURL = () => {
    const q = new URLSearchParams(location.search);
    ft.value = q.get("type") || "All";
    fl.value = q.get("area") || "All";
    if (ft.selectedIndex < 0) ft.value = "All";
    if (fl.selectedIndex < 0) fl.value = "All";
    page = Math.max(1, parseInt(q.get("page"), 10) || 1);
  };

  // Build the address for a given page, keeping the current filters
  const urlFor = n => {
    const u = new URLSearchParams();
    if (ft.value !== "All") u.set("type", ft.value);
    if (fl.value !== "All") u.set("area", fl.value);
    if (n > 1) u.set("page", n);
    const s = u.toString();
    return location.pathname + (s ? "?" + s : "");
  };

  // Which page buttons to show: 1 ... 4 5 6 ... 20
  const pageItems = (cur, total) => {
    const nums = [...new Set([1, total, cur - 1, cur, cur + 1])].filter(n => n >= 1 && n <= total).sort((a, b) => a - b);
    const out = [];
    nums.forEach((n, k) => {
      const prev = nums[k - 1];
      if (k && n - prev === 2) out.push(prev + 1);
      else if (k && n - prev > 2) out.push("…");
      out.push(n);
    });
    return out;
  };

  const pagerHTML = (cur, total) => {
    if (total <= 1) return "";
    const link = (n, label, aria) => `<a class="pg" href="${urlFor(n)}" data-page="${n}" aria-label="${aria}">${label}</a>`;
    let h = cur > 1 ? link(cur - 1, "&lsaquo; Prev", "Previous page") : `<span class="pg off" aria-hidden="true">&lsaquo; Prev</span>`;
    pageItems(cur, total).forEach(n => {
      if (n === "…") h += `<span class="pg dots" aria-hidden="true">&hellip;</span>`;
      else if (n === cur) h += `<span class="pg on" aria-current="page" aria-label="Page ${n}, current page">${n}</span>`;
      else h += link(n, n, "Go to page " + n);
    });
    h += cur < total ? link(cur + 1, "Next &rsaquo;", "Next page") : `<span class="pg off" aria-hidden="true">Next &rsaquo;</span>`;
    return h;
  };

  // A property's area can be one place ("Karen") or several (["Karen", "Kerarapon Drive"])
  const inArea = (p, a) => [].concat(p.area || []).includes(a);

  const draw = scroll => {
    const list = PROPERTIES.filter(p => (ft.value === "All" || p.type === ft.value) && (fl.value === "All" || inArea(p, fl.value)));
    const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    page = Math.min(Math.max(page, 1), pages);
    const start = (page - 1) * PAGE_SIZE, shown = list.slice(start, start + PAGE_SIZE);
    plist.innerHTML = shown.length ? shown.map(card).join("") : "<p class='mut'>No properties match these filters yet. Try another type or location, or message us on WhatsApp.</p>";
    count.textContent = list.length
      ? "Showing " + (start + 1) + "–" + (start + shown.length) + " of " + list.length + " " + (list.length === 1 ? "property" : "properties")
      : "Showing 0 properties";
    if (pager) pager.innerHTML = pagerHTML(page, pages);
    if (scroll) document.querySelector(".filters").scrollIntoView();
  };

  // Changing a filter goes back to page 1
  const onFilter = () => { page = 1; history.replaceState(null, "", urlFor(1)); draw(false); };
  ft.addEventListener("change", onFilter); fl.addEventListener("change", onFilter);

  // Page buttons: no full reload, and the back button steps through pages
  if (pager) pager.addEventListener("click", e => {
    const a = e.target.closest("a[data-page]");
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    page = +a.dataset.page;
    history.pushState(null, "", urlFor(page));
    draw(true);
  });
  window.addEventListener("popstate", () => { readURL(); draw(false); });

  readURL();
  draw(false);
}

// Contact form opens WhatsApp with the message filled in
const cf = document.getElementById("contactForm");
if (cf) cf.addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value;
  window.open(wa("Hello, my name is " + v("cname") + " (" + v("cphone") + "). " + v("cmsg")), "_blank");
});

// Custom dropdowns for the properties filters.
// The real <select> stays hidden underneath, so filtering, the URL and pagination keep working.
(function () {
  const selects = document.querySelectorAll(".filters select");
  if (!selects.length) return;

  const backdrop = document.createElement("div");
  backdrop.className = "dd-backdrop";
  document.body.appendChild(backdrop);

  const dds = [];
  const closeAll = () => dds.forEach(d => d.close());
  backdrop.addEventListener("click", closeAll);
  document.addEventListener("click", e => { if (!e.target.closest(".dd")) closeAll(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
  window.addEventListener("popstate", () => dds.forEach(d => d.sync()));

  selects.forEach(sel => {
    const wrap = sel.parentElement;
    const lab = wrap.querySelector("label");
    const title = lab ? lab.textContent : "Choose";
    if (lab) lab.id = sel.id + "-label";

    wrap.classList.add("dd");
    sel.classList.add("dd-native");
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dd-btn";
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    if (lab) btn.setAttribute("aria-labelledby", lab.id);
    const val = document.createElement("span");
    val.className = "dd-val";
    btn.appendChild(val);

    const panel = document.createElement("div");
    panel.className = "dd-panel";
    panel.hidden = true;
    const head = document.createElement("div");
    head.className = "dd-head";
    head.textContent = title;
    const list = document.createElement("ul");
    list.className = "dd-list";
    list.setAttribute("role", "listbox");
    Array.from(sel.options).forEach(o => {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.tabIndex = -1;
      li.dataset.value = o.value;
      li.textContent = o.text;
      list.appendChild(li);
    });
    panel.append(head, list);
    wrap.append(btn, panel);

    const sync = () => {
      const o = sel.options[sel.selectedIndex];
      val.textContent = o ? o.text : "All";
      wrap.classList.toggle("set", sel.value !== "All");
      list.querySelectorAll("li").forEach(li => li.setAttribute("aria-selected", li.dataset.value === sel.value));
    };

    const close = () => {
      panel.hidden = true;
      wrap.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      backdrop.classList.remove("show");
    };

    const open = () => {
      closeAll();
      panel.hidden = false;
      wrap.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      backdrop.classList.add("show");
      (list.querySelector('[aria-selected="true"]') || list.firstElementChild).focus();
    };

    const choose = v => {
      if (sel.value !== v) {
        sel.value = v;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      sync();
      close();
      btn.focus();
    };

    btn.addEventListener("click", () => wrap.classList.contains("open") ? close() : open());
    btn.addEventListener("keydown", e => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
    });
    if (lab) lab.addEventListener("click", e => { e.preventDefault(); btn.focus(); });

    list.addEventListener("click", e => {
      const li = e.target.closest("li");
      if (li) choose(li.dataset.value);
    });
    list.addEventListener("keydown", e => {
      const items = Array.from(list.children), i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[Math.min(i + 1, items.length - 1)].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); items[Math.max(i - 1, 0)].focus(); }
      else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
      else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (i >= 0) choose(items[i].dataset.value); }
      else if (e.key === "Tab") close();
    });

    dds.push({ close, sync });
    sync();
  });
})();