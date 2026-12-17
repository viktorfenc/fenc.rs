/* Fenc Company — fenc.rs
   1) jezik SR/EN (srpski tekst je u index.html, engleski prevod je ovde)
   2) mobilni meni
   3) forma za upit: otvara e-poruku ka izabranom odeljenju */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
     ADRESE ZA UPITE — ovde se menja kome stiže upit iz forme
     ------------------------------------------------------------------ */
  var INBOX = {
    prodaja:        { mail: "komercijalafenc5@gmail.com",    sr: "Prodaja",        en: "Sales" },
    uvoz:           { mail: "fenc.exportimport@gmail.com",   sr: "Uvoz",           en: "Import" },
    izvoz:          { mail: "nabavka.fenccompany@gmail.com", sr: "Domaća nabavka i izvoz", en: "Domestic purchasing and export" },
    administracija: { mail: "ispomocfenc@gmail.com",         sr: "Administracija", en: "Administration" },
    tehnolog:       { mail: "nemanjabarberic@gmail.com",     sr: "Tehnolog",       en: "Food technologist" }
  };

  /* ------------------------------------------------------------------
     ENGLESKI PREVOD
     ------------------------------------------------------------------ */
  var EN = {
    "skip": "Skip to content",
    "nav.menu": "Menu",
    "nav.range": "Products",
    "nav.about": "About us",
    "nav.quality": "Quality",
    "nav.trade": "Import & export",
    "nav.contact": "Contact",
    "nav.cta": "Send an inquiry",

    "hero.eyebrow": "Petrovaradin · Novi Sad · Serbia",
    "hero.title": "Spices, additives and casings for the meat industry",
    "hero.lead": "For three decades we have supplied meat processors, butchers and retailers in Serbia and the region. We import directly from producers, keep stock in Petrovaradin and deliver with our own vehicles.",
    "hero.call": "Call sales",
    "hero.browse": "See our products",

    "fact.years": "years in business",
    "fact.vet": "veterinary approval number of our facility",
    "fact.markets": "markets: Serbia, Montenegro, Bosnia and Herzegovina, North Macedonia",

    "gauge.title": "Calibre is the casing diameter in millimetres",
    "gauge.aria": "Sheep 22/24, hog 32/34, beef 43/46",
    "gauge.sheep": "sheep",
    "gauge.hog": "hog",
    "gauge.beef": "beef",
    "gauge.spices": "Spices",
    "sw.paprika": "Paprika",
    "sw.pepper": "Black pepper",
    "sw.ground": "ground",
    "sw.garlic": "Garlic",
    "sw.dried": "dried",
    "sw.chili": "Chili",
    "sw.caraway": "Caraway",
    "sw.oregano": "Oregano",

    "range.eyebrow": "Products",
    "range.title": "Everything for the filling room, the smokehouse and the spice room",
    "range.lead": "Six product groups cover the production of sausages, cured and cooked meat products. Call sales for exact calibres, pack sizes and prices.",

    "r1.title": "Natural casings",
    "r1.text": "Salted sheep, hog and beef casings, calibrated and graded by quality. In hanks, on reels or shirred, ready for the filler.",
    "r1.t1": "Sheep 22/24, 24/26",
    "r1.t2": "Hog 28/30 to 42/44",
    "r1.t3": "Beef 36/38 to 50/55",
    "r1.t4": "10 m retail packs",

    "r2.title": "Collagen and artificial casings",
    "r2.text": "Edible collagen casings for fresh and cooked sausages, and collagen casings for dry and smoked products, straight or ring-shaped.",
    "r2.t1": "Edible Ø 14–34 mm",
    "r2.t2": "Collagen casings",
    "r2.t3": "Cellulose casings",
    "r2.t4": "Polyamide casings",

    "r3.title": "Spices",
    "r3.text": "Pure spices of consistent quality, with a specification and origin data for every delivery.",
    "r3.t1": "Paprika ASTA 100–150",
    "r3.t2": "Black pepper",
    "r3.t3": "Garlic and onion",
    "r3.t4": "Caraway, oregano, chili",

    "r4.title": "Additives and functional ingredients",
    "r4.text": "Proteins, hydrocolloids, starches and salts for stable texture, colour and yield of the finished product.",
    "r4.t1": "Soy isolates and textured soy",
    "r4.t2": "Carrageenans",
    "r4.t3": "Phosphates, nitrite salt, GDL",
    "r4.t4": "Starch and plant fibres",
    "r4.t5": "Collagen proteins",

    "r5.title": "Spice and additive blends",
    "r5.text": "Blends made in our own production in Petrovaradin. Our technologist develops them and helps you introduce them in your plant.",
    "r5.t1": "Spice blends",
    "r5.t2": "Additive blends",
    "r5.t3": "Spice extracts",
    "r5.t4": "Blends for traditional sausages",

    "r6.title": "Accessories",
    "r6.text": "Consumables that go with casings and spices, so everything arrives in one delivery.",
    "r6.t1": "Elastic nettings",
    "r6.t2": "Twine",
    "r6.t3": "Beech sawdust for smoking",

    "about.eyebrow": "About us",
    "about.title": "A trader that understands production",
    "about.p1": "Fenc Company is a family business from Petrovaradin, Serbia. For three decades we have imported, repacked and delivered spices, additives and casings to producers of meat products.",
    "about.p2": "Our customers are large meat processors, craft butchers and retail chains. All of them get the same: checked goods, accurate paperwork and a person who picks up the phone.",
    "p1.title": "Goods in stock",
    "p1.text": "Our warehouse, cold store and customs warehouse are at the same address in Petrovaradin. The most requested items are always in stock.",
    "p2.title": "Direct import",
    "p2.text": "We buy from producers in Europe and Asia and handle the import ourselves, so we know the origin and route of every shipment.",
    "p3.title": "Technical support",
    "p3.text": "Our technologist comes to your plant, proposes a recipe and stays with you until the product is right.",
    "p4.title": "Own delivery fleet",
    "p4.text": "We deliver across Serbia with our own vehicles. Customers in the region receive goods with complete export documents.",

    "ph.fleet": "Our warehouse and delivery vans, Bukovački put 98, Petrovaradin",
    "ph.fleetalt": "The Fenc Company building with its sign and eight white delivery vans in the car park at sunset",
    "ph.in": "Goods in and out",
    "ph.inalt": "The Fenc Company warehouse entrance with its roller door, lit at dusk",
    "ph.summer": "Warehouse, cold store and customs warehouse at one address",
    "ph.summeralt": "The Fenc Company warehouse behind a field of sunflowers",

    "q.markaria": "Identification mark of the facility: RS 21040",
    "q.marknote": "Identification mark of our facility, Bukovački put 98, Petrovaradin",
    "q.eyebrow": "Quality and food safety",
    "q.title": "An approved facility and traceability down to the lot",
    "q1.t": "Approved facility",
    "q1.d": "The facility is entered in the Register of Approved Establishments of the Veterinary Directorate of Serbia under veterinary control number 21040.",
    "q2.t": "Approved for export",
    "q2.d": "We are entered in the Register of Export Establishments. Products of animal origin are exported with a veterinary certificate.",
    "q3.t": "HACCP",
    "q3.d": "We apply the HACCP system at every stage, from purchasing to delivery.",
    "q4.t": "Traceability",
    "q4.d": "Every pack carries a lot number and a best-before date. We supply a product specification with each delivery and analyses on request.",

    "t.eyebrow": "Import & export",
    "t.title": "From the producer to your plant, without intermediaries",
    "t.s1k": "Sourcing",
    "t.s1t": "Producers in Europe and Asia",
    "t.s1d": "We buy casings, spices, proteins and additives directly and arrange the transport ourselves, by truck or by container.",
    "t.s2k": "Petrovaradin",
    "t.s2t": "Customs warehouse, control, repacking",
    "t.s2d": "Goods arrive at our customs warehouse. We check them, repack where needed and label them with a declaration, lot number and best-before date.",
    "t.s3k": "Delivery",
    "t.s3t": "Serbia, Montenegro, Bosnia and Herzegovina, North Macedonia",
    "t.s3d": "For export we prepare the invoice, packing list, veterinary certificate, EUR.1 and specifications, and pre-advise the shipment to the forwarder.",
    "t.supT": "A foreign supplier or a carrier?",
    "t.supD": "Send offers, documents and shipment notices to our import team.",
    "t.expT": "A Serbian supplier or a buyer from the region?",
    "t.expD": "Offers from Serbian suppliers and inquiries from buyers in the region go to our domestic purchasing and export officer.",

    "c.eyebrow": "Contact",
    "c.title": "Call the person you need directly",
    "c.lead": "Each department has its own phone number and e-mail address. On a mobile phone, tap a number to call.",

    "d1.title": "Sales",
    "d1.desc": "Orders, prices, offers and stock availability",
    "d1.role": "Sales officer",
    "d2.title": "Purchasing, import & export",
    "d2.desc": "Domestic and foreign suppliers, transport, customs and export documents",
    "d2.role1": "Import officer",
    "d2.role2": "Domestic purchasing and export officer",
    "d3.title": "Administration",
    "d3.desc": "Invoices, payments, documents and general questions",
    "d3.role": "Administration officer",
    "d4.title": "Food technologist",
    "d4.desc": "Recipes, product application and trials in your plant",
    "d4.role": "Food technologist",
    "a.call": "Call",
    "a.mail": "E-mail",

    "o.hq": "Registered office",
    "o.country": "Serbia",
    "o.map": "Open in Google Maps",
    "o.wh": "Warehouse and goods receipt",
    "o.legal": "Company details",
    "o.mb": "Company reg. no.",
    "o.acc": "Bank account",

    "f.eyebrow": "Inquiry",
    "f.title": "Tell us what you need",
    "f.lead": "Choose a department and your inquiry reaches the right person. The button opens a message in your e-mail program with the details already filled in.",
    "f.alt": "Faster by phone? Sales:",
    "f.dept": "Department",
    "f.o1": "Sales: orders and prices",
    "f.o2": "Import: foreign suppliers and transport",
    "f.o3": "Domestic purchasing and export",
    "f.o4": "Administration: invoices and documents",
    "f.o5": "Food technologist: recipes and application",
    "f.name": "Full name",
    "f.company": "Company",
    "f.phone": "Phone",
    "f.msg": "Message",
    "f.ph": "E.g. hog casings 32/34, 50 hanks; paprika ASTA 120, 200 kg",
    "f.err": "Enter your name and a message so we know who to answer and about what.",
    "f.send": "Open an e-mail with the inquiry"
  };

  var META = {
    sr: {
      lang: "sr-Latn",
      title: "Fenc Company | Začini, aditivi i creva za mesnu industriju",
      desc: "Fenc Company, Petrovaradin: prirodna i kolagena creva, začini, aditivi i mešavine za mesnu industriju. Direktan uvoz, roba na lageru, sopstvena dostava u Srbiji i regionu."
    },
    en: {
      lang: "en",
      title: "Fenc Company | Spices, additives and casings for the meat industry",
      desc: "Fenc Company, Petrovaradin, Serbia: natural and collagen casings, spices, additives and blends for the meat industry. Direct import, goods in stock, own delivery fleet."
    }
  };

  var current = "sr";
  var textNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var attrNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-attr]"));
  var telNodes = [];

  // Zapamti srpski original da bi povratak na SR radio bez ponovnog učitavanja.
  textNodes.forEach(function (el) { el.__sr = el.textContent; });
  attrNodes.forEach(function (el) {
    el.__attrs = el.getAttribute("data-i18n-attr").split(";").map(function (pair) {
      var p = pair.split(":");
      return { attr: p[0].trim(), key: p[1].trim(), sr: el.getAttribute(p[0].trim()) };
    });
  });

  // Brojevi telefona: u engleskoj verziji prikazujemo međunarodni oblik (+381 ...).
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="tel:"]'), function (a) {
    var target = a.querySelector(".tel-num") || (a.hasAttribute("data-i18n") ? null : a);
    if (!target || target.children.length) return;
    var sr = target.textContent.trim();
    if (!/^0\d/.test(sr)) return;
    telNodes.push({ el: target, sr: sr, en: "+381 " + sr.slice(1) });
  });

  function setLang(lang, remember) {
    current = lang === "en" ? "en" : "sr";
    var en = current === "en";

    textNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = en && EN[key] ? EN[key] : el.__sr;
    });
    attrNodes.forEach(function (el) {
      el.__attrs.forEach(function (a) {
        el.setAttribute(a.attr, en && EN[a.key] ? EN[a.key] : a.sr);
      });
    });
    telNodes.forEach(function (t) { t.el.textContent = en ? t.en : t.sr; });

    document.documentElement.lang = META[current].lang;
    document.title = META[current].title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", META[current].desc);

    Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === current));
    });

    if (remember) {
      try { localStorage.setItem("fenc-lang", current); } catch (e) { /* privatni režim */ }
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  // Početni jezik: ?lang=en u adresi, zatim ranije izabran jezik, inače srpski.
  var startLang = "sr";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    startLang = q || localStorage.getItem("fenc-lang") || "sr";
  } catch (e) { /* ostaje srpski */ }
  if (startLang === "en") setLang("en", false);

  /* ---------------- Mobilni meni ---------------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("glavni-meni");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------------- Forma za upit ---------------- */
  var form = document.getElementById("upit-forma");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = function (id) { return (document.getElementById(id).value || "").trim(); };
      var dept = INBOX[val("f-odeljenje")] || INBOX.prodaja;
      var ime = val("f-ime"), firma = val("f-firma"), tel = val("f-telefon"), poruka = val("f-poruka");
      var err = document.getElementById("f-greska");

      if (!ime || !poruka) {
        err.hidden = false;
        document.getElementById(!ime ? "f-ime" : "f-poruka").focus();
        return;
      }
      err.hidden = true;

      var en = current === "en";
      var subject = (en ? "Website inquiry (fenc.rs): " : "Upit sa sajta fenc.rs: ") + dept[current] + (firma ? " / " + firma : "");
      var lines = [
        poruka,
        "",
        "--",
        (en ? "Name: " : "Ime i prezime: ") + ime
      ];
      if (firma) lines.push((en ? "Company: " : "Firma: ") + firma);
      if (tel) lines.push((en ? "Phone: " : "Telefon: ") + tel);

      window.location.href = "mailto:" + dept.mail +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\r\n"));
    });
  }

  /* ---------------- Godina u podnožju ---------------- */
  var y = document.getElementById("godina");
  if (y) y.textContent = String(new Date().getFullYear());
})();
