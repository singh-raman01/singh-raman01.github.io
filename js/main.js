/*
╔══════════════════════════════════════════════════════════════════════╗
║  js/main.js — application logic                                      ║
║  No need to edit this file unless you're changing site structure.    ║
╚══════════════════════════════════════════════════════════════════════╝
*/

/* ── Wire up identity values from content.js ──────────────────────── */
document.getElementById("github-btn").href = `https://github.com/${GITHUB}`;
document.getElementById("linkedin-btn").href =
  `https://linkedin.com/in/${LINKEDIN}`;
document.getElementById("email-btn").href = `mailto:${EMAIL}`;
document.getElementById("home-quote").textContent = `"${HOME_QUOTE}"`;
document.getElementById("home-bio-snippet").textContent = HOME_BIO_SNIPPET;
document.getElementById("about-bio").innerHTML = ABOUT_BIO;

/* ══════════════════════════════════════════════════════════════════════
   HAMBURGER MENU — mobile only
══════════════════════════════════════════════════════════════════════ */
const hamburger = document.getElementById("nav-hamburger");
const navDropdown = document.getElementById("nav-dropdown");
const dropItems = document.querySelectorAll(".nav-dropdown-item");

hamburger.addEventListener("click", () => {
  const isOpen = navDropdown.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
  navDropdown.setAttribute("aria-hidden", String(!isOpen));
});

function closeDropdown() {
  navDropdown.classList.remove("open");
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
  navDropdown.setAttribute("aria-hidden", "true");
}

dropItems.forEach((item) => {
  item.addEventListener("click", () => {
    switchPanel(item.dataset.panel);
    closeDropdown();
  });
});

// Close if tapping outside the nav
document.addEventListener("click", (e) => {
  if (!e.target.closest("nav")) closeDropdown();
});

/* ══════════════════════════════════════════════════════════════════════
   PANEL SWITCHING
   Manages which panel is visible. Called by nav tabs and nav logo.
══════════════════════════════════════════════════════════════════════ */
const PANELS = {
  home: { el: document.getElementById("p-home"), num: "01" },
  work: { el: document.getElementById("p-work"), num: "02" },
  experience: { el: document.getElementById("p-experience"), num: "03" },
  photos: { el: document.getElementById("p-photos"), num: "04" },
  life: { el: document.getElementById("p-life"), num: "05" },
};

const tabs = document.querySelectorAll(".nav-tab");
const panelNum = document.getElementById("panel-num");
let current = "home";

function switchPanel(id) {
  if (id === current || !PANELS[id]) return;

  // Animate old panel out
  PANELS[current].el.classList.remove("active");
  PANELS[current].el.classList.add("out");
  setTimeout(() => PANELS[current].el.classList.remove("out"), 500);

  // Update nav tabs
  tabs.forEach((t) => {
    const active = t.dataset.panel === id;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });

  // Sync dropdown items too
  dropItems.forEach((t) =>
    t.classList.toggle("active", t.dataset.panel === id),
  );

  // Animate new panel in (slight delay so exit animation starts first)
  setTimeout(() => {
    PANELS[id].el.classList.add("active");
    if (panelNum) panelNum.textContent = PANELS[id].num;
    current = id;
  }, 60);

  // Photos panel: lazy-load Flickr on first visit
  if (id === "photos" && !photosLoaded) {
    loadFlickrPhotos();
    photosLoaded = true;
  }
}

tabs.forEach((tab) =>
  tab.addEventListener("click", () => switchPanel(tab.dataset.panel)),
);

/* ══════════════════════════════════════════════════════════════════════
   TICKER — skills/keywords scrolling across the home page
══════════════════════════════════════════════════════════════════════ */
function buildTicker() {
  const container = document.getElementById("ticker");
  // Double items so the loop appears seamless
  [...TICKER_ITEMS, ...TICKER_ITEMS].forEach((item) => {
    const span = document.createElement("span");
    span.className = "ticker-item";
    span.innerHTML = `${item} <span class="ticker-dot" aria-hidden="true">&#x25CF;</span>`;
    container.appendChild(span);
  });
}

