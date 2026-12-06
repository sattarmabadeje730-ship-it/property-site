/* Haven Lagos – listings, filters, property details and page behaviour.
   All listing data below is sample content for the demo concept. */

const homes = [
  { id: "a", title: "Garden Court Residence", place: "Lekki Phase 1", area: "lekki-phase-1", type: "detached", deal: "buy", n: 420000000, price: "₦420,000,000", beds: 5, baths: 5, size: "420 sqm", img: "image/garden-residence.jpg", desc: "A private, light-filled home with a generous garden and room to host." },
  { id: "b", title: "The Maple Terrace", place: "Old Ikoyi", area: "old-ikoyi", type: "terrace", deal: "buy", n: 680000000, price: "₦680,000,000", beds: 4, baths: 4, size: "350 sqm", img: "image/terrace-home.jpg", desc: "A thoughtfully finished terrace with warm materials and quiet corners." },
  { id: "c", title: "Lagoon View Apartment", place: "Victoria Island", area: "victoria-island", type: "apartment", deal: "rent", n: 95000000, price: "₦95,000,000 / year", beds: 3, baths: 3, size: "210 sqm", img: "image/modern-apartment.jpg", desc: "An airy contemporary apartment near Victoria Island restaurants and offices." },
  { id: "d", title: "Olive House", place: "Ikeja GRA", area: "ikeja-gra", type: "detached", deal: "buy", n: 315000000, price: "₦315,000,000", beds: 4, baths: 4, size: "500 sqm", img: "image/hero-villa.jpg", desc: "A relaxed detached home in leafy Ikeja with indoor-outdoor living." },
  { id: "e", title: "The Palm Loft", place: "Lekki Phase 1", area: "lekki-phase-1", type: "apartment", deal: "rent", n: 42000000, price: "₦42,000,000 / year", beds: 2, baths: 2, size: "145 sqm", img: "image/living-room.jpg", desc: "A refined apartment with open-plan living and soft natural light." },
  { id: "f", title: "Cedar Grove Home", place: "Ikoyi", area: "ikoyi", type: "terrace", deal: "buy", n: 560000000, price: "₦560,000,000", beds: 4, baths: 4, size: "310 sqm", img: "image/terrace-home.jpg", desc: "A modern family home with generous bedrooms and a peaceful setting." },
  { id: "g", title: "The Atlantic Collection", place: "Victoria Island", area: "victoria-island", type: "apartment", deal: "buy", n: 275000000, price: "₦275,000,000", beds: 3, baths: 3, size: "220 sqm", img: "image/modern-apartment.jpg", desc: "A polished city apartment close to the island's dining and business districts." },
  { id: "h", title: "Ikate Garden Terrace", place: "Ikate", area: "ikate", type: "terrace", deal: "buy", n: 245000000, price: "₦245,000,000", beds: 4, baths: 4, size: "285 sqm", img: "image/terrace-home.jpg", desc: "A bright, contemporary terrace in a well-connected residential pocket." },
  { id: "i", title: "Chevron View House", place: "Chevron", area: "chevron", type: "detached", deal: "buy", n: 385000000, price: "₦385,000,000", beds: 5, baths: 5, size: "430 sqm", img: "image/garden-residence.jpg", desc: "A spacious family home with generous living areas and a private garden." },
  { id: "j", title: "Ajah Shoreline Home", place: "Ajah", area: "ajah", type: "detached", deal: "buy", n: 185000000, price: "₦185,000,000", beds: 4, baths: 4, size: "360 sqm", img: "image/hero-villa.jpg", desc: "A welcoming detached home with room to grow and easy access to the expressway." },
  { id: "k", title: "Sangotedo Garden Townhome", place: "Sangotedo", area: "sangotedo", type: "terrace", deal: "buy", n: 125000000, price: "₦125,000,000", beds: 3, baths: 3, size: "230 sqm", img: "image/living-room.jpg", desc: "A calm, easy-to-maintain home in a growing family-friendly neighbourhood." },
  { id: "l", title: "Yaba Heritage Loft", place: "Yaba", area: "yaba", type: "apartment", deal: "buy", n: 95000000, price: "₦95,000,000", beds: 2, baths: 2, size: "135 sqm", img: "image/modern-apartment.jpg", desc: "A fresh city apartment close to Yaba's creative and technology community." },
  { id: "m", title: "Surulere Courtyard House", place: "Surulere", area: "surulere", type: "terrace", deal: "buy", n: 165000000, price: "₦165,000,000", beds: 3, baths: 3, size: "250 sqm", img: "image/terrace-home.jpg", desc: "A well-proportioned home with a quiet courtyard and neighbourhood character." },
  { id: "n", title: "Maryland Park Residence", place: "Maryland", area: "maryland", type: "apartment", deal: "buy", n: 145000000, price: "₦145,000,000", beds: 3, baths: 3, size: "190 sqm", img: "image/living-room.jpg", desc: "A light-filled apartment with convenient links to the mainland and airport." },
  { id: "o", title: "Magodo Phase II House", place: "Magodo", area: "magodo", type: "detached", deal: "buy", n: 295000000, price: "₦295,000,000", beds: 4, baths: 4, size: "390 sqm", img: "image/hero-villa.jpg", desc: "A private family home in a leafy estate with generous indoor-outdoor space." },
  { id: "p", title: "Gbagada Court Apartment", place: "Gbagada", area: "gbagada", type: "apartment", deal: "buy", n: 110000000, price: "₦110,000,000", beds: 2, baths: 2, size: "155 sqm", img: "image/modern-apartment.jpg", desc: "A practical, modern apartment with quick connections across the mainland." },
  { id: "q", title: "Ogudu GRA Family Home", place: "Ogudu", area: "ogudu", type: "detached", deal: "buy", n: 255000000, price: "₦255,000,000", beds: 4, baths: 4, size: "340 sqm", img: "image/garden-residence.jpg", desc: "A relaxed family home with a garden and room for weekend gatherings." },
  { id: "r", title: "Oniru Waterside Apartment", place: "Oniru", area: "oniru", type: "apartment", deal: "buy", n: 235000000, price: "₦235,000,000", beds: 3, baths: 3, size: "205 sqm", img: "image/modern-apartment.jpg", desc: "A serene apartment close to the beach, cafes and Victoria Island." },
  { id: "s", title: "Banana Island Residence", place: "Banana Island", area: "banana-island", type: "detached", deal: "buy", n: 1250000000, price: "₦1,250,000,000", beds: 5, baths: 6, size: "620 sqm", img: "image/garden-residence.jpg", desc: "A gracious island home with expansive entertaining space and a private garden." },
  { id: "t", title: "Eko Atlantic Skyhome", place: "Eko Atlantic", area: "eko-atlantic", type: "apartment", deal: "buy", n: 890000000, price: "₦890,000,000", beds: 3, baths: 4, size: "280 sqm", img: "image/modern-apartment.jpg", desc: "A contemporary city residence with sweeping views and refined finishes." },
];

