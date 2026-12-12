/* Studio 6 Media — hero slideshow. All 26 artists from youtube.com/@studio6media */
const ARTISTS = [
  ["AY POYOO",       "assets/artists/ay-poyoo.jpg",       "zUzRT-xWHlo"],
  ["LUNA KAERA",     "assets/artists/luna-kaera.jpg",     "ZSP7x_ChB4M"],
  ["PODOSKY RG",     "assets/artists/podosky-rg.jpg",     "IGZnJ5brnWw"],
  ["TRAP CAT",       "assets/artists/trap-cat.jpg",       "N_UvXsUkEPE"],
  ["RIXCH BEN",      "assets/artists/rixch-ben.jpg",      "dihC5ynDWtk"],
  ["KELE BLVK",      "assets/artists/kele-blvk.jpg",      "V4dUMhgXeX4"],
  ["MALAIKA",        "assets/artists/malaika.jpg",        "iwSRwDXYL8M"],
  ["CALM GUY EVER",  "assets/artists/calm-guy-ever.jpg",  "mEQRHwtbnE8"],
  ["JUBYLANT",       "assets/artists/jubylant.jpg",       "xukvcsgvpok"],
  ["HEAVYN BOI",     "assets/artists/heavyn-boi.jpg",     "Wad1qnDzY7k"],
  ["KOBBY WHITE",    "assets/artists/kobby-white.jpg",    "of7HnbkD1G4"],
  ["POPO'I",         "assets/artists/popoi.jpg",          "ZnBFToGJ97A"],
  ["RAP FADA",       "assets/artists/rap-fada.jpg",       "0EdhbL7ZWbw"],
  ["WAN RAYDUR",     "assets/artists/wan-raydur.jpg",     "1JEBoDYQ0us"],
  ["BLAKK SARK",     "assets/artists/blakk-sark.jpg",     "8_CHWBP0KNE"],
  ["OMARIO FR",      "assets/artists/omario-fr.jpg",      "ruhk8GMtYgg"],
  ["COBBY J",        "assets/artists/cobby-j.jpg",        "s57I2WL5Xd4"],
  ["KOJO GIDI",      "assets/artists/kojo-gidi.jpg",      "PTihIcGdlM0"],
  ["TM PARIS",       "assets/artists/tm-paris.jpg",       "19-8UmoxhdE"],
  ["STARWRRO",       "assets/artists/starwrro.jpg",       "Q1oFxb3xDBw"],
  ["FLICK",          "assets/artists/flick.jpg",          "NaHG0_WU9mc"],
  ["NEENO BROWN",    "assets/artists/neeno-brown.jpg",    "ucBKxPUFi5A"],
  ["K RICH",         "assets/artists/k-rich.jpg",         "LPxC1yZA3pU"],
  ["PINCODE",        "assets/artists/pincode.jpg",        "ZABJcckDFIw"],
  ["KWAME BC",       "assets/artists/kwame-bc.jpg",       "yVyyz50Wzt8"],
  ["ZOI",            "assets/artists/zoi.jpg",            "1QfZ4jYpESg"],
];