/* ══════════════════════════════════════════════════════════════════════
   PROJECT MODAL
   Opens when a project card is clicked (not dragged).
   Closes on: X button, backdrop click, Escape key.
══════════════════════════════════════════════════════════════════════ */
const backdrop = document.getElementById("proj-backdrop");
const projModal = document.getElementById("proj-modal");
const closeBtn = document.getElementById("proj-close");

function openProjectModal(p, index) {
  // Fill modal content
  document.getElementById("pm-num").textContent = `0${index + 1}`;
  document.getElementById("pm-name").textContent = p.name;
  document.getElementById("pm-long-desc").textContent = p.long_desc || p.desc;

  const isWip = p.status === "wip";
  const statusLabel =
    { live: "Live", wip: "In progress", archived: "Archived" }[p.status] ||
    p.status;
  document.getElementById("pm-status-row").innerHTML = `
    <span class="pcard-status ${isWip ? "wip" : ""}">
      <span class="sdot ${isWip ? "wip" : ""}" aria-hidden="true"></span>
      ${statusLabel}
    </span>`;

  document.getElementById("pm-tags").innerHTML = p.tags
    .map((t) => `<span class="pcard-tag">${t}</span>`)
    .join("");

  let links = "";
  if (p.github)
    links += `<a href="https://github.com/${p.github}" target="_blank" rel="noopener noreferrer" class="pm-link">View on GitHub &nearr;</a>`;
  if (p.demo)
    links += `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="pm-link">Live Demo &nearr;</a>`;
  document.getElementById("pm-links").innerHTML = links;

  // Show modal
  backdrop.removeAttribute("aria-hidden");
  backdrop.classList.add("open");
  closeBtn.focus();
}

function closeProjectModal() {
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

closeBtn.addEventListener("click", closeProjectModal);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProjectModal();
});

/* ══════════════════════════════════════════════════════════════════════
   BUILD PROJECTS
   Renders project cards into the horizontal drag strip.
══════════════════════════════════════════════════════════════════════ */
let didDrag = false; // shared with drag-scroll handler
let mobileActiveProject = 0;

function isMobile() {
  return window.innerWidth <= 540;
}

function setMobileProject(index) {
  mobileActiveProject = index;
  const cards = document.querySelectorAll(".pcard");
  const btns = document.querySelectorAll(".mpn-btn");
  cards.forEach((c, i) => c.classList.toggle("mobile-active", i === index));
  btns.forEach((b, i) => b.classList.toggle("active", i === index));
}

function buildProjects() {
  const strip = document.getElementById("work-strip");
  const mobileNav = document.getElementById("mobile-proj-nav");

  PROJECTS.forEach((p, i) => {
    const isWip = p.status === "wip";
    const statusLabel =
      { live: "Live", wip: "In progress", archived: "Archived" }[p.status] ||
      p.status;
    const tags = p.tags
      .map((t) => `<span class="pcard-tag">${t}</span>`)
      .join("");

    // Desktop card
    const card = document.createElement("article");
    card.className = "pcard";
    card.setAttribute("role", "listitem");
    card.setAttribute("aria-label", p.name);
    card.setAttribute("tabindex", "0");
    card.innerHTML = `
      <div class="pcard-num" aria-hidden="true">0${i + 1}</div>
      <p class="pcard-name">${p.name}</p>
      <p class="pcard-desc">${p.desc}</p>
      <div class="pcard-tags">${tags}</div>
      <div class="pcard-foot">
        <span class="pcard-status ${isWip ? "wip" : ""}">
          <span class="sdot ${isWip ? "wip" : ""}" aria-hidden="true"></span>
          ${statusLabel}
        </span>
        <span class="pcard-expand-hint" aria-hidden="true">Click to expand</span>
      </div>
    `;
    card.addEventListener("click", () => {
      if (!didDrag) openProjectModal(p, i);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(p, i);
      }
    });
    strip.appendChild(card);

    // Mobile tab button — number on top, name below, both wrap-safe
    const btn = document.createElement("button");
    btn.className = "mpn-btn" + (i === 0 ? " active" : "");
    btn.innerHTML = `<span class="mpn-num">0${i + 1}</span><span class="mpn-name">${p.name}</span>`;
    btn.addEventListener("click", () => setMobileProject(i));
    mobileNav.appendChild(btn);
  });

  // On mobile, show first project and activate first card
  if (isMobile()) {
    const first = strip.querySelector(".pcard");
    if (first) first.classList.add("mobile-active");
  }

  // Re-apply on resize (switching between mobile and desktop)
  window.addEventListener("resize", () => {
    const cards = document.querySelectorAll(".pcard");
    if (isMobile()) {
      setMobileProject(mobileActiveProject);
    } else {
      cards.forEach((c) => c.classList.remove("mobile-active"));
    }
  });
}

