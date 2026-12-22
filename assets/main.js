/* kazarian&co — site script */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* Where form requests go. Replace with the agency's real address */
  var CONTACT_EMAIL = "hello@kazarian.co";

  /* Gallery arrows are built before the language snapshot below,
     so their labels switch with the rest of the page */
  var ARROW_PREV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  var ARROW_NEXT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  var viewerEl = document.getElementById("viewer");
  document.querySelectorAll(".gallery").forEach(function (g) {
    var count = g.querySelectorAll(".slide").length;
    if (count < 2) { g.classList.add("is-single"); return; }
    var nav = document.createElement("div");
    nav.className = "gallery-nav";
    nav.innerHTML =
      '<span class="gallery-nav__count">1 / ' + count + "</span>" +
      '<button type="button" data-dir="-1" data-i18n-attr="aria-label:g.prev" aria-label="' +
        viewerEl.querySelector(".viewer__prev").getAttribute("aria-label") + '">' + ARROW_PREV + "</button>" +
      '<button type="button" data-dir="1" data-i18n-attr="aria-label:g.next" aria-label="' +
        viewerEl.querySelector(".viewer__next").getAttribute("aria-label") + '">' + ARROW_NEXT + "</button>";
    g.parentNode.appendChild(nav);
  });

  /* ======================================================
     I18N. Russian text lives in the HTML, English lives here
     ====================================================== */
  var EN = {
    "meta.title": "kazarian&co — Brand & Event Agency",
    "meta.description": "Full-cycle agency: branding, digital marketing, SMM and PR, design and video production, turnkey events, exhibition booths and merch",

    "nav.services": "Services",
    "nav.about": "About",
    "nav.cases": "Cases",
    "nav.process": "Process",
    "nav.contact": "Contact",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "cta.discuss": "Discuss a project",
    "cta.services": "Explore services",
    "cta.brief": "Send a request",

    "hero.t1": "From brand to&nbsp;booth.",
    "hero.t2": "One team",
    "hero.lead": "A full-cycle agency bringing together strategy, marketing, creative and production",

    "services.label": "Services",
    "services.title": "Everything your brand needs, in&nbsp;one team",
    "services.lead": "We take projects from strategy to production, so your brand sounds equally strong on social media, on stage and at the exhibition booth",

    "s1.title": "Branding & positioning",
    "s1.title.full": "Branding & positioning",
    "s1.tag": "A brand recognised at first touch",
    "s1.desc": "We research the market, audience and competitors, define positioning and build a visual system. The identity works the same in digital, on stage and at the booth",
    "s1.t1": "Brand strategy", "s1.t2": "Positioning", "s1.t3": "Naming",
    "s1.t4": "Logo & identity", "s1.t5": "Brand book", "s1.t6": "Tone of voice",

    "s2.title": "Digital marketing, SMM & PR",
    "s2.title.full": "Digital marketing, SMM & PR",
    "s2.tag": "Attention that turns into leads",
    "s2.desc": "We build your brand's presence on social media and in the press: from content strategy and account management to PR campaigns, influencer partnerships and ads",
    "s2.t1": "SMM strategy", "s2.t2": "Account management", "s2.t3": "Paid social",
    "s2.t4": "PR & media", "s2.t5": "Influencer marketing", "s2.t6": "Analytics",

    "s3.title": "Design, content & video",
    "s3.title.full": "Design, content & video production",
    "s3.tag": "Visuals that stop the scroll",
    "s3.desc": "We create design and content for every channel: decks, ad creatives, reels, promo videos and event coverage",
    "s3.t1": "Graphic design", "s3.t2": "Presentations", "s3.t3": "Motion & 3D",
    "s3.t4": "Reels & Shorts", "s3.t5": "Promo videos", "s3.t6": "Photo & video shoots",

    "s4.title": "Turnkey events",
    "s4.title.full": "Turnkey event management",
    "s4.tag": "Offline moments people talk about",
    "s4.desc": "We handle the full cycle: concept, venue, agenda, speakers, production and on-site work. Meetups, conferences, networking nights and private events",
    "s4.t1": "Concept", "s4.t2": "Venue & logistics", "s4.t3": "Speakers & agenda",
    "s4.t4": "Technical production", "s4.t5": "Promo & registration", "s4.t6": "On-site management",

    "s5.title": "Exhibition booths",
    "s5.title.full": "Exhibition booth design & build",
    "s5.tag": "Not just a booth. A competitive advantage",
    "s5.desc": "We design and build booths for international exhibitions and conferences: from 3D concept to installation and dismantling on site",
    "s5.t1": "3D design", "s5.t2": "Fabrication", "s5.t3": "Booth branding",
    "s5.t4": "Multimedia", "s5.t5": "Build & dismantle", "s5.t6": "Logistics",

    "s6.title": "Merch & special projects",
    "s6.title.full": "Branded merch & special projects",
    "s6.tag": "A brand people want to take home",
    "s6.desc": "We design and produce merch, welcome packs and partner gifts, and deliver unconventional special projects and collaborations",
    "s6.t1": "Apparel & accessories", "s6.t2": "Welcome packs", "s6.t3": "Badges & print",
    "s6.t4": "Partner gifts", "s6.t5": "Collaborations", "s6.t6": "Special projects",

    "about.label": "About",
    "about.t1": "Why brands choose",
    "about.text": "We are a brand &amp; event agency for tech companies. We combine strategy, marketing, creative and production, so your brand looks consistent everywhere: from the first post to a booth at an international conference",
    "about.f1": "practice areas in one team",
    "about.f2": "core industries",
    "about.f3": "from idea to venue",

    "r1.title": "Clear positioning",
    "r1.text": "We define what makes the brand different and deliver it the same way across every channel",
    "r2.title": "Cohesive visuals",
    "r2.text": "One system for social media, decks, merch and the exhibition booth",
    "r3.title": "Industry-focused thinking",
    "r3.text": "We know AI, Fintech, iGaming and Web3 and speak to the audience in its own language",
    "r4.title": "Built for conferences",
    "r4.text": "We get your brand ready for expos and events, where you only have a few seconds to make a first impression",

    "cases.label": "Cases",
    "cases.title": "Latest projects we&nbsp;have delivered",
    "cases.more": "More on Instagram",
    "f.date": "Date", "f.place": "Venue", "f.partners": "Partners", "f.tbilisi": "Tbilisi",
    "c1.title": "AI. Vibe coding. Real connections",
    "c1.text": "We launched an AI and vibe coding community: identity, community building and event production as one project. The event brought a full room, real conversations and new connections",
    "c1.date": "November 2026",
    "c1.partners": "NEAR — general sponsor, ASK&nbsp;VC — co-organizer",
    "c1.t1": "Branding", "c1.t2": "Community", "c1.t3": "Event production",
    "c2.title": "FinTech Tbilisi",
    "c2.text": "For FinTech Tbilisi we delivered more than visuals: venue branding, wayfinding, guest atmosphere and execution on the ground",
    "c2.date": "26 June 2026",
    "c2.t1": "Concept", "c2.t2": "Production", "c2.t3": "Venue branding", "c2.t4": "Wayfinding",
    "c3.title": "Funding your growth",
    "c3.text": "An in-person investment session in Tbilisi with a venture fund speaker: concept, poster and promo, guest registration",
    "c3.date": "25 November 2026",
    "c3.t1": "Event", "c3.t2": "Promo", "c3.t3": "Design",
    "c4.title": "Your project could be here",
    "c4.text": "Tell us about your task and we will suggest an idea and a way to work together",
    "g.label": "Project materials",
    "g.viewer": "Photo viewer",
    "g.close": "Close",
    "g.prev": "Previous photo",
    "g.next": "Next photo",
    "a.fund1": "Funding your growth event poster, Tbilisi",
    "a.ai1": "A full room of guests at the AI community meetup",
    "a.ai2": "A NEAR speaker on stage",
    "a.ai3": "A talk with slides on the big screen",
    "a.ai4": "Participants working on laptops during the workshop",
    "a.ai5": "Smiling guests at the networking",
    "a.fin1": "FinTech Tbilisi guests at the evening venue",
    "a.fin2": "FinTech Tbilisi venue wayfinding map",
    "a.fin3": "Guests dancing in a circle under string lights",
    "a.fin4": "Branded partner banners at the venue",

    "process.label": "Process",
    "process.title": "Four steps from brief to result",
    "p1.title": "Brief",
    "p1.text": "We dive into your business, goals and audience. Then we lock in the task, timeline and budget",
    "p2.title": "Strategy",
    "p2.text": "We propose the idea, channels and work plan. Everything is agreed before we start",
    "p3.title": "Production",
    "p3.text": "Design, content, fabrication and venue prep, all by one team",
    "p4.title": "Launch & report",
    "p4.text": "We launch, support you on site and show the results in numbers",

    "contact.label": "Contact",
    "contact.t1": "Have a project?",
    "contact.t2": "Let’s talk",
    "contact.lead": "Message us on Instagram or leave a request and we will get back to you shortly",
    "contact.site": "Website",

    "form.what": "What do you need",
    "form.o1": "Branding", "form.o2": "SMM & PR", "form.o3": "Design & video",
    "form.o4": "Event", "form.o5": "Booth", "form.o6": "Merch",
    "form.name": "Name",
    "form.contact": "Telegram or email",
    "form.company": "Company",
    "form.message": "Tell us briefly about the task",
    "form.err.name": "Please enter your name",
    "form.err.contact": "Please tell us how to reach you",
    "form.submit": "Send request",
    "form.note": "By clicking the button you agree to the processing of your contact details",
    "form.ok.title": "Thank you, your request is ready",
    "form.ok.text": "We will get back to you shortly",
    "form.ok.again": "Send another",

    "footer.top": "Back to top",

    "mail.subject": "New request from kazarian&co",
    "mail.services": "Services",
    "mail.name": "Name",
    "mail.contact": "Contact",
    "mail.company": "Company",
    "mail.message": "Task"
  };

  var RU_EXTRA = {
    "meta.title": document.title,
    "meta.description": document.querySelector('meta[name="description"]').getAttribute("content"),
    "menu.close": "Закрыть меню",
    "mail.subject": "Новая заявка с kazarian&co",
    "mail.services": "Услуги",
    "mail.name": "Имя",
    "mail.contact": "Контакт",
    "mail.company": "Компания",
    "mail.message": "Задача"
  };

  /* Snapshot Russian originals from the DOM */
  var RU = {};
  var textNodes = document.querySelectorAll("[data-i18n]");
  textNodes.forEach(function (el) { RU[el.getAttribute("data-i18n")] = el.innerHTML; });
  var attrNodes = document.querySelectorAll("[data-i18n-attr]");
  attrNodes.forEach(function (el) {
    parseAttrMap(el).forEach(function (pair) { RU[pair[1]] = el.getAttribute(pair[0]) || ""; });
  });
  Object.keys(RU_EXTRA).forEach(function (k) { RU[k] = RU_EXTRA[k]; });

  var DICT = { ru: RU, en: EN };
  var current = "ru";

  function parseAttrMap(el) {
    return el.getAttribute("data-i18n-attr").split(";").map(function (s) {
      return s.trim().split(":");
    }).filter(function (p) { return p.length === 2; });
  }

  function t(key) {
    var d = DICT[current];
    return d[key] != null ? d[key] : RU[key];
  }

  function applyLang(lang, opts) {
    if (!DICT[lang]) lang = "ru";
    current = lang;
    document.documentElement.lang = lang;

    textNodes.forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v != null && el.innerHTML !== v) el.innerHTML = v;
    });
    attrNodes.forEach(function (el) {
      parseAttrMap(el).forEach(function (pair) { el.setAttribute(pair[0], t(pair[1])); });
    });

    document.title = t("meta.title");
    document.querySelector('meta[name="description"]').setAttribute("content", t("meta.description"));

    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });

    syncBurgerLabel();

    try { localStorage.setItem("kz-lang", lang); } catch (e) { /* private mode */ }
    if (!opts || opts.updateUrl !== false) {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }

  function detectLang() {
    var p = new URLSearchParams(window.location.search).get("lang");
    if (p === "ru" || p === "en") return p;
    try {
      var s = localStorage.getItem("kz-lang");
      if (s === "ru" || s === "en") return s;
    } catch (e) { /* ignore */ }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "ru";
    return /^(ru|uk|be|kk|ka|hy|az|uz|ky|tg)\b/i.test(nav) ? "ru" : "en";
  }

  document.querySelectorAll(".lang__btn").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });

  /* ======================================================
     Header: scroll state, mobile menu, active link
     ====================================================== */
  var header = document.querySelector(".header");
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("mobile-menu");

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 12); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function syncBurgerLabel() {
    var open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
  }

  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
    } else {
      menu.classList.remove("is-open");
      menu.hidden = true;
    }
    syncBurgerLabel();
  }

  burger.addEventListener("click", function () {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      burger.focus();
    }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 1024 && burger.getAttribute("aria-expanded") === "true") setMenu(false);
  });

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  function updateActive() {
    var y = window.scrollY + window.innerHeight * 0.35;
    var idx = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) idx = i; });
    navLinks.forEach(function (a, i) { a.classList.toggle("is-active", i === idx); });
  }
  window.addEventListener("scroll", updateActive, { passive: true });
  updateActive();

  /* ======================================================
     Menu links: a section that fits on screen is centred in the
     area below the header; a taller one starts right under it
     ====================================================== */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function sectionTarget(id) {
    var el = id && document.getElementById(id);
    return el && el.tagName === "SECTION" ? el : null;
  }

  function scrollToSection(section, smooth) {
    var content = section.querySelector(":scope > .container") || section;
    var headerH = header.getBoundingClientRect().height;
    var gap = 24;
    var available = window.innerHeight - headerH;
    var rect = content.getBoundingClientRect();
    var top = rect.top + window.scrollY;
    var y = rect.height + gap * 2 <= available
      ? top - headerH - (available - rect.height) / 2
      : top - headerH - gap;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    y = Math.max(0, Math.min(Math.round(y), max));
    window.scrollTo({ top: y, behavior: smooth && !reduceMotion ? "smooth" : "auto" });
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = a.getAttribute("href").slice(1);
    var section = sectionTarget(id);
    if (!section) return;
    e.preventDefault();
    scrollToSection(section, true);
    history.replaceState(null, "", window.location.pathname + window.location.search + "#" + id);
  });

  /* Opening a link like kazarian.co/?lang=en#process lands the same way */
  if (sectionTarget(window.location.hash.slice(1))) {
    window.addEventListener("load", function () {
      scrollToSection(sectionTarget(window.location.hash.slice(1)), false);
    });
  }

  /* ======================================================
     Services accordion
     ====================================================== */
  var services = Array.prototype.slice.call(document.querySelectorAll(".service"));
  function openService(svc, open) {
    svc.classList.toggle("is-open", open);
    svc.querySelector(".service__head").setAttribute("aria-expanded", String(open));
  }
  services.forEach(function (svc) {
    svc.querySelector(".service__head").addEventListener("click", function () {
      openService(svc, !svc.classList.contains("is-open"));
    });
  });

  /* Quick links in the hero open the matching service */
  document.querySelectorAll('.quick a[href^="#s"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var svc = document.querySelector(a.getAttribute("href"));
      if (svc) openService(svc, true);
    });
  });

  /* ======================================================
     Reveal on scroll
     ====================================================== */
  /* Plain geometry check instead of IntersectionObserver: it also works in
     embedded or throttled views, and shows above-the-fold content at once */
  var pending = Array.prototype.slice.call(document.querySelectorAll(".reveal, .step"));
  var stagger = {};
  pending.forEach(function (el) {
    var parent = el.parentElement;
    var siblings = parent ? Array.prototype.filter.call(parent.children, function (c) {
      return c.classList.contains("reveal");
    }) : [];
    stagger[pending.indexOf(el)] = Math.min(Math.max(siblings.indexOf(el), 0) * 70, 350);
  });

  function show(el, delay) {
    if (delay) {
      el.style.transitionDelay = delay + "ms";
      /* drop the delay afterwards so hover effects stay instant */
      setTimeout(function () { el.style.transitionDelay = ""; }, delay + 900);
    }
    el.classList.add("is-visible");
  }

  var revealTick = 0;
  function checkReveal() {
    revealTick = 0;
    var limit = window.innerHeight * 0.92;
    pending = pending.filter(function (el, i) {
      var r = el.getBoundingClientRect();
      if (r.top < limit && r.bottom > 0) {
        show(el, stagger[el._ri]);
        return false;
      }
      return true;
    });
    if (!pending.length) window.removeEventListener("scroll", onRevealScroll);
  }
  function onRevealScroll() {
    if (!revealTick) revealTick = requestAnimationFrame(checkReveal);
  }
  pending.forEach(function (el, i) { el._ri = i; });
  window.addEventListener("scroll", onRevealScroll, { passive: true });
  window.addEventListener("resize", onRevealScroll);
  window.addEventListener("load", checkReveal);
  checkReveal();

  /* ======================================================
     Hero 3D scene (isometric blocks with orange light)
     ====================================================== */
  var C = 0.866, S = 0.5;
  function pt(x, y) { return x.toFixed(1) + "," + y.toFixed(1); }
  function box(cx, cy, w, d, h, o) {
    o = o || {};
    var p0 = [cx, cy];
    var p1 = [cx + w * C, cy + w * S];
    var p3 = [cx - d * C, cy + d * S];
    var p2 = [p1[0] - d * C, p1[1] + d * S];
    var top = [p0, p1, p2, p3].map(function (p) { return pt(p[0], p[1]); }).join(" ");
    var left = [p3, p2, [p2[0], p2[1] + h], [p3[0], p3[1] + h]].map(function (p) { return pt(p[0], p[1]); }).join(" ");
    var right = [p2, p1, [p1[0], p1[1] + h], [p2[0], p2[1] + h]].map(function (p) { return pt(p[0], p[1]); }).join(" ");
    return '<g class="' + (o.cls || "") + '">' +
      '<polygon points="' + left + '" fill="' + (o.left || "url(#gL)") + '"/>' +
      '<polygon points="' + right + '" fill="' + (o.right || "url(#gR)") + '"/>' +
      '<polygon points="' + top + '" fill="' + (o.top || "url(#gT)") + '"/>' +
      (o.rim ? '<polyline points="' + pt(p3[0], p3[1]) + " " + pt(p2[0], p2[1]) + " " + pt(p1[0], p1[1]) +
        '" fill="none" stroke="' + o.rim + '" stroke-width="1.6" stroke-linejoin="round"/>' : "") +
      "</g>";
  }

  var scene = document.getElementById("scene");
  if (scene) {
    var svg =
      '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">' +
      "<defs>" +
      '<linearGradient id="gT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9A52"/><stop offset=".55" stop-color="#FF6B1A"/><stop offset="1" stop-color="#C63E0A"/></linearGradient>' +
      '<linearGradient id="gTd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a2e"/><stop offset="1" stop-color="#18181b"/></linearGradient>' +
      '<linearGradient id="gL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1d20"/><stop offset="1" stop-color="#09090a"/></linearGradient>' +
      '<linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121214"/><stop offset="1" stop-color="#050506"/></linearGradient>' +
      '<linearGradient id="gRo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B1A" stop-opacity=".55"/><stop offset=".6" stop-color="#2a1206" stop-opacity=".9"/><stop offset="1" stop-color="#0a0605"/></linearGradient>' +
      '<radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF6B1A" stop-opacity=".55"/><stop offset="1" stop-color="#FF6B1A" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB07A" stop-opacity=".0"/><stop offset=".4" stop-color="#FF8A3D" stop-opacity=".35"/><stop offset="1" stop-color="#FF6B1A" stop-opacity="0"/></linearGradient>' +
      '<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>' +
      '<clipPath id="logoClip"><circle cx="40" cy="60" r="25.9"/></clipPath>' +
      "</defs>" +
      /* floor glow */
      '<ellipse cx="300" cy="470" rx="250" ry="90" fill="url(#gGlow)"/>' +
      /* base slab */
      box(300, 300, 230, 230, 34, { top: "url(#gTd)", rim: "rgba(255,138,61,.55)" }) +
      /* monolith / booth */
      '<g class="float-b">' +
      box(330, 175, 95, 95, 190, { top: "url(#gT)", right: "url(#gRo)", rim: "#FFB07A" }) +
      '<polygon class="beam" points="330,175 412,222 412,300 330,253" fill="url(#gBeam)" opacity=".7"/>' +
      "</g>" +
      /* low block */
      box(205, 318, 80, 80, 46, { top: "url(#gTd)", rim: "rgba(255,138,61,.8)" }) +
      /* floating badge with k */
      '<g class="float-a">' +
      '<ellipse cx="190" cy="250" rx="60" ry="22" fill="#FF6B1A" opacity=".35" filter="url(#blur)"/>' +
      '<g transform="translate(150 120) rotate(-8)">' +
      '<line x1="40" y1="-60" x2="40" y2="0" stroke="#2a2a2e" stroke-width="3"/>' +
      '<rect x="0" y="0" width="80" height="108" rx="12" fill="#151517" stroke="rgba(255,255,255,.1)"/>' +
      '<rect x="30" y="8" width="20" height="5" rx="2.5" fill="#0a0a0b"/>' +
      /* the agency's own logo, as on its Instagram profile */
      '<image href="assets/logo.jpg" x="14" y="34" width="52" height="52" clip-path="url(#logoClip)"/>' +
      "</g></g>" +
      /* sparks */
      '<circle cx="470" cy="150" r="3" fill="#FF8A3D" class="float-a"/>' +
      '<circle cx="110" cy="420" r="2" fill="#FF8A3D" class="float-b"/>' +
      '<circle cx="505" cy="360" r="2.5" fill="#FBEFE4" opacity=".6" class="float-a"/>' +
      "</svg>";
    scene.innerHTML = svg;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!reduce && fine) {
      var hero = document.querySelector(".hero");
      hero.addEventListener("mousemove", function (e) {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        scene.style.transform = "translate(" + (x * -18).toFixed(1) + "px," + (y * -14).toFixed(1) + "px)";
      });
      hero.addEventListener("mouseleave", function () { scene.style.transform = ""; });
    }
  }

  /* Cursor glow */
  var glow = document.querySelector(".cursor-glow");
  if (glow && window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var gx = 0, gy = 0, raf = 0;
    window.addEventListener("mousemove", function (e) {
      gx = e.clientX; gy = e.clientY;
      glow.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(function () {
        glow.style.transform = "translate(" + gx + "px," + gy + "px)";
        raf = 0;
      });
    }, { passive: true });
    document.addEventListener("mouseleave", function () { glow.classList.remove("is-on"); });
  }

  /* ======================================================
     Brief form: validate, compose an email, show success
     ====================================================== */
  var form = document.getElementById("brief-form");
  if (form) {
    var success = form.querySelector(".form__success");

    function checkField(input) {
      var ok = input.value.trim().length > 1;
      input.closest(".field").classList.toggle("has-error", !ok);
      input.setAttribute("aria-invalid", String(!ok));
      return ok;
    }

    ["f-name", "f-contact"].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener("blur", function () { if (el.value) checkField(el); });
      el.addEventListener("input", function () {
        if (el.closest(".field").classList.contains("has-error")) checkField(el);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("f-name");
      var contact = document.getElementById("f-contact");
      var okName = checkField(name);
      var okContact = checkField(contact);
      if (!okName || !okContact) {
        (okName ? contact : name).focus();
        return;
      }

      var picked = Array.prototype.map.call(form.querySelectorAll('input[name="service"]:checked'), function (c) {
        return c.nextElementSibling.textContent.trim();
      });
      var lines = [
        t("mail.services") + ": " + (picked.join(", ") || "—"),
        t("mail.name") + ": " + name.value.trim(),
        t("mail.contact") + ": " + contact.value.trim(),
        t("mail.company") + ": " + (document.getElementById("f-company").value.trim() || "—"),
        "",
        t("mail.message") + ":",
        document.getElementById("f-message").value.trim() || "—"
      ];
      var href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(t("mail.subject")) +
        "&body=" + encodeURIComponent(lines.join("\n"));

      window.location.href = href;
      success.hidden = false;
      success.querySelector("[data-reset]").focus();
    });

    success.querySelector("[data-reset]").addEventListener("click", function () {
      form.reset();
      form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("has-error"); });
      success.hidden = true;
      document.getElementById("f-name").focus();
    });
  }

  /* ======================================================
     Case galleries and the full-screen viewer
     ====================================================== */
  document.querySelectorAll(".gallery").forEach(function (g) {
    var slides = Array.prototype.slice.call(g.querySelectorAll(".slide"));
    var nav = g.parentNode.querySelector(".gallery-nav");

    var last = slides.length - 1;
    var cur = 0;          /* the photo the counter and arrows point at */
    var drivenUntil = 0;  /* while an arrow scroll runs, scroll events keep cur */

    function step() {
      return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : g.clientWidth;
    }
    function maxScroll() { return g.scrollWidth - g.clientWidth - 2; }
    function render() {
      if (!nav) return;
      nav.querySelector(".gallery-nav__count").textContent = (cur + 1) + " / " + slides.length;
      nav.querySelector('[data-dir="-1"]').disabled = cur === 0;
      nav.querySelector('[data-dir="1"]').disabled = cur === last;
      slides.forEach(function (s, i) { s.classList.toggle("is-current", i === cur); });
      g.classList.toggle("is-end", g.scrollLeft >= maxScroll());
    }
    function onScroll() {
      /* Swipes and trackpad scrolls move the counter to the photo in view.
         At the far end the last photos share the view, so keep a counter
         that already points at one of them */
      if (Date.now() > drivenUntil) {
        var idx = Math.min(last, Math.round(g.scrollLeft / step()));
        if (g.scrollLeft >= maxScroll()) idx = Math.max(idx, cur);
        cur = idx;
      }
      render();
    }
    function move(dir) {
      var next = Math.max(0, Math.min(last, cur + dir));
      if (next === cur) return;
      cur = next;
      drivenUntil = Date.now() + 700;
      g.scrollTo({ left: Math.min(cur * step(), maxScroll() + 2), behavior: reduceMotion ? "auto" : "smooth" });
      render();
    }

    if (nav) {
      nav.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) move(Number(b.getAttribute("data-dir")));
      });
      g.addEventListener("scroll", function () { requestAnimationFrame(onScroll); }, { passive: true });
      window.addEventListener("resize", onScroll);
      render();
    }
    g.addEventListener("keydown", function (e) {
      if (e.target !== g) return;
      if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
    });
    slides.forEach(function (s, i) {
      s.addEventListener("click", function () { openViewer(slides, i); });
    });
  });

  var viewerImg = viewerEl.querySelector(".viewer__img");
  var viewerCount = viewerEl.querySelector(".viewer__count");
  var viewerList = [], viewerIdx = 0, viewerReturn = null;

  function showSlide(i) {
    viewerIdx = (i + viewerList.length) % viewerList.length;
    var s = viewerList[viewerIdx];
    viewerImg.src = s.getAttribute("data-full");
    viewerImg.alt = s.querySelector("img").alt;
    viewerCount.textContent = viewerList.length > 1 ? (viewerIdx + 1) + " / " + viewerList.length : "";
  }
  function openViewer(list, i) {
    viewerList = list;
    viewerReturn = list[i];
    viewerEl.classList.toggle("is-single", list.length < 2);
    showSlide(i);
    if (typeof viewerEl.showModal === "function") viewerEl.showModal();
    else viewerEl.setAttribute("open", "");
    document.body.classList.add("viewer-open");
    viewerEl.querySelector(".viewer__close").focus();
  }
  function closeViewer() {
    if (typeof viewerEl.close === "function") viewerEl.close();
    else { viewerEl.removeAttribute("open"); onViewerClosed(); }
  }
  function onViewerClosed() {
    document.body.classList.remove("viewer-open");
    if (viewerReturn) viewerReturn.focus();
  }
  viewerEl.addEventListener("close", onViewerClosed);
  viewerEl.querySelector(".viewer__close").addEventListener("click", closeViewer);
  viewerEl.querySelector(".viewer__prev").addEventListener("click", function () { showSlide(viewerIdx - 1); });
  viewerEl.querySelector(".viewer__next").addEventListener("click", function () { showSlide(viewerIdx + 1); });
  viewerEl.addEventListener("click", function (e) { if (e.target === viewerEl) closeViewer(); });
  viewerEl.addEventListener("keydown", function (e) {
    if (viewerList.length < 2) return;
    if (e.key === "ArrowRight") { e.preventDefault(); showSlide(viewerIdx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); showSlide(viewerIdx - 1); }
  });

  /* Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Init language last, so every snapshot is taken first */
  applyLang(detectLang(), { updateUrl: new URLSearchParams(window.location.search).has("lang") });
})();
