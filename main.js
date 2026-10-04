/* Shared code for every page. Content comes from config.js (window.SITE). */
const S = window.SITE;
const PAGE = document.body.dataset.page;

const UI = {
  home:       { zh: "首页",     en: "Home" },
  about:      { zh: "关于我们", en: "About Us" },
  products:   { zh: "产品",     en: "Our Products" },
  membership: { zh: "会员",     en: "Membership" },
  food:       { zh: "餐饮",     en: "Food" },
  gallery:    { zh: "相册",     en: "Gallery" },
  directions: { zh: "导航",     en: "Directions" },
  call:       { zh: "致电",     en: "Call" },
  welcome:    { zh: "欢迎光临", en: "Welcome" },
  hours:      { zh: "营业时间", en: "Hours" },
  happyHour:  { zh: "欢乐时光", en: "Happy hour" },
  findUs:     { zh: "联系我们", en: "Find us" },
  address:    { zh: "地址",     en: "Address" },
  phone:      { zh: "电话",     en: "Phone" },
  wechat:     { zh: "微信",     en: "WeChat" },
  social:     { zh: "社交媒体", en: "Social" },
  certs:      { zh: "资质证书", en: "Certificates" },
  upgrades:   { zh: "会员晋级", en: "Upgrades" },
  terms:      { zh: "会员须知", en: "Member terms" },
  join:       { zh: "欢迎致电或添加微信办理会员。", en: "Call or message us on WeChat to join." },
  origMenu:   { zh: "查看原版菜单", en: "View original menu" },
  comingSoon: { zh: "敬请期待，产品页面正在筹备中。", en: "Coming soon. We're preparing this page." },
  soon:       { zh: "照片即将上传", en: "Photo coming soon" },
  close:      { zh: "关闭",     en: "Close" }
};
const PAGES = [
  ["home", "index.html"], ["about", "about.html"], ["products", "products.html"], ["membership", "membership.html"],
  ["food", "food.html"], ["gallery", "gallery.html"]
];

let lang = (() => {
  try { const saved = localStorage.getItem("lang"); if (saved === "zh" || saved === "en") return saved; } catch (e) {}
  return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
})();

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const t = v => v == null ? "" : (typeof v === "object" ? (v[lang] ?? v.en ?? v.zh ?? "") : String(v));
const T = v => esc(t(v));  // translated and escaped, for HTML templates
const mapsUrl = () => S.mapsUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(t(S.name) + " " + S.address);