/* ══════════════════════════════════════════════════════════════════════
   DRAG-TO-SCROLL — work strip
   On mobile, native touch scroll is used automatically.
══════════════════════════════════════════════════════════════════════ */
const strip = document.getElementById("work-strip");
let isDown = false,
  startX = 0,
  scrollLeft = 0;

strip.addEventListener("mousedown", (e) => {
  isDown = true;
  didDrag = false;
  strip.classList.add("grabbing");
  startX = e.pageX - strip.offsetLeft;
  scrollLeft = strip.scrollLeft;
});
document.addEventListener("mouseup", () => {
  isDown = false;
  strip.classList.remove("grabbing");
});
strip.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - strip.offsetLeft;
  if (Math.abs(x - startX) > 5) didDrag = true;
  strip.scrollLeft = scrollLeft - (x - startX) * 1.6;
});

/* ══════════════════════════════════════════════════════════════════════
   BUILD EXPERIENCE TIMELINE
══════════════════════════════════════════════════════════════════════ */
function buildExperience() {
  const timeline = document.getElementById("exp-timeline");

  EXPERIENCE.forEach((job) => {
    // Logo: use image if provided, otherwise show initials placeholder
    const logoHTML = job.logo
      ? `<img class="exp-logo" src="${job.logo}" alt="${job.company} logo" loading="lazy">`
      : `<div class="exp-logo-placeholder" aria-hidden="true">${job.company.charAt(0)}</div>`;

    // Optional photo at bottom of card
    const photoHTML = job.photo
      ? `<img class="exp-photo" src="${job.photo}" alt="${job.company} — ${job.role}" loading="lazy">`
      : "";

    const el = document.createElement("div");
    el.className = "exp-item" + (job.current ? " current" : "");
    el.innerHTML = `
      <div class="exp-dot" aria-hidden="true"></div>
      <div class="exp-card">
        ${job.current ? '<span class="exp-badge">Current</span>' : ""}
        <div class="exp-card-header">
          ${logoHTML}
          <div class="exp-title-group">
            <div class="exp-meta">
              <span class="exp-period">${job.period}</span>
              <span class="exp-location">${job.location}</span>
            </div>
            <p class="exp-role">${job.role}</p>
            <p class="exp-company">${job.company}</p>
          </div>
        </div>
        <p class="exp-desc">${job.desc}</p>
        <div class="exp-tags">${job.tags.map((t) => `<span class="pcard-tag">${t}</span>`).join("")}</div>
        ${photoHTML}
      </div>
    `;
    timeline.appendChild(el);
  });
}

/* ══════════════════════════════════════════════════════════════════════
   BUILD LIFE CARDS
══════════════════════════════════════════════════════════════════════ */
function buildLife() {
  const grid = document.getElementById("life-grid");

  LIFE_CARDS.forEach((card) => {
    const el = document.createElement("div");
    el.className = "life-card" + (card.type === "resume" ? " resume-card" : "");

    let inner = `
      <p class="lc-label">${card.label}</p>
      <p class="lc-title">${card.title}</p>
    `;

    if (card.type === "tags") {
      inner += `<p class="lc-body">${card.body}</p>`;
      inner += `<div class="lc-tags">${card.tags.map((t) => `<span class="lc-tag">${t}</span>`).join("")}</div>`;
    } else if (card.type === "list") {
      inner += `<div class="music-list">${card.items
        .map(
          (m) => `
          <div class="music-row">
            <span class="music-name">${m.name}</span>
            <span class="music-sub">${m.sub}</span>
          </div>`,
        )
        .join("")}</div>`;
    } else if (card.type === "resume") {
      inner += `<p class="lc-body">${card.body}</p>`;
      inner += `<a href="${card.file}" download class="resume-dl" aria-label="Download resume PDF">&#x2193; Download PDF</a>`;
    }

    el.innerHTML = inner;
    grid.appendChild(el);
  });
}

