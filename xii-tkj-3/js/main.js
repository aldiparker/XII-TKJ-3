/* ==========================================================================
   XII TKJ 3 — main.js
   Loading screen, galaxy background animation, navbar, hero parallax,
   scroll reveal, struktur kelas & data 40 siswa (crew), student modal.
   Semua data ada di bawah agar mudah diedit tanpa menyentuh HTML.
   ========================================================================== */

/* --------------------------------------------------------------------
   1. DATA — EDIT DI SINI
   -------------------------------------------------------------------- */

// Struktur kelas / "Command Center". Ganti "name" dan tambahkan "photo" (path gambar) bila ada.
const classStructure = [
  { role: "Wali Kelas",          name: "Nama Wali Kelas",        icon: "compass" },
  { role: "Ketua Kelas",         name: "Nama Ketua Kelas",       icon: "star" },
  { role: "Wakil Ketua Kelas",   name: "Nama Wakil Ketua",       icon: "shield" },
  { role: "Sekretaris",          name: "Nama Sekretaris",        icon: "clipboard" },
  { role: "Bendahara",           name: "Nama Bendahara",         icon: "coin" },
  { role: "Keamanan",            name: "Nama Petugas Keamanan",  icon: "radar" },
  { role: "Humas",               name: "Nama Humas",             icon: "signal" },
];

// 40 siswa "The Crew". Ganti name/nickname/photo sesuai data asli.
// photo: isi path gambar (contoh: "assets/students/student01.jpeg") jika sudah tersedia, kosongkan "" jika belum.
const students = Array.from({ length: 40 }, (_, i) => {
  const id = i + 1;
  const num = String(id).padStart(2, "0");
  return {
    id,
    name: `Nama Siswa ${num}`,
    nickname: "",
    photo: "",
    info: "Anggota kru XII TKJ 3. Data siswa dapat diedit melalui array `students` di js/main.js.",
  };
});

/* --------------------------------------------------------------------
   2. LOADING SCREEN
   -------------------------------------------------------------------- */

(function loadingScreen() {
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loaderBar");
  const pct = document.getElementById("loaderPct");
  if (!loader) return;

  document.body.classList.add("no-scroll");

  let progress = 0;
  const total = 100;
  const tick = () => {
    // laju acak agar terasa organik, seperti sedang "scanning" galaxy
    progress += Math.random() * 14 + 4;
    if (progress >= total) progress = total;
    if (bar) bar.style.width = progress + "%";
    if (pct) pct.textContent = Math.floor(progress) + "%";

    if (progress < total) {
      setTimeout(tick, 140 + Math.random() * 120);
    } else {
      setTimeout(() => {
        loader.classList.add("zoom");
        setTimeout(() => {
          loader.classList.add("hide");
          document.body.classList.remove("no-scroll");
        }, 700);
      }, 260);
    }
  };
  tick();
})();

/* --------------------------------------------------------------------
   3. GALAXY / STARFIELD CANVAS (ringan, pakai transform & opacity)
   -------------------------------------------------------------------- */

(function starfield() {
  const canvas = document.getElementById("stars-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, stars, dust;
  let mouseX = 0.5, mouseY = 0.5;

  function resize() {
    w = canvas.width = canvas.offsetWidth * devicePixelRatio;
    h = canvas.height = canvas.offsetHeight * devicePixelRatio;
  }

  function buildStars() {
    const count = Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 * devicePixelRatio + 0.3,
      baseAlpha: Math.random() * 0.6 + 0.25,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
      depth: Math.random() * 0.6 + 0.2, // untuk parallax mouse
    }));
    dust = Array.from({ length: Math.floor(count / 6) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 * devicePixelRatio + 1,
      alpha: Math.random() * 0.12 + 0.03,
      depth: Math.random() * 0.3 + 0.1,
    }));
  }

  let t = 0;
  function draw() {
    t += 1;
    ctx.clearRect(0, 0, w, h);

    const offX = (mouseX - 0.5) * 18 * devicePixelRatio;
    const offY = (mouseY - 0.5) * 18 * devicePixelRatio;

    dust.forEach((d) => {
      ctx.beginPath();
      ctx.fillStyle = `rgba(120,170,255,${d.alpha})`;
      ctx.arc(d.x + offX * d.depth, d.y + offY * d.depth, d.r, 0, Math.PI * 2);
      ctx.fill();
    });

    stars.forEach((s) => {
      const twinkle = Math.sin(t * s.twinkleSpeed + s.phase) * 0.35 + 0.65;
      ctx.beginPath();
      ctx.fillStyle = `rgba(234,242,255,${s.baseAlpha * twinkle})`;
      ctx.arc(s.x + offX * s.depth, s.y + offY * s.depth, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  function init() {
    resize();
    buildStars();
  }

  window.addEventListener("resize", init);
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
  });

  init();
  draw();
})();

/* --------------------------------------------------------------------
   4. SHOOTING STARS (random, ringan)
   -------------------------------------------------------------------- */

(function shootingStars() {
  const bg = document.querySelector(".space-bg");
  if (!bg) return;

  function spawn() {
    const star = document.createElement("div");
    star.className = "shooting-star";
    const top = Math.random() * 60;
    const left = Math.random() * 70 + 10;
    const angle = 15 + Math.random() * 10;
    star.style.top = top + "%";
    star.style.left = left + "%";
    star.style.transform = `rotate(${angle}deg)`;
    bg.appendChild(star);

    star.animate(
      [
        { transform: `translate(0,0) rotate(${angle}deg)`, opacity: 0 },
        { transform: `translate(-40px, 20px) rotate(${angle}deg)`, opacity: 1, offset: 0.1 },
        { transform: `translate(-320px, 160px) rotate(${angle}deg)`, opacity: 0 },
      ],
      { duration: 1300 + Math.random() * 500, easing: "ease-in" }
    ).onfinish = () => star.remove();
  }

  setInterval(() => {
    if (Math.random() > 0.55) spawn();
  }, 2600);
})();