/* ---------- Nav and footer ---------- */
function renderNav(){
  $("nav").innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html">${S.logo ? `<img src="${esc(S.logo)}" alt="${T(S.name)}">` : T(S.name)}</a>
      <nav class="links" aria-label="Main">
        ${PAGES.map(([k, href]) => `<a href="${href}"${k === PAGE ? ' aria-current="page"' : ""}>${T(UI[k])}</a>`).join("")}
      </nav>
      <button class="lang" id="lang-btn" type="button" aria-label="Switch language">${lang === "zh" ? "EN" : "中文"}</button>
      <button class="menu-btn" id="menu-btn" type="button" aria-label="Menu" aria-expanded="false">☰</button>
    </div>`;
  $("lang-btn").onclick = () => setLang(lang === "zh" ? "en" : "zh");
  $("menu-btn").onclick = () => {
    const open = $("nav").classList.toggle("open");
    $("menu-btn").setAttribute("aria-expanded", open);
  };
  $("foot").innerHTML = `<div class="wrap">© ${new Date().getFullYear()} ${T(S.name)} · ${esc(S.address)} · ${esc(S.phone)}</div>`;
}

function setLang(l){
  lang = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  render();
}

/* ---------- Lightbox ---------- */
let lb = { list: [], i: 0 };
function openLightbox(list, i){
  lb = { list, i };
  let box = $("lightbox");
  if (!box){
    box = document.createElement("div");
    box.id = "lightbox"; box.className = "lightbox";
    box.innerHTML = `<img alt=""><button class="x" type="button">×</button>
      <button class="nav-btn prev" type="button" aria-label="Previous">‹</button>
      <button class="nav-btn next" type="button" aria-label="Next">›</button>`;
    document.body.appendChild(box);
    box.onclick = e => { if (e.target === box) closeLightbox(); };
    box.querySelector(".x").onclick = closeLightbox;
    box.querySelector(".prev").onclick = () => stepLightbox(-1);
    box.querySelector(".next").onclick = () => stepLightbox(1);
    document.addEventListener("keydown", e => {
      if ($("lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }
  box.hidden = false;
  box.querySelector(".x").setAttribute("aria-label", t(UI.close));
  box.querySelectorAll(".nav-btn").forEach(b => b.hidden = list.length < 2);
  showLightbox();
}
function showLightbox(){ $("lightbox").querySelector("img").src = lb.list[lb.i]; }
function stepLightbox(d){ lb.i = (lb.i + d + lb.list.length) % lb.list.length; showLightbox(); }
function closeLightbox(){ $("lightbox").hidden = true; }

/* Grid of zoomable images. items: [{src, caption}] */
function tiles(items, extraClass = ""){
  if (!items.length) return `<div class="tiles">${Array(6).fill(`<div class="tile empty">${T(UI.soon)}</div>`).join("")}</div>`;
  const srcs = JSON.stringify(items.map(p => p.src)).replace(/"/g, "&quot;");
  return `<div class="tiles ${extraClass}">${items.map((p, i) => `
    <figure class="tile ${extraClass}">
      <button type="button" onclick="openLightbox(${srcs}, ${i})"><img src="${esc(p.src)}" alt="${T(p.caption) || T(S.name)}" loading="lazy"></button>
      ${t(p.caption) ? `<figcaption>${T(p.caption)}</figcaption>` : ""}
    </figure>`).join("")}</div>`;
}

/* Crown icon for membership tiers */
/* Dark crowns get a light outline so they stay visible on the dark cards */
const isDark = hex => { const n = parseInt(String(hex).slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 60; };
const crown = color => `<svg class="crown" viewBox="-2 -2 122 86" aria-hidden="true" fill="${esc(color)}"${isDark(color) ? ' stroke="#d9dde3" stroke-width="1.6" stroke-linejoin="round"' : ""}>
  <path d="M21 67C18 55 13 44 7 35L12 33Q20 45 29 42L31 31H35L38 42Q48 42 55.5 25H62.5Q70 42 80 42L83 31H87L89 42Q98 45 106 33L111 35C105 44 100 55 97 67Z"/>
  <path d="M21 69.5Q59 67.5 97 69.5V77Q59 75 21 77Z"/>
  <circle cx="8" cy="30" r="6.5"/><circle cx="33" cy="27" r="4.5"/><circle cx="59" cy="17" r="8.5"/>
  <circle cx="85" cy="27" r="4.5"/><circle cx="110" cy="30" r="6.5"/></svg>`;

/* ---------- Pages ---------- */
function pageHead(key){ return `<header class="page-head"><div class="wrap"><span class="eyebrow">JOY BILLIARDS</span><h1>${T(UI[key])}</h1></div></header>`; }

const RENDER = {
  home(){
    const socials = (S.socials || []).filter(s => s.url);
    return `
    <header class="hero" style="background-image:url('${esc(S.heroImage)}')">
      <div class="wrap">
        <div>
          <span class="eyebrow">${T(S.city)}</span>
          <h1>${T(S.name)}</h1>
          <p>${T(S.tagline)}</p>
          <div class="btns">
            <a class="btn primary" href="${esc(mapsUrl())}" target="_blank" rel="noopener">${T(UI.directions)}</a>
            <a class="btn ghost" href="tel:${esc(S.phoneRaw)}">${T(UI.call)}</a>
          </div>
        </div>
        ${S.heroArt ? `<img class="hero-art" src="${esc(S.heroArt)}" alt="JOY BILLIARDS logo">` : ""}
      </div>
    </header>
    <section><div class="wrap">
      <h2>${T(UI.welcome)}</h2>
      <p class="lead">${T(S.intro)}</p>
    </div></section>
    <section style="padding-top:0"><div class="wrap grid2">
      <div class="card">
        <h2>${T(UI.hours)}</h2>
        <ul class="hours">${S.hours.map(h => `<li><span>${T(h.day)}</span><span>${T(h.time)}</span></li>`).join("")}</ul>
        ${S.happyHour ? `<p class="happy"><b>${T(UI.happyHour)}</b><span><span class="d">${T(S.happyHour.day)}</span><span class="t">${T(S.happyHour.time)}</span></span></p>` : ""}
      </div>
      <div class="card contact">
        <h2 style="margin-bottom:4px">${T(UI.findUs)}</h2>
        <div class="row"><span class="k">${T(UI.address)}</span><span class="v"><a href="${esc(mapsUrl())}" target="_blank" rel="noopener">${esc(S.address)}</a></span></div>
        <div class="row"><span class="k">${T(UI.phone)}</span><span class="v"><a href="tel:${esc(S.phoneRaw)}">${esc(S.phone)}</a></span></div>
        ${S.wechat && S.wechat.id ? `<div class="row"><span class="k">${T(UI.wechat)}</span><span class="v">${esc(S.wechat.id)}
          ${S.wechat.qr ? `<img class="qr" src="${esc(S.wechat.qr)}" alt="WeChat QR code" onerror="this.hidden=true">` : ""}</span></div>` : ""}
        ${socials.length ? `<div class="row"><span class="k">${T(UI.social)}</span><span class="v socials">
          ${socials.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${T(s.label)}</a>`).join("")}</span></div>` : ""}
      </div>
    </div></section>`;
  },

  about(){
    const certs = (S.about.certs || []).map(c => ({ src: c.img, caption: c.title }));
    return pageHead("about") + `
    <section><div class="wrap">
      ${t(S.about.slogan) ? `<p class="slogan">${T(S.about.slogan)}</p>` : ""}
      <p class="lead">${T(S.about.text)}</p>
    </div></section>
    <section style="padding-top:0"><div class="wrap">
      <h2>${T(UI.certs)}</h2>
      ${tiles(certs, "cert")}
    </div></section>`;
  },

  products(){
    return pageHead("products") + `
    <section><div class="wrap"><p class="lead">${T(UI.comingSoon)}</p></div></section>`;
  },

  membership(){
    const M = S.membership;
    return pageHead("membership") + `
    <section><div class="wrap">
      <div class="tiers">${M.tiers.map(m => `
        <div class="tier" style="--tier:${isDark(m.color || "#d9b25f") ? "#e6e8eb" : esc(m.color || "#d9b25f")}">
          <div class="tier-head">
            ${crown(m.color || "#d9b25f")}
            ${m.label
              ? `<div class="tier-label"><span>${T(m.label)}</span></div>`
              : `<h3>${T(m.name)}</h3>`}
            ${t(m.price) ? `<div class="fee">${T(m.price)}</div>` : ""}
          </div>
          <ul>${(m.perks || []).map(p => `<li>${T(p)}</li>`).join("")}</ul>
          ${t(m.note) ? `<p class="tier-note">${T(m.note)}</p>` : ""}
        </div>`).join("")}
      </div>
      <p class="note">${T(UI.join)} <a href="tel:${esc(S.phoneRaw)}">${esc(S.phone)}</a>${S.wechat && S.wechat.id ? ` · ${T(UI.wechat)}: ${esc(S.wechat.id)}` : ""}</p>
    </div></section>
    ${(M.upgrades || []).length ? `<section style="padding-top:0"><div class="wrap">
      <h2>${T(UI.upgrades)}</h2>
      <div class="grid2">${M.upgrades.map(u => `
        <div class="card"><h3>${T(u.title)}</h3><ul class="plain">${u.rules.map(r => `<li>${T(r)}</li>`).join("")}</ul></div>`).join("")}
      </div>
    </div></section>` : ""}
    ${(M.terms || []).length ? `<section style="padding-top:0"><div class="wrap">
      <h2>${T(UI.terms)}</h2>
      <ol class="terms">${M.terms.map(x => `<li>${T(x)}</li>`).join("")}</ol>
    </div></section>` : ""}`;
  },

  food(){
    const menus = S.menuImages || [];
    return pageHead("food") + `
    <section><div class="wrap">
      ${(S.foodPhotos || []).length ? `<div class="food-photos">${tiles(S.foodPhotos.map(src => ({ src })), "tall food")}</div>` : ""}
      <div class="chips">${S.food.map((c, i) => `<a href="#cat-${i}">${T(c.category)}</a>`).join("")}</div>
      ${S.food.map((c, i) => `
        <div class="menu-cat" id="cat-${i}">
          <h2>${T(c.category)}${t(c.note) ? ` <small class="cat-note">${T(c.note)}</small>` : ""}</h2>
          <div class="items">${c.items.map(it => `
            <div class="item">
              ${it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy">` : ""}
              <div class="txt"><b>${T(it.name)}</b>${t(it.desc) ? `<div class="desc">${T(it.desc)}</div>` : ""}</div>
              <div class="price">${T(it.price)}</div>
            </div>`).join("")}
          </div>
        </div>`).join("")}
      ${t(S.foodNote) ? `<p class="note">${T(S.foodNote)}</p>` : ""}
      ${menus.length ? `<p class="note"><button class="linkish" type="button" onclick='openLightbox(${esc(JSON.stringify(menus))}, 0)'>${T(UI.origMenu)}</button></p>` : ""}
    </div></section>`;
  },

  gallery(){
    const items = S.gallery || [];
    const groups = [];
    items.forEach(p => {
      const key = t(p.group);
      let g = groups.find(g => g.key === key);
      if (!g) groups.push(g = { key, items: [] });
      g.items.push(p);
    });
    return pageHead("gallery") + `
    <section><div class="wrap">
      ${groups.length
        ? groups.map(g => `<div class="group">${g.key ? `<h2>${esc(g.key)}</h2>` : ""}${tiles(g.items, g.items[0].tall ? "tall" : "")}</div>`).join("")
        : tiles([])}
    </div></section>`;
  }
};

function addJsonLd(){
  if (PAGE !== "home" || $("ld")) return;
  const s = document.createElement("script");
  s.type = "application/ld+json"; s.id = "ld";
  s.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "EntertainmentBusiness",
    name: S.name.en, description: S.tagline.en, telephone: S.phoneRaw, address: S.address,
    url: location.href, hasMap: mapsUrl(),
    openingHours: ["Mo-Th 13:00-01:00", "Fr-Sa 13:00-03:00", "Su 13:00-02:00"],
    sameAs: (S.socials || []).map(x => x.url).filter(Boolean)
  });
  document.head.appendChild(s);
}

function render(){
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = PAGE === "home"
    ? `${t(S.name)} | ${t(S.city)}`
    : `${t(UI[PAGE])} | ${t(S.name)}`;
  renderNav();
  $("main").innerHTML = RENDER[PAGE]();
}

render();
addJsonLd();
