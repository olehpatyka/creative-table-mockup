const performanceOptions = ["None", "topperform", "scalable", "mid", "nichewin"];

const storageKey = "creative-table-records-v1";

const defaultRecords = [
  {
    key: "story-if-jeans-treadmill-0202",
    id: "IfYourJeans",
    type: "story",
    performance: "None",
    date: "2026-02-02",
    text: "If your jeans are getting tight, don't buy a bigger size.\nStarting Monday, February 2nd, we kick off Treadmill Workout Challenge for beginners who want to tone up and get a flatter belly in 2026.\nGive us 4 weeks and by March, you won't recognize your body.\nBy February 9th, you'll feel lighter.\nBy February 16th, you'll see it.\nBy February 23rd, you'll hear the compliments.\nTap the screen to try.",
  },
  {
    key: "story-if-jeans-treadmill-0209",
    id: "IfYourJeans",
    type: "story",
    performance: "None",
    date: "2026-02-09",
    text: "If your jeans are getting tight, don't buy a bigger size.\nStarting Monday, February 9th, we kick off Treadmill Workout Challenge for beginners who want to tone up and get a flatter belly in 2026.\nGive us 4 weeks and by March, you won't recognize your body.\nBy February 16th, you'll feel lighter.\nBy February 23rd, you'll see it.\nBy February 30th, you'll hear the compliments.\nTap the screen to try.",
  },
  {
    key: "story-if-jeans-calisthenics-0202",
    id: "IfYourJeans",
    type: "story",
    performance: "None",
    date: "2026-02-02",
    text: "If your jeans are getting tight, don't buy a bigger size.\nStarting Monday, February 2nd, we kick off Calisthenics Workout Challenge for beginners who want to tone up and get a flatter belly in 2026.\nGive us 4 weeks and by March, you won't recognize your body.\nBy February 9th, you'll feel lighter.\nBy February 16th, you'll see it.\nBy February 23rd, you'll hear the compliments.\nTap the screen to try.",
  },
  {
    key: "story-tight-jeans-wall-0608",
    id: "TightJeansSolution",
    type: "story",
    performance: "None",
    date: "2026-06-08",
    text: "If your jeans are getting tight, don't buy a bigger size.Starting Monday, we're kicking off a Wall Pilates plan for beginners who want to tone their core.Give us four weeks.And till next month, you won't recognize your body.In a week, you'll feel it.In two weeks, you'll see it.And in 3 weeks, you'll hear it.Wow, you look amazing.Tap the screen to join us!",
  },
  {
    key: "story-tight-jeans-wall-0615",
    id: "TightJeansSolution",
    type: "story",
    performance: "None",
    date: "2026-06-15",
    text: "If your jeans feel tight, don't rush to size up. Start the beginner Wall Pilates plan today, give us four weeks, and watch your core, posture, and confidence change before next month.",
  },
  {
    key: "story-busy-mom-0529",
    id: "BusyMomReset",
    type: "story",
    performance: "None",
    date: "2026-05-29",
    text: "She had twelve minutes between school pickup and dinner. Instead of skipping the workout again, she opened the Wall Pilates plan and did one quiet session at home. Three weeks later, her jeans fit better, her posture changed, and the mirror felt less intimidating.",
  },
  {
    key: "story-busy-mom-0604",
    id: "BusyMomReset",
    type: "story",
    performance: "None",
    date: "2026-06-04",
    text: "She only had ten quiet minutes before dinner. One beginner Wall Pilates session became a small daily reset, and three weeks later her jeans, posture, and confidence all started telling the same story.",
  },
  {
    key: "story-no-jumping-0522",
    id: "NoJumpingApartment",
    type: "story",
    performance: "None",
    date: "2026-05-22",
    text: "No jumping, no loud equipment, no awkward gym floor. Just a wall, a mat, and a guided sequence made for beginners. Start tonight with the calm version of a workout that still makes your core wake up tomorrow.",
  },
  {
    key: "story-three-compliments-0610",
    id: "ThreeCompliments",
    type: "story",
    performance: "None",
    date: "2026-06-10",
    text: "The first compliment came after two weeks. The second came when her sister asked what changed. The third was from herself, when she stopped hiding behind oversized sweaters. It started with one beginner Wall Pilates session.",
  },
  {
    key: "hook-jeans-no-upsize-0612",
    id: "JeansNoUpsize",
    type: "hook",
    performance: "None",
    date: "2026-06-12",
    text: "Before you buy bigger jeans, try this beginner Wall Pilates plan for four weeks.",
  },
  {
    key: "hook-jeans-no-upsize-0618",
    id: "JeansNoUpsize",
    type: "hook",
    performance: "None",
    date: "2026-06-18",
    text: "Your jeans getting tight is not a sign to size up yet. Try this four-week beginner plan first.",
  },
  {
    key: "hook-ten-minute-0611",
    id: "TenMinuteWallStart",
    type: "hook",
    performance: "None",
    date: "2026-06-11",
    text: "If you can stand next to a wall for ten minutes, you can start toning your core today.",
  },
  {
    key: "hook-core-no-crunches-0526",
    id: "CoreWithoutCrunches",
    type: "hook",
    performance: "None",
    date: "2026-05-26",
    text: "Hate crunches? This wall routine wakes up your core without getting on a gym floor.",
  },
  {
    key: "hook-core-no-crunches-0602",
    id: "CoreWithoutCrunches",
    type: "hook",
    performance: "None",
    date: "2026-06-02",
    text: "No crunches, no gym floor, no loud moves. Just a quiet wall routine your core will feel tomorrow.",
  },
  {
    key: "hook-week-two-mirror-0601",
    id: "WeekTwoMirror",
    type: "hook",
    performance: "None",
    date: "2026-06-01",
    text: "Most beginners quit too early. Give this plan two weeks before you judge the mirror.",
  },
  {
    key: "hook-compliment-countdown-0609",
    id: "ComplimentCountdown",
    type: "hook",
    performance: "None",
    date: "2026-06-09",
    text: "In one week you'll feel it, in two weeks you'll see it, in three weeks someone will notice.",
  },
];

