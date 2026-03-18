/* ──────────────────────────────────────────
   Fairfield University Third-Space Index
   ────────────────────────────────────────── */

// ── Map Setup ──
const map = L.map("map", {
  center: [41.2042, -73.2375],
  zoom: 17,
  zoomControl: false,
});

L.control.zoom({ position: "bottomright" }).addTo(map);

// Dark-themed tile layer
L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
  attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
  maxZoom: 20,
}).addTo(map);

// ── State ──
const filters = {};
DIMENSIONS.forEach(d => filters[d.key] = 0);

const markers = [];
let activePreset = null;

// ── Build Sliders ──
const sliderContainer = document.getElementById("slider-container");

DIMENSIONS.forEach(dim => {
  const row = document.createElement("div");
  row.className = "slider-row";
  row.innerHTML = `
    <div class="slider-label">
      <span>${dim.icon} ${dim.label}</span>
      <span class="slider-value" id="val-${dim.key}">0</span>
    </div>
    <input type="range" min="0" max="10" value="0" id="slider-${dim.key}" />
    <div class="slider-range-labels">
      <span>${dim.lowLabel}</span>
      <span>${dim.highLabel}</span>
    </div>
  `;
  sliderContainer.appendChild(row);

  const slider = row.querySelector("input");
  const valDisplay = row.querySelector(".slider-value");

  slider.addEventListener("input", () => {
    const v = parseInt(slider.value);
    filters[dim.key] = v;
    valDisplay.textContent = v;
    activePreset = null;
    document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
    applyFilters();
  });
});

// ── Build Markers ──
LOCATIONS.forEach(loc => {
  const icon = L.divIcon({
    className: "",
    html: `<div class="custom-marker" data-id="${loc.id}">${loc.id}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });

  const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map);

  marker.bindPopup(`
    <div class="popup-name">${loc.name}</div>
    <div class="popup-hint">Click for details</div>
  `, { closeButton: false, offset: [0, -10] });

  marker.on("click", () => openDetail(loc));
  marker.on("mouseover", () => marker.openPopup());
  marker.on("mouseout", () => marker.closePopup());

  markers.push({ marker, location: loc });
});

// ── Filter Logic ──
function applyFilters() {
  let visible = 0;

  markers.forEach(({ marker, location }) => {
    const el = marker.getElement();
    if (!el) return;
    const pin = el.querySelector(".custom-marker");
    if (!pin) return;

    const passes = DIMENSIONS.every(dim => location.scores[dim.key] >= filters[dim.key]);

    if (passes) {
      pin.classList.remove("filtered-out");
      visible++;
    } else {
      pin.classList.add("filtered-out");
    }
  });

  document.getElementById("count").textContent = visible;

  const emptyState = document.getElementById("empty-state");
  if (visible === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }
}

// ── Presets ──
document.querySelectorAll(".preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.preset;

    if (activePreset === key) {
      // Toggle off
      activePreset = null;
      btn.classList.remove("active");
      DIMENSIONS.forEach(dim => {
        filters[dim.key] = 0;
        document.getElementById(`slider-${dim.key}`).value = 0;
        document.getElementById(`val-${dim.key}`).textContent = "0";
      });
    } else {
      activePreset = key;
      document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const preset = PRESETS[key];
      DIMENSIONS.forEach(dim => {
        const v = preset[dim.key] || 0;
        filters[dim.key] = v;
        document.getElementById(`slider-${dim.key}`).value = v;
        document.getElementById(`val-${dim.key}`).textContent = v;
      });
    }

    applyFilters();
  });
});

// ── Reset ──
document.getElementById("reset-btn").addEventListener("click", () => {
  activePreset = null;
  document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
  DIMENSIONS.forEach(dim => {
    filters[dim.key] = 0;
    document.getElementById(`slider-${dim.key}`).value = 0;
    document.getElementById(`val-${dim.key}`).textContent = "0";
  });
  applyFilters();
  closeDetail();
});

// ── Detail Panel ──
const detailPanel = document.getElementById("detail-panel");
const detailContent = document.getElementById("detail-content");

function scoreColor(val) {
  if (val <= 3) return "var(--red)";
  if (val <= 6) return "var(--orange)";
  return "var(--green)";
}

function openDetail(loc) {
  const scoreRows = DIMENSIONS.map(dim => {
    const val = loc.scores[dim.key];
    return `
      <div class="score-row">
        <span class="score-icon">${dim.icon}</span>
        <span class="score-name">${dim.label}</span>
        <div class="score-bar-track">
          <div class="score-bar-fill" style="width: ${val * 10}%; background: ${scoreColor(val)};"></div>
        </div>
        <span class="score-number" style="color: ${scoreColor(val)}">${val}</span>
      </div>
    `;
  }).join("");

  const n = loc.notes;
  const seatingBadge = n.seatingType === "movable"
    ? `<span class="seating-badge movable">Movable Seating</span>`
    : `<span class="seating-badge fixed">Fixed Seating</span>`;

  detailContent.innerHTML = `
    <div class="detail-header">
      <h2>${loc.name}</h2>
    </div>

    <div class="score-grid">
      ${scoreRows}
    </div>

    <div class="detail-notes">
      <div class="note-card">
        <h4>Noise Character</h4>
        <p>${n.noiseType}</p>
      </div>

      <div class="note-card">
        <h4>Seating</h4>
        ${seatingBadge}
        <p>${n.seatingDetail}</p>
      </div>

      <div class="note-card">
        <h4>WiFi</h4>
        <div class="wifi-info">
          <span>Network: <strong>${n.wifi.network}</strong></span>
          <span>Password: <strong>${n.wifi.password}</strong></span>
        </div>
      </div>

      <div class="note-card">
        <h4>Drinks & Snacks</h4>
        <p>${n.snackInfo}</p>
      </div>

      <div class="note-card">
        <h4>Good to Know</h4>
        <p>${n.additionalNotes}</p>
      </div>
    </div>
  `;

  detailPanel.classList.remove("hidden");
}

function closeDetail() {
  detailPanel.classList.add("hidden");
}

document.getElementById("detail-close").addEventListener("click", closeDetail);

// Close detail panel when clicking on the map (not a marker)
map.on("click", closeDetail);

// ── Keyboard ──
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeDetail();
});