const neighbourhoods = [
  { id: "lekki-phase-1", name: "Lekki Phase 1", img: "image/terrace-home.jpg" },
  { id: "ikoyi", name: "Ikoyi", img: "image/garden-residence.jpg" },
  { id: "old-ikoyi", name: "Old Ikoyi", img: "image/terrace-home.jpg" },
  { id: "victoria-island", name: "Victoria Island", img: "image/modern-apartment.jpg" },
  { id: "ikeja-gra", name: "Ikeja GRA", img: "image/hero-villa.jpg" },
  { id: "ikate", name: "Ikate", img: "image/living-room.jpg" },
  { id: "chevron", name: "Chevron", img: "image/garden-residence.jpg" },
  { id: "ajah", name: "Ajah", img: "image/hero-villa.jpg" },
  { id: "sangotedo", name: "Sangotedo", img: "image/terrace-home.jpg" },
  { id: "yaba", name: "Yaba", img: "image/modern-apartment.jpg" },
  { id: "surulere", name: "Surulere", img: "image/living-room.jpg" },
  { id: "maryland", name: "Maryland", img: "image/garden-residence.jpg" },
  { id: "magodo", name: "Magodo", img: "image/hero-villa.jpg" },
  { id: "gbagada", name: "Gbagada", img: "image/modern-apartment.jpg" },
  { id: "ogudu", name: "Ogudu", img: "image/terrace-home.jpg" },
  { id: "oniru", name: "Oniru", img: "image/modern-apartment.jpg" },
  { id: "banana-island", name: "Banana Island", img: "image/garden-residence.jpg" },
  { id: "eko-atlantic", name: "Eko Atlantic", img: "image/modern-apartment.jpg" },
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let deal = "buy";
let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem("haven-saved") || "[]"));
} catch {
  /* storage unavailable (private mode) – favourites just won't persist */
}

function persistSaved() {
  try {
    localStorage.setItem("haven-saved", JSON.stringify([...saved]));
  } catch {
    /* ignore */
  }
}

const cards = $("#cards");
const loc = $("#loc");
const type = $("#type");
const budget = $("#budget");
const count = $("#count");
const empty = $("#empty");
const dialog = $("#dialog");
const detail = $("#detail");

if (loc) {
  $$("option", loc)
    .filter((option) => option.value !== "all")
    .forEach((option) => option.remove());
  neighbourhoods.forEach(({ id, name }) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = name;
    loc.append(option);
  });
}

