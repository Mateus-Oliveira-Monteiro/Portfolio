(function () {
  "use strict";
  var C = window.CONTENT;
  var UI = {
    en: {
      skip: "Skip to content", cv: "Résumé", cvLong: "Download résumé (PDF)", talk: "Let's talk", hello: "Hi, I'm", now: "Today",
      navAbout: "About", navExperience: "Experience", navInternational: "International", navProjects: "Projects",
      navCommunity: "Teaching & community", navCerts: "Certifications", navEducation: "Education & skills", navContact: "Contact", navShort: { navCommunity: "Teaching", navEducation: "Education", navInternational: "Abroad", navCerts: "Certs" },
      yearsOld: "years old", ageComment: "// years, live", current: "current",
      thenChip: "<b>2018 · OBR</b><br>Team leader at 13. Where it all began.",
      nowChip: "<b>Today</b><br>Full-stack developer, robotics coach and speaker.",
      contactTitle: "Let's build something.",
      contactSub: "Open to internships, junior roles and collaborations — in Brazil, Canada, Portugal or remote.",
      email: "Email", phone: "Phone", inProgress: "In progress", earned: "Earned · verify on Credly",
      hours: "h", reading: "Reading", updated: "Last updated", more: "More", watch: "Watch the video",
      cvError: "Could not generate the PDF. Please try again."
    },
    pt: {
      skip: "Pular para o conteúdo", cv: "Currículo", cvLong: "Baixar currículo (PDF)", talk: "Vamos conversar", hello: "Olá, eu sou", now: "Hoje",
      navAbout: "Sobre", navExperience: "Experiência", navInternational: "Internacional", navProjects: "Projetos",
      navCommunity: "Ensino e comunidade", navCerts: "Certificações", navEducation: "Formação e skills", navContact: "Contato", navShort: { navCommunity: "Ensino", navEducation: "Formação", navInternational: "Exterior", navCerts: "Certificações" },
      yearsOld: "anos", ageComment: "// anos, ao vivo", current: "atual",
      thenChip: "<b>2018 · OBR</b><br>Líder do time aos 13. Onde tudo começou.",
      nowChip: "<b>Hoje</b><br>Desenvolvedor full-stack, treinador de robótica e palestrante.",
      contactTitle: "Vamos construir algo.",
      contactSub: "Aberto a estágios, vagas júnior e colaborações, no Brasil, Canadá, Portugal ou remoto.",
      email: "E-mail", phone: "Telefone", inProgress: "Em andamento", earned: "Concluída · verificar no Credly",
      hours: "h", reading: "Leituras", updated: "Atualizado em", more: "Mais", watch: "Assistir ao vídeo",
      cvError: "Não foi possível gerar o PDF. Tente novamente."
    }
  };
  var LAST_UPDATED = "2026-12-16";
  var NAV = [["about", "navAbout"], ["experience", "navExperience"], ["international", "navInternational"], ["projects", "navProjects"], ["community", "navCommunity"], ["certifications", "navCerts"], ["education", "navEducation"], ["contact", "navContact"]];

  var lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
  if (lang !== "pt") lang = "en";

  function t(v) {
    if (v == null) return "";
    if (typeof v === "string" || Array.isArray(v)) return v;
    return v[lang] != null ? v[lang] : v.en;
  }
  function u(k) { return UI[lang][k] || UI.en[k] || k; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function tags(list) { return '<div class="tags">' + list.map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("") + "</div>"; }
  // highlights numbers like 95%, 1,118, ~40 for a quick scan
  function emph(s) { return esc(s).replace(/(~?\d[\d.,]*(?:%|\+)|~\d[\d.,]*|\b\d{1,3}(?:[.,]\d{3})+\b)/g, "<strong>$1</strong>"); }

  /* ---------- age ---------- */
  function ageYears() {
    var b = new Date(C.profile.birthDate + "T00:00:00-03:00");
    return (Date.now() - b.getTime()) / (365.2425 * 864e5);
  }
  function ageInt() {
    var b = new Date(C.profile.birthDate + "T00:00:00"), n = new Date();
    var a = n.getFullYear() - b.getFullYear();
    if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--;
    return a;
  }
  window.PORTFOLIO_AGE = ageInt;
  function tickAge() { $("ageTicker").textContent = ageYears().toFixed(9); }

  /* ---------- gallery registry for the lightbox ---------- */
  var groups = {};
  function thumbBtns(groupId, list, cls) {
    groups[groupId] = list;
    return list.map(function (it, i) {
      var src = typeof it === "string" ? it : it.src;
      var cap = typeof it === "string" ? "" : t(it.caption);
      var pos = it.focus ? ' style="object-position:' + it.focus + '"' : "";
      return '<button type="button" data-g="' + groupId + '" data-i="' + i + '" aria-label="' + esc(cap || "Open image") + '"><img src="' + src + '" alt="' + esc(cap) + '" loading="lazy"' + pos + '>' + (cls === "cap" && cap ? "<span>" + esc(cap) + "</span>" : "") + "</button>";
    }).join("");
  }

  /* ---------- render ---------- */
  function render() {
    var P = C.profile;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = P.shortName + " · " + t(P.roles)[0];
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = u(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-lang]").forEach(function (el) { el.classList.toggle("on", el.getAttribute("data-lang") === lang); });

    $("nav").innerHTML = NAV.map(function (n) { var sh = UI[lang].navShort[n[1]]; return '<a href="#' + n[0] + '">' + esc(sh || u(n[1])) + "</a>"; }).join("");

    $("heroLocation").textContent = t(P.location) + " · " + ageInt() + " " + u("yearsOld");
    $("heroName").textContent = P.shortName;
    $("heroHeadline").textContent = t(P.headline);
    $("ageComment").textContent = u("ageComment");
    $("imgThen").src = P.photoThen; $("imgThen").alt = lang === "pt" ? "Mateus aos 13 anos segurando o robô da OBR 2018" : "Mateus at 13 holding his OBR 2018 robot";
    $("imgNow").src = P.photoNow; $("imgNow").alt = lang === "pt" ? "Mateus hoje" : "Mateus today";
    setEra(currentEra);
    startTyping();

    $("stats").innerHTML = C.stats.map(function (s) { return '<li class="reveal"><div class="v">' + esc(t(s.value)) + '</div><div class="l">' + esc(t(s.label)) + "</div></li>"; }).join("");

    $("aboutText").innerHTML = t(C.about.paragraphs).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("aboutPhoto").src = P.photoAbout; $("aboutPhoto").alt = P.name;
    $("roots").innerHTML = "<h4>" + esc(t(C.roots.title)) + "</h4><p>" + esc(t(C.roots.text)) + '</p><div class="thumbs">' + thumbBtns("roots", C.roots.images) + "</div>";
    $("timeline").innerHTML = C.timeline.map(function (e) { return '<li class="reveal' + (e.future ? " future" : "") + '"><div class="y">' + e.year + '</div><div class="t">' + esc(t(e.text)) + "</div></li>"; }).join("");

    $("xpList").innerHTML = C.experience.map(function (x) {
      var current = /present|atual/i.test(t(x.period));
      return '<article class="xp reveal"><div class="xp-meta"><div class="period">' + esc(t(x.period)) + '</div><div class="company">' + esc(x.company) + '</div><div class="place">' + esc(t(x.place)) + "</div>" + (current ? '<span class="now-badge">● ' + u("current") + "</span>" : "") +
        (x.logo ? '<div class="logo-plate' + (x.logoSquare ? " square" : "") + '"><img src="' + x.logo + '" alt="' + esc(x.logoLabel ? t(x.logoLabel) : x.company) + '" loading="lazy"></div>' + (x.logoLabel ? '<div class="logo-label">' + esc(t(x.logoLabel)) + "</div>" : "") : "") +
        '</div><div class="xp-body"><p class="role">' + esc(t(x.role)) + "</p>" + (t(x.about) ? '<p class="about">' + esc(t(x.about)) + "</p>" : "") +
        "<ul>" + t(x.highlights).map(function (h) { return "<li>" + emph(h) + "</li>"; }).join("") + "</ul>" +
        (x.link ? '<p><a class="ext" href="' + x.link.url + '" target="_blank" rel="noopener">' + esc(t(x.link.label)) + " ↗</a></p>" : "") + tags(x.stack) + "</div></article>";
    }).join("");

    var flags = ["CA", "PT"];
    $("intlGrid").innerHTML = C.international.map(function (it, i) {
      return '<article class="intl reveal"><div class="flag">' + flags[i] + " · " + esc(t(it.period)) + "</div><h3>" + esc(t(it.title)) + '</h3><p class="where">' + esc(t(it.where)) + "</p><p>" + esc(t(it.text)) + '</p><span class="badge">' + esc(t(it.badge)) + "</span></article>";
    }).join("");

    function linksHtml(p) {
      return p.links ? '<div class="p-links">' + p.links.map(function (l) { return '<a href="' + l.url + '" target="_blank" rel="noopener">' + esc(t(l.label)) + " ↗</a>"; }).join("") + "</div>" : "";
    }
    var feat = C.projects.filter(function (p) { return p.featured; });
    var rest = C.projects.filter(function (p) { return !p.featured; });
    $("projFeatured").innerHTML = feat.map(function (p, i) {
      var imgs = [p.image].concat(p.gallery || []);
      groups["pf" + i] = imgs;
      return '<article class="pf reveal"><button type="button" class="pf-media" data-g="pf' + i + '" data-i="0" aria-label="' + esc(t(p.name)) + '"><img src="' + p.image + '" alt="' + esc(t(p.name)) + '" loading="lazy"></button><div class="pf-body"><div class="p-top"><span>' + esc(t(p.tag)) + "</span>" + (p.year ? '<span class="yr">' + p.year + "</span>" : "") + "</div><h3>" + esc(t(p.name)) + "</h3><p>" + esc(t(p.text)) + "</p>" + tags(p.stack) + linksHtml(p) +
        (p.gallery ? '<div class="thumbs" style="margin-top:14px">' + thumbBtns("pfg" + i, imgs) + "</div>" : "") + "</div></article>";
    }).join("");
    $("projGrid").innerHTML = rest.map(function (p) {
      return '<article class="pc reveal"><div class="p-top"><span>' + esc(t(p.tag)) + "</span>" + (p.year ? '<span class="yr">' + p.year + "</span>" : "") + "</div><h3>" + esc(t(p.name)) + "</h3><p>" + esc(t(p.text)) + "</p>" + tags(p.stack) + linksHtml(p) + "</article>";
    }).join("");
    $("moreProjects").innerHTML = "→ " + esc(t(C.moreProjects.text)) + ' <a href="' + C.moreProjects.url + '" target="_blank" rel="noopener">Federal-Institute ↗</a>';

    $("commList").innerHTML = C.community.map(function (c, i) {
      var media = "";
      var cls = "cm reveal";
      if (c.images && c.images.length) { media = '<div class="mosaic">' + thumbBtns("cm" + i, c.images) + "</div>"; if (c.images.length > 1) cls += " wide"; }
      if (c.video) { media = '<video controls preload="none" playsinline poster="' + c.video.poster + '" src="' + c.video.src + '" aria-label="' + esc(t(c.title)) + '"></video>'; cls += " wide"; }
      var txt = '<div><div class="when">' + esc(t(c.period)) + "</div><h3>" + esc(t(c.title)) + "</h3><p>" + esc(t(c.text)) + "</p></div>";
      return '<article class="' + cls + '">' + txt + media + "</article>";
    }).join("");

    $("certGrid").innerHTML = C.certifications.map(function (c) {
      var done = c.status === "done";
      return '<a class="cert reveal ' + (done ? "done" : "progress") + '" href="' + P.links.credly + '" target="_blank" rel="noopener"><div class="seal"><img src="' + c.logo + '" alt="' + esc(c.issuer) + '"></div><h3>' + esc(c.name) + '</h3><div class="iss">' + esc(c.issuer) + '</div><div class="st">' + (done ? "✓ " + u("earned") : "◌ " + u("inProgress")) + "</div></a>";
    }).join("");
    $("courses").innerHTML = C.courses.map(function (c) { return '<span class="course">' + esc(t(c.name)) + "<b>" + c.hours + u("hours") + "</b></span>"; }).join("");

    $("eduList").innerHTML = C.education.map(function (e, i) {
      return '<li class="reveal' + (e.future ? " future" : "") + '"><div class="per">' + esc(t(e.period)) + "</div><h3>" + esc(t(e.degree)) + '</h3><div class="sch">' + esc(e.school) + "</div>" + (e.note ? '<div class="note">' + esc(t(e.note)) + "</div>" : "") + (e.images ? '<div class="thumbs">' + thumbBtns("edu" + i, e.images) + "</div>" : "") + "</li>";
    }).join("");
    $("skills").innerHTML = C.skills.map(function (s) { return '<div class="sk reveal"><h4>' + esc(t(s.group)) + "</h4>" + tags(s.items) + "</div>"; }).join("");
    $("langs").innerHTML = C.languages.map(function (l) { return '<div class="lang">' + esc(t(l.name)) + "<span>" + esc(t(l.level)) + "</span></div>"; }).join("");

    var PS = C.personal;
    $("personalTitle").textContent = t(PS.title);
    $("personalIntro").textContent = t(PS.intro);
    $("personalGallery").innerHTML = thumbBtns("personal", PS.gallery, "cap");
    $("books").innerHTML = "<b>" + esc(t(PS.reading)) + ":</b> " + PS.books.map(esc).join(" · ");

    var ic = {
      mail: '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      li: '<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z"/></svg>',
      gh: '<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.3-1.69-1.3-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
      ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2"/></svg>',
      cr: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 14l-1.5 8 5-3 5 3-1.5-8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      ph: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>'
    };
    $("contactLinks").innerHTML =
      '<a class="cl" href="mailto:' + P.email + '">' + ic.mail + "<span>" + P.email + "<small>" + u("email") + "</small></span></a>" +
      '<a class="cl" href="' + P.links.linkedin + '" target="_blank" rel="noopener">' + ic.li + "<span>LinkedIn<small>mateus-oliveira-monteiro</small></span></a>" +
      '<a class="cl" href="' + P.links.github + '" target="_blank" rel="noopener">' + ic.gh + "<span>GitHub<small>Mateus-Oliveira-Monteiro</small></span></a>" +
      '<a class="cl" href="' + P.links.credly + '" target="_blank" rel="noopener">' + ic.cr + "<span>Credly<small>" + (lang === "pt" ? "Certificações" : "Certifications") + "</small></span></a>" +
      '<a class="cl" href="' + P.links.instagram + '" target="_blank" rel="noopener">' + ic.ig + "<span>Instagram<small>@mateusomont</small></span></a>" +
      '<a class="cl" href="tel:+5519984605656">' + ic.ph + "<span>" + P.phone + "<small>" + esc(t(P.phoneNote)) + "</small></span></a>";

    $("year").textContent = new Date().getFullYear();
    var d = new Date(LAST_UPDATED + "T12:00:00");
    $("updated").textContent = u("updated") + " " + d.toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", { year: "numeric", month: "short", day: "numeric" });

    observeReveal();
    observeNav();
  }

  /* ---------- typing roles ---------- */
  var typeTimer = null;
  function startTyping() {
    clearTimeout(typeTimer);
    var el = $("heroRoles"), roles = t(C.profile.roles), ri = 0, ci = 0, del = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = roles.join(" · "); return; }
    (function step() {
      var r = roles[ri];
      ci += del ? -1 : 1;
      el.innerHTML = "&gt; " + esc(r.slice(0, ci)) + '<span class="cursor"></span>';
      var wait = del ? 28 : 55;
      if (!del && ci === r.length) { del = true; wait = 1800; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; wait = 300; }
      typeTimer = setTimeout(step, wait);
    })();
  }

  /* ---------- then / now ---------- */
  var currentEra = "then", eraAuto = null;
  function startEraLoop() {
    clearInterval(eraAuto);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    eraAuto = setInterval(function () { setEra(currentEra === "then" ? "now" : "then"); }, 5000);
  }
  function setEra(e) {
    currentEra = e;
    $("heroVisual").setAttribute("data-era", e);
    $("eraChip").innerHTML = u(e === "then" ? "thenChip" : "nowChip");
    document.querySelectorAll(".era-btn").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-era") === e); b.setAttribute("aria-pressed", b.getAttribute("data-era") === e); });
  }

  /* ---------- reveal + nav ---------- */
  var revealObs = "IntersectionObserver" in window ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observeReveal() {
    document.querySelectorAll(".reveal:not(.in)").forEach(function (el) { if (revealObs) revealObs.observe(el); else el.classList.add("in"); });
  }
  var navObs = null;
  function observeNav() {
    if (!("IntersectionObserver" in window)) return;
    if (navObs) navObs.disconnect();
    navObs = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) document.querySelectorAll(".nav a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach(function (n) { var s = $(n[0]); if (s) navObs.observe(s); });
  }

  /* ---------- lightbox ---------- */
  var lb = $("lightbox"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector(".lb-cap"), lbG = null, lbI = 0, lastFocus = null;
  function lbShow() {
    var it = groups[lbG][lbI];
    lbImg.src = typeof it === "string" ? it : it.src;
    var cap = typeof it === "string" ? "" : t(it.caption);
    lbImg.alt = cap; lbCap.textContent = cap + (groups[lbG].length > 1 ? "  " + (lbI + 1) + "/" + groups[lbG].length : "");
    lb.querySelectorAll(".lb-nav").forEach(function (b) { b.style.display = groups[lbG].length > 1 ? "" : "none"; });
  }
  function lbOpen(g, i) { lbG = g; lbI = i; lastFocus = document.activeElement; lbShow(); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus(); }
  function lbClose() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  function lbStep(d) { var n = groups[lbG].length; lbI = (lbI + d + n) % n; lbShow(); }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var g = e.target.closest("[data-g]");
    if (g) { lbOpen(g.getAttribute("data-g"), +g.getAttribute("data-i")); return; }
    var cv = e.target.closest("[data-cv]");
    if (cv) {
      document.querySelectorAll("[data-cv]").forEach(function (b) { b.classList.add("loading"); });
      setTimeout(function () {
        try { window.buildCV(lang); } catch (err) { console.error(err); alert(u("cvError")); }
        document.querySelectorAll("[data-cv]").forEach(function (b) { b.classList.remove("loading"); });
      }, 30);
      return;
    }
    var era = e.target.closest(".era-btn");
    if (era) { setEra(era.getAttribute("data-era")); startEraLoop(); return; }
    if (e.target.closest(".nav a")) { $("nav").classList.remove("open"); $("menuBtn").setAttribute("aria-expanded", "false"); }
  });
  lb.addEventListener("click", function (e) {
    if (e.target.closest(".lb-close") || e.target === lb) lbClose();
    else if (e.target.closest(".lb-prev")) lbStep(-1);
    else if (e.target.closest(".lb-next")) lbStep(1);
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbStep(-1);
    if (e.key === "ArrowRight") lbStep(1);
  });
  $("langBtn").addEventListener("click", function () {
    lang = lang === "en" ? "pt" : "en";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });
  $("themeBtn").addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", cur);
    try { localStorage.setItem("theme", cur); } catch (e) {}
  });
  $("menuBtn").addEventListener("click", function () {
    var open = $("nav").classList.toggle("open");
    this.setAttribute("aria-expanded", open);
  });
  window.addEventListener("scroll", function () { $("topbar").classList.toggle("scrolled", window.scrollY > 10); }, { passive: true });

  // subtle parallax on the hero visual
  var hv = $("heroVisual");
  if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hv.addEventListener("mousemove", function (e) {
      var r = hv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      hv.querySelectorAll(".hero-img").forEach(function (im) { im.style.translate = (x * 14) + "px " + (y * 10) + "px"; });
      hv.querySelector(".frame").style.translate = (x * -10) + "px " + (y * -8) + "px";
    });
    hv.addEventListener("mouseleave", function () { hv.querySelectorAll(".hero-img, .frame").forEach(function (el) { el.style.translate = ""; }); });
  }

  render();
  tickAge(); setInterval(tickAge, 60);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    startEraLoop();
  }
  window.PORTFOLIO_LANG = function () { return lang; };
})();