/* ══════════════════════════════════════════════════════════════════════
   BUILD BOOKS SECTION
══════════════════════════════════════════════════════════════════════ */
function buildBooks() {
  // Currently reading
  const currentlyEl = document.getElementById("books-currently");
  BOOKS.currently_reading.forEach((book) => {
    const el = document.createElement("div");
    el.className = "book-current";
    el.innerHTML = `
      <p class="bc-title">${book.title}</p>
      <p class="bc-author">${book.author}</p>
      <p class="bc-note">${book.note}</p>
      <div class="bc-progress-row">
        <div class="bc-progress-track">
          <div class="bc-progress-fill" style="width: ${Math.min(100, Math.max(0, book.progress))}%"></div>
        </div>
        <span class="bc-progress-pct">${book.progress}%</span>
      </div>
    `;
    currentlyEl.appendChild(el);
  });

  // Recommended
  const recEl = document.getElementById("books-rec");
  BOOKS.recommended.forEach((book) => {
    const el = document.createElement("div");
    el.className = "book-rec-item";
    el.innerHTML = `
      <div class="bri-spine" aria-hidden="true"></div>
      <div class="bri-text">
        <p class="bri-title">${book.title}</p>
        <p class="bri-author">${book.author}</p>
        <p class="bri-note">${book.note}</p>
      </div>
    `;
    recEl.appendChild(el);
  });
}

/* ══════════════════════════════════════════════════════════════════════
   FLICKR PHOTOS
   Lazy-loaded when the Photos tab is first visited.
   Uses Flickr's public JSON feed — no API key needed.
   Requires FLICKR_NSID to be set in content.js.
══════════════════════════════════════════════════════════════════════ */
let photosLoaded = false;

async function loadFlickrPhotos() {
  const grid = document.getElementById("photos-grid");
  const status = document.getElementById("photos-status");

  if (!FLICKR_NSID) {
    status.innerHTML = `Add your Flickr NSID to <code>js/content.js</code> to display your photos here.<br>
      <small style="opacity:0.7">See the comment above <code>FLICKR_NSID</code> for step-by-step instructions.</small>`;
    return;
  }

  try {
    const url = `https://www.flickr.com/services/feeds/photos_public.gne?id=${FLICKR_NSID}&format=json&nojsoncallback=1`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Network response was not ok");
    const data = await res.json();

    // Remove loading text
    if (status) status.remove();

    if (!data.items || data.items.length === 0) {
      grid.innerHTML = `<p class="photos-status">No public photos found for this Flickr account.</p>`;
      return;
    }

    data.items.forEach((photo) => {
      // Flickr feed gives _m (240px thumbnails) — upgrade to _b (1024px) for quality
      const imgSrc = photo.media.m.replace("_m.jpg", "_b.jpg");

      const a = document.createElement("a");
      a.href = photo.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "photo-item";
      a.setAttribute("aria-label", photo.title || "View photo on Flickr");
      a.innerHTML = `
        <img src="${imgSrc}" alt="${photo.title ? photo.title.replace(/"/g, "&quot;") : ""}" loading="lazy">
        <div class="photo-overlay">${photo.title ? `<span>${photo.title}</span>` : ""}</div>
      `;
      grid.appendChild(a);
    });
  } catch {
    if (status)
      status.innerHTML = `Could not load photos from Flickr.<br>
      <small style="opacity:0.7">Check that your NSID is correct and your photostream is set to Public.</small>`;
  }
}

/* ══════════════════════════════════════════════════════════════════════
   INIT — run everything on page load
══════════════════════════════════════════════════════════════════════ */
buildTicker();
buildProjects();
buildExperience();
buildLife();
buildBooks();