const slidesEl = document.getElementById("slides");
const deckEl = document.getElementById("deck");
const nameEl = document.getElementById("artistName");
const watchEl = document.getElementById("watchLink");
const heroEl = document.getElementById("hero");
if (heroEl) {

/* Build one full-screen slide per artist */
ARTISTS.forEach(([name, img], i) => {
  const d = document.createElement("div");
  d.className = "slide" + (i === 0 ? " active" : "");
  d.setAttribute("aria-hidden", i === 0 ? "false" : "true");
  const im = document.createElement("img");
  im.src = img;
  im.alt = name + " at Studio 6";
  if (i > 1) im.loading = "lazy";
  d.appendChild(im);
  slidesEl.appendChild(d);
});
const slides = [...slidesEl.children];

let current = 0, timer = null;
const DELAY = 4000;

function renderDeck() {
  deckEl.innerHTML = "";
  for (let p = 0; p < 3; p++) {
    const a = ARTISTS[(current + 1 + p) % ARTISTS.length];
    const b = document.createElement("button");
    b.type = "button";
    b.className = "card";
    b.dataset.pos = p;
    b.setAttribute("aria-label", "Show " + a[0]);
    b.innerHTML = `<img src="${a[1]}" alt=""><span class="card-name">${a[0]}<span class="card-sub">Up next</span></span>`;
    b.addEventListener("click", () => go(current + 1 + p));
    deckEl.appendChild(b);
  }
}

function show(i) {
  current = ((i % ARTISTS.length) + ARTISTS.length) % ARTISTS.length;
  slides.forEach((s, k) => {
    s.classList.toggle("active", k === current);
    s.setAttribute("aria-hidden", k === current ? "false" : "true");
  });
  nameEl.textContent = ARTISTS[current][0];
  watchEl.href = "https://www.youtube.com/watch?v=" + ARTISTS[current][2];
  renderDeck();
}
function go(i) { show(i); restart(); }
function restart() {
  clearInterval(timer);
  timer = setInterval(() => show(current + 1), DELAY);
}

document.getElementById("nextBtn").addEventListener("click", () => go(current + 1));
document.getElementById("prevBtn").addEventListener("click", () => go(current - 1));

/* Pause auto-play while the deck is being used; open the stack on hover/touch */
deckEl.addEventListener("mouseenter", () => { deckEl.classList.add("open"); clearInterval(timer); });
deckEl.addEventListener("mouseleave", () => { deckEl.classList.remove("open"); restart(); });
deckEl.addEventListener("touchstart", () => deckEl.classList.add("open"), { passive: true });

/* Vertical swipe on mobile (and drag on desktop) */
let startY = null;
heroEl.addEventListener("touchstart", e => { startY = e.touches[0].clientY; }, { passive: true });
heroEl.addEventListener("touchend", e => {
  if (startY === null) return;
  const dy = e.changedTouches[0].clientY - startY;
  if (Math.abs(dy) > 45) go(current + (dy < 0 ? 1 : -1));
  startY = null;
}, { passive: true });

/* Keyboard: up/down/left/right arrows */
document.addEventListener("keydown", e => {
  if (["ArrowDown", "ArrowRight"].includes(e.key)) go(current + 1);
  if (["ArrowUp", "ArrowLeft"].includes(e.key)) go(current - 1);
});

/* Respect reduced-motion: no auto-play */
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) restart();
show(0);
}

/* ---------- Below-hero WMG-style portrait slideshow ---------- */
/* Clearer searched photos (assets/better) where the right person was found;
   YouTube studio photos (assets/artists) everywhere else. */
const BETTER = new Set(["ay-poyoo"]);
const portraitSrc = img => {
  const slug = img.split("/").pop().replace(".jpg", "");
  return BETTER.has(slug) ? "assets/better/" + slug + ".jpg" : img;
};
const bluebarTrack = document.getElementById("bluebarTrack");
if (bluebarTrack) bluebarTrack.innerHTML = ("<span>Studio 6 Artists &#8594;</span>".repeat(6)).repeat(2);

const rowsEl = document.getElementById("portraitRows");
function buildRow(list, reverse) {
  const row = document.createElement("div");
  row.className = "row" + (reverse ? " reverse" : "");
  const track = document.createElement("div");
  track.className = "row-track";
  const html = list.map(([name, img, vid]) =>
    `<a class="portrait" href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener" aria-label="Watch ${name} at Studio 6"><img loading="lazy" src="${portraitSrc(img)}" alt="${name}"></a>`
  ).join("");
  track.innerHTML = html + html; /* duplicated for a seamless loop */
  row.appendChild(track);
  return row;
}
const half = Math.ceil(ARTISTS.length / 2);
if (rowsEl) {
  rowsEl.appendChild(buildRow(ARTISTS.slice(0, half), false));
  rowsEl.appendChild(buildRow(ARTISTS.slice(half), true));
}