/* --------------------------------------------------------------------
   5. NAVBAR — sticky glass, hamburger, active link
   -------------------------------------------------------------------- */

(function navbar() {
  const nav = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!nav) return;

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("open");
      menu.classList.toggle("open");
    });
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        toggle.classList.remove("open");
        menu.classList.remove("open");
      })
    );
  }
})();

/* --------------------------------------------------------------------
   6. HERO PARALLAX (desktop mouse + scroll)
   -------------------------------------------------------------------- */

(function heroParallax() {
  const heroBg = document.querySelector(".hero__bg");
  if (!heroBg) return;

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      heroBg.style.transform = `translateY(${y * 0.28}px) scale(1.06)`;
    }
  });

  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    heroBg.style.marginLeft = x + "px";
    heroBg.style.marginTop = y + "px";
  });

  const exploreBtn = document.getElementById("exploreBtn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById("command-center");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }
})();

/* --------------------------------------------------------------------
   7. SCROLL REVEAL — IntersectionObserver
   -------------------------------------------------------------------- */

function initScrollReveal(selector = ".reveal, .crew-card, .student-card, .piket-card, .memory-card") {
  const items = document.querySelectorAll(selector);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* --------------------------------------------------------------------
   8. ICONS (inline SVG, ringan tanpa dependency eksternal)
   -------------------------------------------------------------------- */

const icons = {
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15 9l-3 6-3-1.5L12 9z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3L22 9.3l-5 4.6L18.4 21 12 17.3 5.6 21 7 13.9 2 9.3l7.1-1z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V2h6v2"/><path d="M9 11h6M9 15h6"/></svg>',
  coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M9 12h6M12 9v6"/></svg>',
  radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M21 12h-2"/></svg>',
  signal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12a7 7 0 0110 0M2 8a12 12 0 0116 0"/><circle cx="12" cy="16" r="1.6" fill="currentColor" stroke="none"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
};

/* --------------------------------------------------------------------
   9. RENDER — Command Center (struktur kelas)
   -------------------------------------------------------------------- */

(function renderStructure() {
  const grid = document.getElementById("commandGrid");
  if (!grid) return;

  grid.innerHTML = classStructure
    .map(
      (m) => `
      <div class="crew-card reveal-up">
        <div class="crew-card__icon">${icons[m.icon] || icons.star}</div>
        <div class="crew-card__avatar">${initials(m.name)}</div>
        <div class="crew-card__role">${m.role}</div>
        <div class="crew-card__name">${m.name}</div>
      </div>`
    )
    .join("");

  initScrollReveal(".crew-card");
})();

/* --------------------------------------------------------------------
   10. RENDER — The Crew (40 siswa) + search + modal
   -------------------------------------------------------------------- */

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

(function renderStudents() {
  const grid = document.getElementById("studentGrid");
  const searchInput = document.getElementById("crewSearch");
  if (!grid) return;

  function render(list) {
    grid.innerHTML = list
      .map(
        (s) => `
        <div class="student-card reveal-scale" data-id="${s.id}" tabindex="0" role="button" aria-label="Lihat detail ${s.name}">
          <span class="student-card__num">CREW-${String(s.id).padStart(2, "0")}</span>
          <div class="student-card__avatar">${
            s.photo ? `<img src="${s.photo}" alt="${s.name}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;">` : initials(s.name)
          }</div>
          <div class="student-card__name">${s.name}</div>
          ${s.nickname ? `<div class="student-card__nick">"${s.nickname}"</div>` : `<div class="student-card__nick">Student ${String(s.id).padStart(2, "0")}</div>`}
        </div>`
      )
      .join("");

    initScrollReveal(".student-card");

    grid.querySelectorAll(".student-card").forEach((card) => {
      card.addEventListener("click", () => openStudentModal(card.dataset.id));
      card.addEventListener("keypress", (e) => {
        if (e.key === "Enter") openStudentModal(card.dataset.id);
      });
    });
  }

  render(students);

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      const filtered = students.filter((s) => s.name.toLowerCase().includes(q));
      render(filtered);
    });
  }
})();

/* --------------------------------------------------------------------
   11. STUDENT MODAL
   -------------------------------------------------------------------- */

function openStudentModal(id) {
  const s = students.find((st) => st.id == id);
  if (!s) return;
  const overlay = document.getElementById("studentModalOverlay");
  const avatar = document.getElementById("modalAvatar");
  const name = document.getElementById("modalName");
  const idEl = document.getElementById("modalId");
  const info = document.getElementById("modalInfo");
  if (!overlay) return;

  avatar.innerHTML = s.photo
    ? `<img src="${s.photo}" alt="${s.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
    : initials(s.name);
  name.textContent = s.name;
  idEl.textContent = `CREW-${String(s.id).padStart(2, "0")}`;
  info.textContent = s.info;

  overlay.classList.add("open");
  document.body.classList.add("no-scroll");
}

(function studentModalClose() {
  const overlay = document.getElementById("studentModalOverlay");
  if (!overlay) return;
  const closeBtn = document.getElementById("modalClose");

  function close() {
    overlay.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }

  closeBtn && closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
})();

/* --------------------------------------------------------------------
   12. Generic reveal untuk elemen non-card (.reveal)
   -------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal(".reveal");
});