function loadRecords() {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : [...defaultRecords];
  } catch {
    return [...defaultRecords];
  }
}

function saveRecords() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(records));
  } catch {
    // The mockup still works if browser storage is unavailable.
  }
}

let records = loadRecords();

const state = {
  tab: "story",
  query: "",
  searchMode: "id",
  match: 35,
  dateFrom: "",
  dateTo: "",
  performance: new Set(performanceOptions),
  sort: { key: "date", dir: "desc" },
};

const els = {
  body: document.querySelector("#recordsBody"),
  search: document.querySelector("#searchInput"),
  searchMode: document.querySelector("#searchMode"),
  match: document.querySelector("#matchRange"),
  matchControl: document.querySelector("#matchControl"),
  matchOutput: document.querySelector("#matchOutput"),
  dateFrom: document.querySelector("#dateFrom"),
  dateTo: document.querySelector("#dateTo"),
  tabs: document.querySelectorAll(".view-tab"),
  storyCount: document.querySelector("#storyCount"),
  hookCount: document.querySelector("#hookCount"),
  sortButtons: document.querySelectorAll("[data-sort]"),
  sortIndicators: document.querySelectorAll("[data-sort-indicator]"),
  performanceButton: document.querySelector("#performanceColumn"),
  performanceBadge: document.querySelector("#performanceFilterBadge"),
  performanceMenu: document.querySelector("#performanceMenu"),
  addToggle: document.querySelector("#addToggle"),
  addPanel: document.querySelector("#addPanel"),
  addType: document.querySelector("#addType"),
  addId: document.querySelector("#addId"),
  addDate: document.querySelector("#addDate"),
  addPerformance: document.querySelector("#addPerformance"),
  addText: document.querySelector("#addText"),
  addStatus: document.querySelector("#addStatus"),
  addSubmit: document.querySelector("#addSubmit"),
  addTextError: document.querySelector("#addTextError"),
  addCancel: document.querySelector("#addCancel"),
  emptyTemplate: document.querySelector("#emptyStateTemplate"),
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function slugify(value) {
  return normalizeText(value).replace(/\s+/g, "-") || "untitled";
}

function exactTextValue(value) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

function findDuplicateTextRecord(text) {
  const exact = exactTextValue(text);
  if (!exact) return null;
  return records.find((record) => exactTextValue(record.text) === exact) || null;
}

function addFormState() {
  const id = els.addId.value.trim();
  const text = els.addText.value.trim();
  const duplicateId = id ? records.some((record) => normalizeText(record.id) === normalizeText(id)) : false;
  const duplicateText = findDuplicateTextRecord(text);

  return { duplicateId, duplicateText };
}

function updateAddValidation() {
  const { duplicateId, duplicateText } = addFormState();
  const textField = els.addText.closest(".add-field");

  els.addStatus.textContent = duplicateId ? "ID already exists. Duplicate IDs are allowed." : "";
  els.addStatus.classList.toggle("exists", duplicateId);

  textField.classList.toggle("duplicate", Boolean(duplicateText));
  els.addTextError.textContent = duplicateText ? "This Full text already exists. Replace will remove the old row and add this one." : "";
  els.addSubmit.textContent = duplicateText ? "Replace" : "Save";
  els.addSubmit.classList.toggle("replace", Boolean(duplicateText));
}

function normalizeText(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function tokenize(value) {
  return normalizeText(value).split(/\s+/).filter(Boolean);
}

function similarityScore(query, text) {
  const queryTokens = new Set(tokenize(query));
  const textTokens = new Set(tokenize(text));

  if (!queryTokens.size) return 100;

  let overlap = 0;
  queryTokens.forEach((token) => {
    if (textTokens.has(token)) overlap += 1;
  });

  const containment = overlap / queryTokens.size;
  const jaccard = overlap / new Set([...queryTokens, ...textTokens]).size;
  return Math.round((containment * 0.82 + jaccard * 0.18) * 100);
}

function fullTextSimilarityScore(query, text) {
  const queryTokens = new Set(tokenize(query));
  const textTokens = new Set(tokenize(text));

  if (!queryTokens.size) return 100;

  let overlap = 0;
  queryTokens.forEach((token) => {
    if (textTokens.has(token)) overlap += 1;
  });

  const union = new Set([...queryTokens, ...textTokens]).size;
  const jaccard = overlap / union;
  const lengthSimilarity = Math.min(queryTokens.size, textTokens.size) / Math.max(queryTokens.size, textTokens.size);
  return Math.round((jaccard * 0.7 + lengthSimilarity * 0.3) * 100);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlight(text) {
  if (state.searchMode === "id") return text;

  const tokens = [...new Set(tokenize(state.query))].slice(0, 10);
  if (!tokens.length) return text;

  const pattern = new RegExp(`\\b(${tokens.map(escapeRegExp).join("|")})\\b`, "gi");
  return text.replace(pattern, "<mark>$1</mark>");
}

function isDateInRange(date) {
  if (state.dateFrom && date < state.dateFrom) return false;
  if (state.dateTo && date > state.dateTo) return false;
  return true;
}

function getMatch(record) {
  if (!state.query) return 100;
  if (state.searchMode === "id") return similarityScore(state.query, record.id);
  if (state.searchMode === "full") return fullTextSimilarityScore(state.query, record.text);
  return similarityScore(state.query, record.text);
}

function matchesSearch(record, match) {
  if (!state.query) return true;

  const normalizedQuery = normalizeText(state.query);

  if (state.searchMode === "id") {
    return normalizeText(record.id).includes(normalizedQuery);
  }

  if (state.searchMode === "part") {
    return normalizeText(record.text).includes(normalizedQuery) || match >= Number(state.match);
  }

  return match >= Number(state.match);
}

function getVisibleRows() {
  return records
    .filter((record) => record.type === state.tab)
    .filter((record) => isDateInRange(record.date))
    .filter((record) => state.performance.has(record.performance))
    .map((record) => ({ ...record, match: getMatch(record) }))
    .filter((record) => matchesSearch(record, record.match))
    .sort((a, b) => {
      const dir = state.sort.dir === "asc" ? 1 : -1;
      if (state.sort.key === "date") return (new Date(a.date) - new Date(b.date)) * dir;
      if (state.sort.key === "match") return (a.match - b.match) * dir;
      if (state.sort.key === "text") return a.text.localeCompare(b.text) * dir;
      return a.id.localeCompare(b.id) * dir;
    });
}

function renderCounts() {
  els.storyCount.textContent = records.filter((record) => record.type === "story").length;
  els.hookCount.textContent = records.filter((record) => record.type === "hook").length;
}

function performanceClass(value) {
  return value === "None" ? "none" : value;
}

function performanceOptionsMarkup(selected) {
  return performanceOptions
    .map((option) => `<option value="${option}" ${option === selected ? "selected" : ""}>${option}</option>`)
    .join("");
}

function renderSortIndicators() {
  els.sortIndicators.forEach((indicator) => {
    const key = indicator.dataset.sortIndicator;
    indicator.textContent = state.sort.key === key ? (state.sort.dir === "asc" ? "A-Z" : "Z-A") : "";
  });
}

function renderPerformanceBadge() {
  const selected = state.performance.size;
  els.performanceBadge.textContent = selected === performanceOptions.length ? "" : `${selected}/${performanceOptions.length}`;
}

function renderTable() {
  const rows = getVisibleRows();
  els.body.replaceChildren();

  if (!rows.length) {
    els.body.append(els.emptyTemplate.content.cloneNode(true));
    return;
  }

  const fragments = rows.map((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="id-cell">
        <span class="record-id">${row.id}</span>
      </td>
      <td class="text-cell"><p class="full-text">${highlight(row.text)}</p></td>
      <td class="date-cell">${row.date}</td>
      <td>
        <select class="performance-select ${performanceClass(row.performance)}" data-key="${row.key}" aria-label="Performance for ${row.id}">
          ${performanceOptionsMarkup(row.performance)}
        </select>
      </td>
      <td>
        <div class="match-meter">
          <strong>${row.match}%</strong>
          <div class="bar" aria-hidden="true"><span style="width: ${row.match}%"></span></div>
        </div>
      </td>
      <td>
        <button class="delete-button" type="button" data-delete-key="${row.key}" title="Delete row" aria-label="Delete ${row.id}">&times;</button>
      </td>
    `;
    return tr;
  });

  els.body.append(...fragments);
}

function renderShell() {
  els.tabs.forEach((tab) => {
    const isActive = tab.dataset.tab === state.tab;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  });

  els.matchOutput.value = `${state.match}%`;
  els.matchControl.hidden = state.searchMode === "id";
  renderCounts();
  renderSortIndicators();
  renderPerformanceBadge();
  renderTable();
}

els.tabs.forEach((button) => {
  button.addEventListener("click", () => {
    state.tab = button.dataset.tab;
    renderShell();
  });
});

els.searchMode.addEventListener("change", (event) => {
  state.searchMode = event.target.value;
  renderShell();
});

els.search.addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  renderTable();
});

els.match.addEventListener("input", (event) => {
  state.match = event.target.value;
  els.matchOutput.value = `${state.match}%`;
  renderTable();
});

els.dateFrom.addEventListener("change", (event) => {
  state.dateFrom = event.target.value;
  renderTable();
});

els.dateTo.addEventListener("change", (event) => {
  state.dateTo = event.target.value;
  renderTable();
});

els.sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    state.sort = {
      key,
      dir: state.sort.key === key && state.sort.dir === "asc" ? "desc" : "asc",
    };
    renderSortIndicators();
    renderTable();
  });
});

els.performanceButton.addEventListener("click", (event) => {
  event.stopPropagation();
  els.performanceMenu.hidden = !els.performanceMenu.hidden;
});

els.performanceMenu.addEventListener("change", () => {
  const checked = [...els.performanceMenu.querySelectorAll("input:checked")].map((input) => input.value);
  state.performance = new Set(checked);
  renderPerformanceBadge();
  renderTable();
});

els.body.addEventListener("change", (event) => {
  const target = event.target;

  if (target.matches(".performance-select")) {
    const record = records.find((item) => item.key === target.dataset.key);
    if (record) record.performance = target.value;
    saveRecords();
    renderTable();
  }
});

els.body.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-key]");
  if (!button) return;

  records = records.filter((record) => record.key !== button.dataset.deleteKey);
  saveRecords();
  renderShell();
});

els.addToggle.addEventListener("click", () => {
  const isOpening = els.addPanel.hidden;
  els.addPanel.hidden = !isOpening;
  if (isOpening) {
    els.addType.value = state.tab;
    els.addDate.value = today();
    updateAddValidation();
    els.addId.focus();
  }
});

els.addCancel.addEventListener("click", () => {
  els.addPanel.hidden = true;
  els.addPanel.reset();
  els.addStatus.textContent = "";
  els.addStatus.classList.remove("exists");
  els.addText.closest(".add-field").classList.remove("duplicate");
  els.addTextError.textContent = "";
  els.addSubmit.textContent = "Save";
  els.addSubmit.classList.remove("replace");
});

[els.addId, els.addText, els.addType].forEach((input) => {
  input.addEventListener("input", updateAddValidation);
  input.addEventListener("change", updateAddValidation);
});

els.addPanel.addEventListener("submit", (event) => {
  event.preventDefault();

  const id = els.addId.value.trim();
  const text = els.addText.value.trim();
  const date = els.addDate.value || today();
  const type = els.addType.value;
  const performance = els.addPerformance.value;

  if (!id || !text) return;

  const duplicateText = findDuplicateTextRecord(text);
  if (duplicateText) {
    records = records.filter((record) => exactTextValue(record.text) !== exactTextValue(text));
  }

  records.unshift({
    key: `${type}-${slugify(id)}-${date}-${Date.now().toString(36)}`,
    id,
    type,
    performance,
    date,
    text,
  });

  saveRecords();
  state.tab = type;
  els.addPanel.reset();
  els.addType.value = state.tab;
  els.addDate.value = today();
  els.addPerformance.value = "None";
  updateAddValidation();
  renderShell();
});

document.addEventListener("click", (event) => {
  if (!els.performanceMenu.contains(event.target) && event.target !== els.performanceButton) {
    els.performanceMenu.hidden = true;
  }
});

renderShell();