/* ---------- Social Feed cards (every second artist, so the row is not a repeat of the marquee) ---------- */
const feedRowEl = document.getElementById("feedRow");
if (feedRowEl) feedRowEl.innerHTML = ARTISTS.filter((_, i) => i % 2 === 1).map(([name, img, vid], i) =>
  `<a class="feed-card reveal" style="--d:${(i % 6) * 70}ms" href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener" aria-label="Watch ${name} at Studio 6"><img loading="lazy" src="${portraitSrc(img)}" alt="${name}"></a>`
).join("");

document.getElementById("contactForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector("button[type=submit]");
  const data = {
    name: document.getElementById("cfName").value.trim(),
    email: document.getElementById("cfEmail").value.trim(),
    message: document.getElementById("cfMsg").value.trim(),
    _subject: "New message from the Studio 6 Media website"
  };
  btn.disabled = true;
  const old = btn.textContent;
  btn.textContent = "Sending...";
  try {
    const r = await fetch("https://formsubmit.co/ajax/studio6medialtd@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    });
    if (!r.ok) throw new Error("send failed");
    form.reset();
  } catch {
    /* Relay not activated yet or offline: hand off to the visitor's mail app. */
    const subject = encodeURIComponent(data._subject);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
    window.location.href = `mailto:studio6medialtd@gmail.com?subject=${subject}&body=${body}`;
  } finally {
    btn.disabled = false;
    btn.textContent = old;
  }
});

/* ---------- Subpage grids (artists.html / videos.html) ---------- */
const artistsGrid = document.getElementById("artistsGrid");
if (artistsGrid) artistsGrid.innerHTML = ARTISTS.map(([name, img], i) =>
  `<div class="artist-card reveal" style="--d:${(i % 6) * 60}ms"><span class="thumb"><img loading="lazy" src="${portraitSrc(img)}" alt="${name}"></span><span class="tname">${name}</span></div>`
).join("");

const videosGrid = document.getElementById("videosGrid");
if (videosGrid) videosGrid.innerHTML = ARTISTS.map(([name, img, vid], i) =>
  `<a class="video-card reveal" style="--d:${(i % 4) * 70}ms" href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener" aria-label="Watch ${name} at Studio 6 on YouTube"><span class="thumb"><img loading="lazy" src="${img}" alt="${name} at Studio 6"><span class="play-btn" aria-hidden="true"><img src="assets/icons/play.svg" alt=""></span></span><span class="tname">${name}</span></a>`
).join("");

/* ---------- Scroll fade-in ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("in"));
}

/* ---------- Hamburger dropdown (mobile) ---------- */
const menuBtn = document.querySelector(".menu-btn");
const primaryNav = document.getElementById("primaryNav");
if (menuBtn && primaryNav) {
  const setOpen = open => {
    primaryNav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Menu");
  };
  menuBtn.addEventListener("click", () => setOpen(!primaryNav.classList.contains("open")));
  primaryNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
}

/* ---------- About photo carousel (dots like UMG) ---------- */
document.querySelectorAll("[data-carousel]").forEach(car => {
  const track = car.querySelector(".carousel-track");
  const slides = [...track.children];
  const dotsBox = car.querySelector(".dots");
  let idx = 0, timer = null;
  if (!track || !dotsBox || slides.length < 2) return;
  const dots = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dot" + (i === 0 ? " active" : "");
    b.setAttribute("aria-label", `Show photo ${i + 1}`);
    b.addEventListener("click", () => { go(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });
  function go(i) {
    idx = ((i % slides.length) + slides.length) % slides.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.forEach((d, k) => d.classList.toggle("active", k === idx));
  }
  function restart() {
    clearInterval(timer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      timer = setInterval(() => go(idx + 1), 5000);
  }
  car.addEventListener("mouseenter", () => clearInterval(timer));
  car.addEventListener("mouseleave", restart);
  let startX = null;
  car.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  car.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); restart(); }
    startX = null;
  }, { passive: true });
  restart();
});

