(() => {
  const STORAGE_KEY = "home_iron_state_v1";

  const defaultState = {
    week: 1,
    day: getTodayKey(),
    completed: {}, // { "w1-mon-exId": true }
    logs: {}, // { "w1-mon-exId": { weight: "10kg", sets: "3", reps: "12" } }
    warmups: {} // { "w1-mon-0": true }
  };

  let state = loadState();
  let activeFilter = "all";
  let searchQuery = "";

  // DOM refs
  const dayStripEl = document.getElementById("dayStrip");
  const daySummaryEl = document.getElementById("daySummary");
  const filterPillsEl = document.getElementById("filterPills");
  const workoutContentEl = document.getElementById("workoutContent");
  const searchInputEl = document.getElementById("searchInput");
  const weekBtns = document.querySelectorAll(".week-btn");

  // Lightbox refs
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImgEl = document.getElementById("lightboxImg");
  const lightboxCaptionEl = document.getElementById("lightboxCaption");
  const lightboxCloseEl = document.getElementById("lightboxClose");

  // Timer state
  let timerDuration = 60;
  let timerRemaining = 60;
  let timerInterval = null;
  const timerDisplayEl = document.getElementById("timerDisplay");
  const timerToggleBtn = document.getElementById("timerToggleBtn");
  const timerResetBtn = document.getElementById("timerResetBtn");

  function getTodayKey() {
    const map = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    return map[new Date().getDay()] || "mon";
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        completed: parsed.completed || {},
        logs: parsed.logs || {},
        warmups: parsed.warmups || {}
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function itemKey(exId) {
    return `w${state.week}-${state.day}-${exId}`;
  }

  function getCurrentDayObj() {
    return WEEK_SCHEDULE.find((d) => d.key === state.day) || WEEK_SCHEDULE[0];
  }

  function getDayExercises(dayObj) {
    if (dayObj.isRest) return [];
    const split = SPLITS[dayObj.splitKey];
    const all = [];
    for (const sec of split.sections) {
      for (const grp of sec.groups) {
        for (const ex of grp.exercises) {
          all.push(ex);
        }
      }
    }
    return all;
  }

  function getWeekStats(weekNum) {
    let total = 0;
    let done = 0;
    for (const dayObj of WEEK_SCHEDULE) {
      if (dayObj.isRest) continue;
      const exs = getDayExercises(dayObj);
      total += exs.length;
      done += exs.filter((ex) => state.completed[`w${weekNum}-${dayObj.key}-${ex.id}`]).length;
    }
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function renderWeekButtons() {
    weekBtns.forEach((btn) => {
      const wk = Number(btn.dataset.week);
      btn.classList.toggle("active", wk === state.week);
    });
  }

  function renderDayStrip() {
    const todayKey = getTodayKey();
    dayStripEl.innerHTML = WEEK_SCHEDULE.map((d) => {
      const split = d.isRest ? d : SPLITS[d.splitKey];
      const isActive = d.key === state.day;
      const isToday = d.key === todayKey;
      const exs = getDayExercises(d);
      const done = exs.filter((ex) => state.completed[`w${state.week}-${d.key}-${ex.id}`]).length;
      const isDayComplete = !d.isRest && exs.length > 0 && done === exs.length;

      return `
        <button class="day-pill ${isActive ? "active" : ""} ${isDayComplete ? "day-done" : ""}" data-day="${d.key}" type="button">
          <span class="day-pill-top">
            <span>${d.dayName}</span>
            ${isDayComplete ? '<span class="done-badge" title="Completed">✓</span>' : isToday ? '<span class="today-dot" title="Today"></span>' : ""}
          </span>
          <span class="day-pill-sub">${split.shortLabel}</span>
        </button>
      `;
    }).join("");
  }

  function renderSummary() {
    const dayObj = getCurrentDayObj();
    const wkStats = getWeekStats(state.week);

    if (dayObj.isRest) {
      daySummaryEl.innerHTML = `
        <div class="summary-header">
          <div>
            <span class="summary-badge">Week ${state.week} • ${dayObj.fullDay} • ${dayObj.badge}</span>
            <h2 class="summary-title">${dayObj.title}</h2>
            <p class="summary-note">${dayObj.note}</p>
          </div>
          <div class="summary-actions">
            <button class="btn-ghost" id="exportBtn" type="button">Export Log</button>
          </div>
        </div>
        <div class="week-stats-row">
          <span>Week ${state.week} Total: <strong>${wkStats.done}/${wkStats.total}</strong> exercises (${wkStats.pct}%)</span>
        </div>
      `;
      bindExportBtn();
      return;
    }

    const split = SPLITS[dayObj.splitKey];
    const allEx = getDayExercises(dayObj);
    const doneCount = allEx.filter((ex) => state.completed[itemKey(ex.id)]).length;
    const pct = allEx.length ? Math.round((doneCount / allEx.length) * 100) : 0;

    daySummaryEl.innerHTML = `
      <div class="summary-header">
        <div>
          <span class="summary-badge">Week ${state.week} • ${dayObj.fullDay} (${dayObj.cycleLabel}) • ${split.badge}</span>
          <h2 class="summary-title">${split.title}</h2>
          <p class="summary-note">${split.note}</p>
        </div>
        <div class="summary-actions">
          <button class="btn-ghost" id="exportBtn" type="button">Export</button>
          <button class="btn-ghost" id="resetDayBtn" type="button">Reset Day</button>
        </div>
      </div>
      <div class="progress-wrap">
        <div class="progress-meta">
          <span>Today: ${doneCount} of ${allEx.length} exercises</span>
          <strong>${pct}%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>
      </div>
      <div class="week-stats-row">
        <span>Week ${state.week} Overall: <strong>${wkStats.done}/${wkStats.total}</strong> (${wkStats.pct}%)</span>
      </div>
    `;

    document.getElementById("resetDayBtn")?.addEventListener("click", () => {
      allEx.forEach((ex) => {
        delete state.completed[itemKey(ex.id)];
      });
      saveState();
      render();
    });
    bindExportBtn();
  }

  function bindExportBtn() {
    document.getElementById("exportBtn")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `home-iron-log-week${state.week}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  function renderFilterPills() {
    const dayObj = getCurrentDayObj();
    if (dayObj.isRest) {
      filterPillsEl.innerHTML = "";
      return;
    }
    const split = SPLITS[dayObj.splitKey];
    const pills = [{ id: "all", label: "All Muscles" }].concat(
      split.sections.map((s) => ({ id: s.id, label: `${s.icon} ${s.name}` }))
    );

    filterPillsEl.innerHTML = pills
      .map(
        (p) => `
      <button class="filter-pill ${activeFilter === p.id ? "active" : ""}" data-filter="${p.id}" type="button">
        ${p.label}
      </button>
    `
      )
      .join("");
  }

  function renderWarmupCooldown(split) {
    if (!split.warmup?.length && !split.cooldown?.length) return "";
    const warmupItems = (split.warmup || [])
      .map((item, idx) => {
        const k = `w${state.week}-${state.day}-wu-${idx}`;
        const checked = Boolean(state.warmups[k]);
        return `
          <label class="protocol-item ${checked ? "done" : ""}">
            <input type="checkbox" class="wu-check" data-wu-key="${k}" ${checked ? "checked" : ""} />
            <span>${escapeHtml(item)}</span>
          </label>
        `;
      })
      .join("");

    const cooldownItems = (split.cooldown || [])
      .map((item) => `<li class="cooldown-li">🧘 ${escapeHtml(item)}</li>`)
      .join("");

    return `
      <details class="protocol-card">
        <summary class="protocol-summary">
          <span>🔥 5-Min Warm-Up &amp; Post-Workout Stretch</span>
          <span class="protocol-hint">Tap to expand</span>
        </summary>
        <div class="protocol-body">
          <div>
            <h4 class="protocol-sub">Dynamic Warm-Up</h4>
            <div class="protocol-list">${warmupItems}</div>
          </div>
          <div>
            <h4 class="protocol-sub">Cool-Down Stretch</h4>
            <ul class="cooldown-list">${cooldownItems}</ul>
          </div>
        </div>
      </details>
    `;
  }

  function renderExerciseCard(ex) {
    const key = itemKey(ex.id);
    const isDone = Boolean(state.completed[key]);
    const savedLog = state.logs[key] || {};
    const weight = savedLog.weight ?? "";
    const sets = savedLog.sets ?? ex.defaultSets;
    const reps = savedLog.reps ?? ex.defaultReps;
    const equipClass = ex.equipment.toLowerCase() === "bodyweight" ? "bodyweight" : "dumbbell";
    const hasVideo = Boolean(ex.video);
    const hasGif = Boolean(ex.gif);

    return `
      <article class="exercise-card ${isDone ? "done" : ""}" data-ex-id="${ex.id}">
        <div class="ex-top">
          <input
            type="checkbox"
            class="ex-check"
            ${isDone ? "checked" : ""}
            aria-label="Mark ${escapeHtml(ex.name)} complete"
          />
          <div class="ex-main">
            <div class="ex-title-row">
              <h4 class="ex-name">${escapeHtml(ex.name)}</h4>
              <span class="equip-tag ${equipClass}">${escapeHtml(ex.equipment)}</span>
              ${ex.tempo ? `<span class="tempo-tag">Tempo ${escapeHtml(ex.tempo)}</span>` : ""}
            </div>
            <p class="ex-prescription">Target: ${escapeHtml(ex.defaultSets)} sets × ${escapeHtml(ex.defaultReps)} • Rest ${ex.restSec}s</p>
          </div>
        </div>

        <div class="ex-log">
          <div class="log-field">
            <label>Weight</label>
            <input type="text" class="log-input" data-field="weight" placeholder="e.g. 10 kg" value="${escapeHtml(weight)}" />
          </div>
          <div class="log-field">
            <label>Sets</label>
            <input type="text" class="log-input" data-field="sets" value="${escapeHtml(sets)}" />
          </div>
          <div class="log-field">
            <label>Reps</label>
            <input type="text" class="log-input" data-field="reps" value="${escapeHtml(reps)}" />
          </div>
        </div>

        <div class="ex-footer">
          <button class="demo-toggle" type="button" aria-expanded="false">
            ${hasGif || hasVideo ? "▶ 3D Demo & Form" : "💡 Form Cue"}
          </button>
          <button class="rest-quick" data-rest="${ex.restSec}" type="button">
            ⏱ ${ex.restSec}s Rest
          </button>
        </div>

        <div class="ex-details" hidden>
          <p class="ex-cue">${escapeHtml(ex.cue)}</p>
          ${ex.homeTip ? `<p class="ex-home-tip">🏠 <strong>Home Tip:</strong> ${escapeHtml(ex.homeTip)}</p>` : ""}
          ${
            hasGif
              ? `<div class="ex-media ex-gif-wrap">
                   <img src="${ex.gif}" alt="${escapeHtml(ex.name)} 3D muscle animation" loading="lazy" class="ex-gif" />
                 </div>`
              : hasVideo
              ? `<div class="ex-media">
                   <video controls playsinline loop muted preload="metadata" poster="${ex.poster || ""}">
                     <source src="${ex.video}" type="video/mp4" />
                   </video>
                 </div>`
              : ""
          }
        </div>
      </article>
    `;
  }

  function renderWorkoutContent() {
    const dayObj = getCurrentDayObj();

    if (dayObj.isRest) {
      workoutContentEl.innerHTML = `
        <div class="rest-card">
          <div style="font-size: 2.2rem;">🧘‍♂️</div>
          <h3>Recovery &amp; Mobility Day</h3>
          <p>Your muscles grow while you rest. Tomorrow (Monday) starts Week ${state.week === 1 ? "2" : "1"} with the same Dumbbell &amp; Bodyweight split.</p>
          <ul class="rest-list">
            <li>🚶 20–30 min brisk walk or light cardio</li>
            <li>🤸 10 min chest, hip flexor &amp; hamstring stretching</li>
            <li>💧 Hit your water &amp; protein targets</li>
            <li>😴 Aim for 7–8 hours of quality sleep</li>
          </ul>
        </div>
      `;
      return;
    }

    const split = SPLITS[dayObj.splitKey];
    const q = searchQuery.trim().toLowerCase();
    const protocolHtml = !q ? renderWarmupCooldown(split) : "";

    const sectionsHtml = split.sections
      .filter((sec) => activeFilter === "all" || activeFilter === sec.id)
      .map((sec) => {
        const filteredGroups = sec.groups
          .map((grp) => {
            const matchingEx = grp.exercises.filter((ex) => {
              if (!q) return true;
              return (
                ex.name.toLowerCase().includes(q) ||
                grp.target.toLowerCase().includes(q) ||
                sec.name.toLowerCase().includes(q) ||
                ex.equipment.toLowerCase().includes(q)
              );
            });
            return { ...grp, exercises: matchingEx };
          })
          .filter((grp) => grp.exercises.length > 0);

        if (filteredGroups.length === 0) return "";

        const anatomyHtml =
          !q && sec.anatomy?.length
            ? `<div class="anatomy-strip">
                ${sec.anatomy
                  .map(
                    (a) => `
                  <div class="anatomy-card zoomable-img" data-src="${a.src}" data-caption="${escapeHtml(a.caption)}">
                    <img src="${a.src}" alt="${escapeHtml(a.caption)}" loading="lazy" />
                    <div class="anatomy-caption">
                      <span>${escapeHtml(a.caption)}</span>
                      <span>🔍 Tap to zoom</span>
                    </div>
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : "";

        const groupsHtml = filteredGroups
          .map(
            (grp) => `
            <div class="target-group">
              <h3 class="target-label">${escapeHtml(grp.target)}</h3>
              <div class="exercise-grid">
                ${grp.exercises.map(renderExerciseCard).join("")}
              </div>
            </div>
          `
          )
          .join("");

        return `
          <section class="muscle-section">
            <div class="section-header">
              <h2 class="section-title"><span>${sec.icon}</span> ${escapeHtml(sec.name)}</h2>
            </div>
            ${anatomyHtml}
            ${groupsHtml}
          </section>
        `;
      })
      .join("");

    workoutContentEl.innerHTML =
      protocolHtml +
      (sectionsHtml ||
        `<div class="empty-state">No exercises matched "${escapeHtml(searchQuery)}". Try clearing your search.</div>`);
  }

  function render() {
    renderWeekButtons();
    renderDayStrip();
    renderSummary();
    renderFilterPills();
    renderWorkoutContent();
  }

  // Event Listeners
  weekBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.week = Number(btn.dataset.week);
      saveState();
      render();
    });
  });

  dayStripEl.addEventListener("click", (e) => {
    const pill = e.target.closest(".day-pill");
    if (!pill) return;
    state.day = pill.dataset.day;
    activeFilter = "all";
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  filterPillsEl.addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    activeFilter = pill.dataset.filter;
    renderFilterPills();
    renderWorkoutContent();
  });

  searchInputEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderWorkoutContent();
  });

  workoutContentEl.addEventListener("change", (e) => {
    if (e.target.classList.contains("ex-check")) {
      const card = e.target.closest(".exercise-card");
      const key = itemKey(card.dataset.exId);
      if (e.target.checked) {
        state.completed[key] = true;
      } else {
        delete state.completed[key];
      }
      saveState();
      card.classList.toggle("done", e.target.checked);
      renderSummary();
      renderDayStrip();
      return;
    }

    if (e.target.classList.contains("wu-check")) {
      const wuKey = e.target.dataset.wuKey;
      if (e.target.checked) {
        state.warmups[wuKey] = true;
      } else {
        delete state.warmups[wuKey];
      }
      saveState();
      e.target.closest(".protocol-item")?.classList.toggle("done", e.target.checked);
    }
  });

  workoutContentEl.addEventListener("input", (e) => {
    if (e.target.classList.contains("log-input")) {
      const card = e.target.closest(".exercise-card");
      const key = itemKey(card.dataset.exId);
      const field = e.target.dataset.field;
      state.logs[key] = state.logs[key] || {};
      state.logs[key][field] = e.target.value;
      saveState();
    }
  });

  workoutContentEl.addEventListener("click", (e) => {
    const demoBtn = e.target.closest(".demo-toggle");
    if (demoBtn) {
      const card = demoBtn.closest(".exercise-card");
      const details = card.querySelector(".ex-details");
      const isHidden = details.hasAttribute("hidden");
      if (isHidden) {
        details.removeAttribute("hidden");
        demoBtn.setAttribute("aria-expanded", "true");
        const vid = details.querySelector("video");
        if (vid) vid.play().catch(() => {});
      } else {
        details.setAttribute("hidden", "");
        demoBtn.setAttribute("aria-expanded", "false");
        const vid = details.querySelector("video");
        if (vid) vid.pause();
      }
      return;
    }

    const restBtn = e.target.closest(".rest-quick");
    if (restBtn) {
      const sec = Number(restBtn.dataset.rest) || 60;
      startTimer(sec);
      return;
    }

    const zoomEl = e.target.closest(".zoomable-img");
    if (zoomEl) {
      const src = zoomEl.dataset.src || zoomEl.getAttribute("src");
      const caption = zoomEl.dataset.caption || zoomEl.getAttribute("alt") || "";
      openLightbox(src, caption);
    }
  });

  // Lightbox
  function openLightbox(src, caption) {
    lightboxImgEl.src = src;
    lightboxImgEl.alt = caption;
    lightboxCaptionEl.textContent = caption;
    lightboxEl.removeAttribute("hidden");
  }

  function closeLightbox() {
    lightboxEl.setAttribute("hidden", "");
    lightboxImgEl.src = "";
  }

  lightboxCloseEl.addEventListener("click", closeLightbox);
  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightboxEl.hidden) closeLightbox();
  });

  // Rest Timer
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerDisplay() {
    timerDisplayEl.textContent = formatTime(timerRemaining);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerToggleBtn.textContent = "Start";
  }

  function startTimer(seconds) {
    if (typeof seconds === "number") {
      timerDuration = seconds;
      timerRemaining = seconds;
    }
    stopTimer();
    updateTimerDisplay();
    timerToggleBtn.textContent = "Pause";
    timerInterval = setInterval(() => {
      timerRemaining -= 1;
      updateTimerDisplay();
      if (timerRemaining <= 0) {
        stopTimer();
        timerRemaining = timerDuration;
        updateTimerDisplay();
        playBeep();
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      }
    }, 1000);
  }

  function playBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch {
      // Ignore audio errors
    }
  }

  document.querySelectorAll(".timer-preset").forEach((btn) => {
    btn.addEventListener("click", () => startTimer(Number(btn.dataset.seconds)));
  });

  timerToggleBtn.addEventListener("click", () => {
    if (timerInterval) {
      stopTimer();
    } else {
      startTimer();
    }
  });

  timerResetBtn.addEventListener("click", () => {
    stopTimer();
    timerRemaining = timerDuration;
    updateTimerDisplay();
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  updateTimerDisplay();
  render();
})();