$$(".places").forEach((container) => {
  container.innerHTML = neighbourhoods
    .map(
      ({ id, name, img }) => `<button type="button" data-area="${id}">
        <img src="${img}" alt="" loading="lazy"><b>${name}</b><small>Explore homes ↗</small>
      </button>`
    )
    .join("");
});

function card(h) {
  const yes = saved.has(h.id);
  return `<article class="card">
    <div class="pic">
      <img src="${h.img}" alt="${h.title}" loading="lazy">
      <span class="badge">CURATED HOME</span>
      <button type="button" class="heart ${yes ? "saved" : ""}" data-save="${h.id}" aria-pressed="${yes}" aria-label="Save ${h.title} to favourites">${yes ? "♥" : "♡"}</button>
    </div>
    <div class="body">
      <span class="loc">${h.place} · Lagos</span>
      <h3>${h.title}</h3>
      <div class="spec">${h.beds} beds · ${h.baths} baths · ${h.size}</div>
      <div class="bottom">
        <span class="price">${h.price}</span>
        <button type="button" class="detailbtn" data-detail="${h.id}">Details ↗</button>
      </div>
    </div>
  </article>`;
}

function filterHomes() {
  const max = budget.value === "any" ? Infinity : Number(budget.value);
  const list = homes.filter(
    (h) =>
      h.deal === deal &&
      (loc.value === "all" || loc.value === h.area) &&
      (type.value === "all" || type.value === h.type) &&
      h.n <= max
  );
  cards.innerHTML = list.map(card).join("");
  count.textContent = list.length
    ? `${list.length} thoughtfully selected ${list.length === 1 ? "home" : "homes"}`
    : "";
  empty.hidden = list.length > 0;
}

function showDetails(h) {
  detail.innerHTML = `<img class="dimg" src="${h.img}" alt="${h.title}">
    <div class="dbody">
      <span class="loc">${h.place} · Lagos</span>
      <h2>${h.title}</h2>
      <strong>${h.price}</strong>
      <p>${h.beds} bedrooms · ${h.baths} bathrooms · ${h.size}</p>
      <p>${h.desc}</p>
      <a class="btn dark" href="contact.html?property=${encodeURIComponent(h.title)}">Ask about this home ↗</a>
    </div>`;
  dialog.showModal();
}

function scrollToHomes() {
  const target = $("#homes");
  if (target) target.scrollIntoView({ behavior: "smooth" });
}

if (cards && loc && type && budget && count && empty) {
  /* Buy / Rent tabs */
  $$("[data-deal]").forEach((button) => {
    button.addEventListener("click", () => {
      deal = button.dataset.deal;
      $$("[data-deal]").forEach((b) => b.classList.toggle("active", b === button));
      filterHomes();
    });
  });

  [loc, type, budget].forEach((select) => select.addEventListener("change", filterHomes));

  $("#search").addEventListener("submit", (e) => {
    e.preventDefault();
    filterHomes();
    scrollToHomes();
  });

  $("#clear").addEventListener("click", () => {
    loc.value = "all";
    type.value = "all";
    budget.value = "any";
    filterHomes();
  });

  /* Favourites and details (event delegation) */
  cards.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-save]");
    if (fav) {
      const id = fav.dataset.save;
      if (saved.has(id)) saved.delete(id);
      else saved.add(id);
      persistSaved();
      const yes = saved.has(id);
      fav.classList.toggle("saved", yes);
      fav.textContent = yes ? "♥" : "♡";
      fav.setAttribute("aria-pressed", String(yes));
      return;
    }
    const more = e.target.closest("[data-detail]");
    if (!more) return;
    const home = homes.find((x) => x.id === more.dataset.detail);
    if (home) showDetails(home);
  });

  /* Neighbourhood shortcuts */
  $$("[data-area]").forEach((button) => {
    button.addEventListener("click", () => {
      loc.value = button.dataset.area;
      deal = "buy";
      $$("[data-deal]").forEach((b) => b.classList.toggle("active", b.dataset.deal === "buy"));
      filterHomes();
      scrollToHomes();
    });
  });

  filterHomes();
}

/* Details dialog */
if (dialog) {
  const closeButton = $(".close");
  if (closeButton) closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

/* Mobile navigation */
const menu = $(".menu");
const nav = $("nav");
if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });
  $$("a", nav).forEach((a) =>
    a.addEventListener("click", () => {
      menu.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    })
  );
}

/* Footer year */
const year = $("#year");
if (year) year.textContent = new Date().getFullYear();

/* Scroll-reveal animation */
$$("main section").forEach((el) => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => observer.observe(el));
} else {
  $$(".reveal").forEach((el) => el.classList.add("in-view"));
}
