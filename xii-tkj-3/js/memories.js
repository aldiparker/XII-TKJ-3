/* ==========================================================================
   XII TKJ 3 — memories.js
   "Memories From Our Galaxy": cosmic photo gallery + fullscreen lightbox.
   ========================================================================== */

/* --------------------------------------------------------------------
   1. DATA MEMORIES — EDIT DI SINI
   Ganti "photo" dengan path gambar asli (contoh: "assets/memories/memory1.jpeg")
   bila sudah tersedia. Kosongkan untuk menampilkan placeholder holografik.
   -------------------------------------------------------------------- */

// Isi "photo" dengan path file (mis. "assets/memories/memory1.jpeg") setelah foto asli ditambahkan.
// Selama kosong "", card menampilkan placeholder holografik agar layout tetap rapi.
const memories = [
  { id: 1, photo: "", caption: "Momen kebersamaan kelas XII TKJ 3" },
  { id: 2, photo: "", caption: "Kegiatan praktik jaringan" },
  { id: 3, photo: "", caption: "Perjalanan menuju kelulusan" },
  { id: 4, photo: "", caption: "Tawa dan cerita satu galaksi" },
];

const cameraIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';

let activeIndex = 0;

/* --------------------------------------------------------------------
   2. RENDER GALLERY
   -------------------------------------------------------------------- */

(function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  grid.innerHTML = memories
    .map(
      (m, i) => `
      <div class="memory-card reveal-scale" data-index="${i}" tabindex="0" role="button" aria-label="Buka ${m.caption}">
        <div class="memory-card__frame" style="${frameStyle(m)}">
          ${m.photo ? "" : cameraIcon}
        </div>
        <div class="memory-card__caption">${m.caption}</div>
      </div>`
    )
    .join("");

  if (typeof initScrollReveal === "function") initScrollReveal(".memory-card");

  grid.querySelectorAll(".memory-card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(parseInt(card.dataset.index, 10)));
    card.addEventListener("keypress", (e) => {
      if (e.key === "Enter") openLightbox(parseInt(card.dataset.index, 10));
    });
  });
})();

function frameStyle(m) {
  if (!m.photo) return "";
  return `background-image:url('${m.photo}');background-size:cover;background-position:center;`;
}

/* --------------------------------------------------------------------
   3. LIGHTBOX — fullscreen, prev/next, keyboard nav
   -------------------------------------------------------------------- */

function openLightbox(index) {
  activeIndex = index;
  const overlay = document.getElementById("lightbox");
  if (!overlay) return;
  renderLightbox();
  overlay.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeLightbox() {
  const overlay = document.getElementById("lightbox");
  if (!overlay) return;
  overlay.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

function renderLightbox() {
  const m = memories[activeIndex];
  const frame = document.getElementById("lightboxFrame");
  const caption = document.getElementById("lightboxCaption");
  if (!frame) return;
  frame.style.cssText = m.photo
    ? `background-image:url('${m.photo}');background-size:cover;background-position:center;`
    : "";
  frame.innerHTML = m.photo ? "" : cameraIcon;
  if (caption) caption.textContent = `${m.caption} — ${activeIndex + 1} / ${memories.length}`;
}

function nextMemory() {
  activeIndex = (activeIndex + 1) % memories.length;
  renderLightbox();
}
function prevMemory() {
  activeIndex = (activeIndex - 1 + memories.length) % memories.length;
  renderLightbox();
}

(function lightboxControls() {
  const overlay = document.getElementById("lightbox");
  if (!overlay) return;
  const closeBtn = document.getElementById("lightboxClose");
  const nextBtn = document.getElementById("lightboxNext");
  const prevBtn = document.getElementById("lightboxPrev");

  closeBtn && closeBtn.addEventListener("click", closeLightbox);
  nextBtn && nextBtn.addEventListener("click", nextMemory);
  prevBtn && prevBtn.addEventListener("click", prevMemory);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextMemory();
    if (e.key === "ArrowLeft") prevMemory();
  });
})();