/* ---------- GSAP ScrollTrigger animations (scroll-scrubbed) ---------- */
if (window.gsap && window.ScrollTrigger && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.registerPlugin(ScrollTrigger);

  /* Hero: photo drifts and scales as you scroll away, text lifts faster */
  const heroSection = document.querySelector(".hero");
  if (heroSection) {
    gsap.to(".slide img", {
      yPercent: 14, scale: 1.08, ease: "none",
      scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero-bottom", {
      yPercent: -18, opacity: 0.25, ease: "none",
      scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: true }
    });
  }

  /* Big heading lines sweep in, tagline slides from the right */
  gsap.from(".wmg-head h2", {
    y: 90, opacity: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: ".wmg-head", start: "top 82%" }
  });
  gsap.from(".tagline", {
    x: 90, opacity: 0, duration: 1, delay: 0.12, ease: "power3.out",
    scrollTrigger: { trigger: ".wmg-head", start: "top 82%" }
  });

  /* Heading drifts sideways as it leaves (big type on the move) */
  gsap.to(".wmg-head h2", {
    xPercent: 6, ease: "none",
    scrollTrigger: { trigger: ".wmg", start: "top bottom", end: "bottom top", scrub: true }
  });

  /* Double portrait rows move with the scroll: top row left, bottom row right, reversing on scroll up */
  const rowsWrap = document.querySelector(".portrait-rows");
  if (rowsWrap) {
    rowsWrap.classList.add("scroll-driven");
    const tracks = rowsWrap.querySelectorAll(".row-track");
    if (tracks[0]) gsap.fromTo(tracks[0], { xPercent: 0 }, {
      xPercent: -50, ease: "none",
      scrollTrigger: { trigger: ".wmg", start: "top bottom", end: "bottom top", scrub: 1 }
    });
    if (tracks[1]) gsap.fromTo(tracks[1], { xPercent: -50 }, {
      xPercent: 0, ease: "none",
      scrollTrigger: { trigger: ".wmg", start: "top bottom", end: "bottom top", scrub: 1 }
    });
    const skewSetter = gsap.quickTo(rowsWrap, "skewY", { duration: 0.35, ease: "power3.out" });
    ScrollTrigger.create({
      onUpdate: self => skewSetter(gsap.utils.clamp(-3.5, 3.5, self.getVelocity() / -320))
    });
  }

  /* Feed row drifts sideways while scrolling through the social section */
  if (document.querySelector(".feed-row")) {
    gsap.fromTo(".feed-row", { x: 36 }, {
      x: -36, ease: "none",
      scrollTrigger: { trigger: ".social", start: "top bottom", end: "bottom top", scrub: 1 }
    });
  }

  /* Contact fields and footer columns stagger in */
  gsap.from(".contact-form .field, .contact-form button", {
    y: 34, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
    scrollTrigger: { trigger: ".contact-form, .contact-section", start: "top 85%" }
  });
  gsap.from(".foot-cols > *", {
    y: 44, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
    scrollTrigger: { trigger: ".site-footer", start: "top 85%" }
  });

  /* Subpage titles drift on scroll */
  gsap.utils.toArray(".page-title").forEach(el => {
    gsap.to(el, {
      xPercent: 4, ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  /* About paragraphs stagger up, photo drifts inside its frame */
  gsap.from(".about-col p", {
    y: 44, opacity: 0, duration: 0.9, stagger: 0.16, ease: "power3.out",
    scrollTrigger: { trigger: ".about-col", start: "top 85%" }
  });
  gsap.to(".carousel-track img", {
    yPercent: -8, ease: "none",
    scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true }
  });

  /* Section headings rise, footer brand slides up */
  gsap.utils.toArray(".social-head h2, .contact-section h2, .page-title").forEach(el => {
    gsap.from(el, {
      y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" }
    });
  });
  gsap.from(".foot-brand", {
    y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
    scrollTrigger: { trigger: ".site-footer", start: "top 85%" }
  });
}
