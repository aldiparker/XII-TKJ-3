/* ==========================================================================
   XII TKJ 3 — schedule.js
   "Mission Control": Cleaning Crew (piket) + Academic Orbit (roster).
   Semua data disimpan di object/array di bawah agar mudah diedit.
   ========================================================================== */

/* --------------------------------------------------------------------
   1. DATA PIKET — EDIT DI SINI (5 hari x 8 nama)
   -------------------------------------------------------------------- */

const piketSchedule = {
  Senin:  Array.from({ length: 8 }, (_, i) => `Nama Siswa ${i + 1}`),
  Selasa: Array.from({ length: 8 }, (_, i) => `Nama Siswa ${i + 9}`),
  Rabu:   Array.from({ length: 8 }, (_, i) => `Nama Siswa ${i + 17}`),
  Kamis:  Array.from({ length: 8 }, (_, i) => `Nama Siswa ${i + 25}`),
  Jumat:  Array.from({ length: 8 }, (_, i) => `Nama Siswa ${i + 33}`),
};

const piketIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20l6-6M14 4l6 6-9 9H5v-6z"/></svg>';

/* --------------------------------------------------------------------
   2. DATA ROSTER PELAJARAN — EDIT DI SINI
   -------------------------------------------------------------------- */

const rosterSchedule = {
  Senin: [
    { time: "07:00 - 08:00", subject: "Upacara & Pengarahan", teacher: "Wali Kelas" },
    { time: "08:00 - 09:30", subject: "Mata Pelajaran 1", teacher: "Nama Guru" },
    { time: "09:30 - 11:00", subject: "Mata Pelajaran 2", teacher: "Nama Guru" },
    { time: "11:00 - 12:30", subject: "Mata Pelajaran 3", teacher: "Nama Guru" },
    { time: "13:00 - 14:30", subject: "Mata Pelajaran 4", teacher: "Nama Guru" },
  ],
  Selasa: [
    { time: "07:00 - 08:30", subject: "Mata Pelajaran 1", teacher: "Nama Guru" },
    { time: "08:30 - 10:00", subject: "Mata Pelajaran 2", teacher: "Nama Guru" },
    { time: "10:00 - 11:30", subject: "Mata Pelajaran 3", teacher: "Nama Guru" },
    { time: "13:00 - 14:30", subject: "Mata Pelajaran 4", teacher: "Nama Guru" },
  ],
  Rabu: [
    { time: "07:00 - 08:30", subject: "Mata Pelajaran 1", teacher: "Nama Guru" },
    { time: "08:30 - 10:00", subject: "Mata Pelajaran 2", teacher: "Nama Guru" },
    { time: "10:00 - 11:30", subject: "Mata Pelajaran 3", teacher: "Nama Guru" },
    { time: "13:00 - 14:30", subject: "Praktik Kejuruan (TKJ)", teacher: "Nama Guru" },
  ],
  Kamis: [
    { time: "07:00 - 08:30", subject: "Mata Pelajaran 1", teacher: "Nama Guru" },
    { time: "08:30 - 10:00", subject: "Mata Pelajaran 2", teacher: "Nama Guru" },
    { time: "10:00 - 11:30", subject: "Mata Pelajaran 3", teacher: "Nama Guru" },
    { time: "13:00 - 14:30", subject: "Mata Pelajaran 4", teacher: "Nama Guru" },
  ],
  Jumat: [
    { time: "07:00 - 08:30", subject: "Mata Pelajaran 1", teacher: "Nama Guru" },
    { time: "08:30 - 10:00", subject: "Mata Pelajaran 2", teacher: "Nama Guru" },
    { time: "10:00 - 11:00", subject: "Senam / Kebersihan", teacher: "Nama Guru" },
  ],
};

/* --------------------------------------------------------------------
   3. RENDER — Cleaning Crew
   -------------------------------------------------------------------- */

(function renderPiket() {
  const grid = document.getElementById("piketGrid");
  if (!grid) return;

  grid.innerHTML = Object.entries(piketSchedule)
    .map(
      ([day, names]) => `
      <div class="piket-card">
        <div class="piket-card__orbit"></div>
        <div class="piket-card__day">${piketIcon} ${day.toUpperCase()}</div>
        <div class="piket-card__count">${names.length} CREW ASSIGNED</div>
        <ul class="piket-card__list">
          ${names.map((n) => `<li>${n}</li>`).join("")}
        </ul>
      </div>`
    )
    .join("");

  if (typeof initScrollReveal === "function") initScrollReveal(".piket-card");
})();

/* --------------------------------------------------------------------
   4. RENDER — Academic Orbit (tab per hari, tanpa reload)
   -------------------------------------------------------------------- */

(function academicOrbit() {
  const tabsWrap = document.getElementById("dayTabs");
  const panel = document.getElementById("rosterPanel");
  if (!tabsWrap || !panel) return;

  const days = Object.keys(rosterSchedule);

  tabsWrap.innerHTML = days
    .map((d, i) => `<button class="day-tab${i === 0 ? " active" : ""}" data-day="${d}">${d}</button>`)
    .join("");

  function renderRoster(day) {
    const rows = rosterSchedule[day] || [];
    panel.innerHTML = `
      <div class="roster-table">
        <div class="roster-row roster-row--head">
          <span>Jam</span><span>Mata Pelajaran</span><span style="text-align:right">Guru</span>
        </div>
        ${rows
          .map(
            (r) => `
          <div class="roster-row">
            <span class="roster-row__time">${r.time}</span>
            <span class="roster-row__subject">${r.subject}</span>
            <span class="roster-row__teacher">${r.teacher}</span>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function switchDay(day, btn) {
    tabsWrap.querySelectorAll(".day-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    panel.classList.add("fade-out");
    setTimeout(() => {
      renderRoster(day);
      panel.classList.remove("fade-out");
      panel.classList.add("fade-in");
      setTimeout(() => panel.classList.remove("fade-in"), 420);
    }, 220);
  }

  tabsWrap.querySelectorAll(".day-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchDay(btn.dataset.day, btn));
  });

  renderRoster(days[0]);
})();
