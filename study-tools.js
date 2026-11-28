const studyFilterState = {};
const reviewIntervals = [1, 3, 7, 14, 30, 60];
const dayMilliseconds = 86400000;
let refreshVocabularyFilters = () => {};

function getPracticeQuestions(level) {
  const base = level === "N5" ? n5Study.quiz : levelPractice[level];
  return [...base, ...readingLessons[level].map((lesson) => ({
    prompt: `${lesson.text} — ${lesson.question}`,
    options: lesson.options, answer: lesson.answer, explanation: lesson.explanation
  }))];
}

function getVocabularyLabel(level, item) {
  if (item[3] || (level === "N5" && n5Vocabulary[item[0]]?.length)) return "Original lesson example";
  if (vocabularyChoices[item[0]]) return "Editorial choice · not a certified JLPT word level";
  const rows = kanjiVocabulary[item[0]] || [];
  if (rows.some((row) => row[3].startsWith("jmnedict:"))) return "NAME EXAMPLE · not everyday vocabulary";
  if (rows.some((row) => /\[(?:[^\]]*(?:archaic|obsolete|rare|literary|obscure|usually written using kana|irregular|outdated))/i.test(row[2]))) {
    return "MARKED USAGE · check the dictionary labels";
  }
  return "Dictionary candidate · JLPT suitability not manually verified";
}

function studyMessage(id, message, error = false) {
  const element = document.getElementById(id);
  element.textContent = message;
  element.setAttribute("role", error ? "alert" : "status");
  if (error) console.error(message);
}

function initializeStudyTools(level) {
  initializeGrammarExplorer(level);
  renderReadingLessons(level);
  initializeKanjiExplorer(level);
  initializeVocabularyExplorer(level);
  initializeReview(level);
  initializeBackup();
}

function initializeGrammarExplorer(level) {
  const root = document.querySelector("#grammar-section");
  root.querySelector(".grammar-grid").insertAdjacentHTML("beforebegin", `
    <div class="study-filters" id="grammar-filters">
      <label>Search pattern, English meaning or example<input type="search" data-grammar-search /></label>
      <label>Category<select data-grammar-category><option value="">All categories</option>${Object.entries(grammarCategories).map(([id, title]) => `<option value="${id}">${title}</option>`).join("")}</select></label>
      <label>Entry type<select data-grammar-type><option value="">All entry types</option>${Object.entries(grammarEntryTypes).map(([id, title]) => `<option value="${id}">${title}</option>`).join("")}</select></label>
      <label>Progress<select data-grammar-status><option value="">All</option><option value="new">Not studied</option><option value="learned">Studied</option></select></label>
      <button type="button" class="study-button secondary" data-grammar-clear>Clear filters</button>
      <p data-grammar-result role="status" aria-live="polite"></p>
    </div>`);
  const controls = root.querySelector("#grammar-filters");
  const state = studyFilterState[`${level}-grammar`] ||= { search: "", category: "", type: "", status: "" };
  const cards = [...root.querySelectorAll(".grammar-card")].map((card) => ({
    card, search: normalizeSearch(card.textContent), checkbox: card.querySelector("[data-progress-item]")
  }));
  const apply = () => {
    let matches = 0;
    cards.forEach(({ card, search, checkbox }) => {
      const visible = searchMatches(search, state.search) &&
        (!state.category || card.dataset.grammarCategory === state.category) &&
        (!state.type || card.dataset.grammarType === state.type) &&
        (!state.status || (state.status === "learned") === checkbox.checked);
      card.hidden = !visible;
      if (visible) matches++;
    });
    controls.querySelector("[data-grammar-result]").textContent = `${matches} / ${cards.length} entries match. Overall progress includes hidden entries.`;
  };
  for (const field of ["search", "category", "type", "status"]) {
    const input = controls.querySelector(`[data-grammar-${field}]`);
    input.value = state[field];
    input.addEventListener(field === "search" ? "input" : "change", () => {
      state[field] = input.value;
      apply();
    });
  }
  controls.querySelector("[data-grammar-clear]").addEventListener("click", () => {
    for (const field of ["search", "category", "type", "status"]) {
      state[field] = "";
      controls.querySelector(`[data-grammar-${field}]`).value = "";
    }
    apply();
  });
  root.onchange = apply;
  apply();
}

function filterControls(level, id, view = false) {
  return `<div class="study-filters" id="${id}">
    <label>Search kanji, kana or English<input type="search" data-search placeholder="e.g. 駅, えき, station" /></label>
    <label>Category<select data-category><option value="">All categories</option>${lessonData[level].kanjiTopics.map((topic) =>
      `<option value="${topic.id}">${topic.title}</option>`).join("")}</select></label>
    <label>Progress<select data-status><option value="">All</option><option value="new">Not learned</option><option value="learned">Learned</option></select></label>
    ${view ? '<label>Presentation<select data-view><option value="auto">Cards on mobile / table on desktop</option><option value="cards">Cards</option><option value="table">Table</option></select></label>' : ""}
    <button type="button" class="study-button secondary" data-clear>Clear filters</button>
    <p data-result role="status" aria-live="polite"></p>
  </div>`;
}

function normalizeSearch(text) {
  // Dictionary readings mark okurigana as はか(る) or あ.う; learners type はかる / あう.
  return text.normalize("NFKC").toLocaleLowerCase().replace(/[\u30a1-\u30f6]/g, (character) =>
    String.fromCharCode(character.charCodeAt(0) - 0x60)).replace(/[()（）.\-‐－]/g, "").replace(/[・、,;]/g, " ");
}

const romajiSyllables = (() => {
  const table = { a: "あ", i: "い", u: "う", e: "え", o: "お" };
  const rows = { k: "かきくけこ", g: "がぎぐげご", s: "さしすせそ", z: "ざじずぜぞ", t: "たちつてと", d: "だぢづでど",
    n: "なにぬねの", h: "はひふへほ", b: "ばびぶべぼ", p: "ぱぴぷぺぽ", m: "まみむめも", r: "らりるれろ", y: "や?ゆ?よ", w: "わ???を" };
  for (const [consonant, kana] of Object.entries(rows)) [..."aiueo"].forEach((vowel, i) => {
    if (kana[i] !== "?") table[consonant + vowel] = kana[i];
  });
  Object.assign(table, { shi: "し", chi: "ち", tsu: "つ", fu: "ふ", ji: "じ", n: "ん", "n'": "ん", nn: "ん" });
  const small = { a: "ゃ", u: "ゅ", o: "ょ" };
  for (const [prefix, kana] of Object.entries({ ky: "き", gy: "ぎ", sh: "し", sy: "し", j: "じ", jy: "じ", zy: "じ", ch: "ち", ty: "ち", cy: "ち",
    ny: "に", hy: "ひ", by: "び", py: "ぴ", my: "み", ry: "り" })) {
    for (const [vowel, ending] of Object.entries(small)) table[prefix + vowel] = kana + ending;
  }
  return table;
})();

function romajiToHiragana(text) {
  const value = text.normalize("NFKC").toLocaleLowerCase().replace(/[ōô]/g, "ou").replace(/ū/g, "uu").replace(/ā/g, "aa");
  if (!/^[a-z' ]+$/.test(value)) return "";
  let result = "";
  for (let i = 0; i < value.length;) {
    const next = value[i + 1];
    if (value[i] === " ") { result += " "; i++; continue; }
    if (value[i] === next && /[bcdfghjkmpqrstvwxyz]/.test(value[i])) { result += "っ"; i++; continue; }
    if (value[i] === "n" && next && next !== "'" && next !== "n" && next !== "y" && !/[aiueo]/.test(next)) { result += "ん"; i++; continue; }
    const match = [3, 2, 1].map((size) => value.slice(i, i + size)).find((part) => romajiSyllables[part]);
    if (!match) return "";
    result += romajiSyllables[match];
    i += match.length;
  }
  return result;
}

function searchMatches(index, query) {
  const normalized = normalizeSearch(query.trim()).trim();
  if (!normalized) return true;
  const kana = romajiToHiragana(query.trim());
  return index.includes(normalized) || Boolean(kana && index.includes(kana));
}

let globalKanjiIndex;
function findKanjiOnOtherLevels(level, query) {
  globalKanjiIndex ||= ["N5", "N4", "N3", "N2", "N1"].flatMap((id) =>
    lessonData[id].kanjiTopics.flatMap((topic) => topic.items.map((item) => ({
      level: id, item,
      primary: normalizeSearch([item[0], item[2], ...getKanjiReadings(id, item[0])].join(" ")),
      search: normalizeSearch([item[0], item[2], ...getKanjiReadings(id, item[0]), ...getVocabularyEntries(id, item).flat()].join(" "))
    }))));
  const others = globalKanjiIndex.filter((entry) => entry.level !== level);
  const characters = [...query.trim()].filter((character) => /\p{Script=Han}/u.test(character));
  if (characters.length) return others.filter((entry) => characters.includes(entry.item[0])).slice(0, 12);
  // Prefer the kanji's own reading or meaning over matches found only in example words.
  return [...others.filter((entry) => searchMatches(entry.primary, query)),
    ...others.filter((entry) => !searchMatches(entry.primary, query) && searchMatches(entry.search, query))].slice(0, 12);
}

function connectFilters(level, name, controls, apply) {
  const state = studyFilterState[`${level}-${name}`] ||= { search: "", category: "", status: "", view: "auto" };
  if (name === "kanji" && !state.linkedSearchApplied) {
    state.linkedSearchApplied = true;
    state.search = new URLSearchParams(location.search).get("kanji") || state.search;
  }
  for (const field of ["search", "category", "status", "view"]) {
    const input = controls.querySelector(`[data-${field}]`);
    if (!input) continue;
    input.value = state[field];
    input.addEventListener(field === "search" ? "input" : "change", () => {
      state[field] = input.value;
      apply(state);
    });
  }
  controls.querySelector("[data-clear]").addEventListener("click", () => {
    Object.assign(state, { search: "", category: "", status: "" });
    for (const field of ["search", "category", "status"]) controls.querySelector(`[data-${field}]`).value = "";
    apply(state);
  });
  apply(state);
  return () => apply(state);
}

function initializeKanjiExplorer(level) {
  const root = document.querySelector("#kanji-topics");
  root.querySelector(".kanji-primer").insertAdjacentHTML("afterend", filterControls(level, "kanji-filters", true));
  const controls = root.querySelector("#kanji-filters");
  controls.querySelector("[data-search]").placeholder = "e.g. 水, みず, スイ, mizu or water";
  controls.querySelector("[data-result]").insertAdjacentHTML("afterend", '<div class="other-level-matches" data-other-levels></div>');
  const entries = [];
  lessonData[level].kanjiTopics.forEach((topic) => {
    const section = document.getElementById(`kanji-${topic.id}`);
    const body = section.querySelector(".kanji-topic-body");
    body.querySelector(".kanji-topic-note").insertAdjacentHTML("afterend",
      '<p class="study-help vocabulary-guidance">Vocabulary coverage follows this kanji mark; it is not a separate test of word mastery.</p>');
    const checks = [...section.querySelectorAll(".kanji-check")];
    const cards = document.createElement("div");
    cards.className = "kanji-mobile-cards";
    cards.innerHTML = topic.items.map((item, index) => {
      const [kun, on] = getKanjiReadings(level, item[0]);
      return `<article class="kanji-study-card">
        <h5 lang="ja">${item[0]} <span lang="en">${item[2]}</span></h5>
        <p>Kun'yomi: <span lang="ja">${kun}</span><br />On'yomi: <span lang="ja">${on}</span></p>
        <details><summary>Vocabulary &amp; readings</summary>${getVocabularyEntries(level, item).map(([word, reading, meaning]) =>
          `<p><strong lang="ja">${word}</strong> <span lang="ja">${reading}</span><br />${meaning}</p>`).join("")}
          <p class="usage-label">${getVocabularyLabel(level, item)}</p></details>
        <label class="subsection-check"><input type="checkbox" data-card-index="${index}" aria-label="Mark ${item[0]} learned" /><span>Kanji learned</span></label>
      </article>`;
    }).join("");
    body.append(cards);
    topic.items.forEach((item, index) => {
      const checkbox = checks[index];
      const card = cards.children[index];
      const proxy = card.querySelector("input");
      const first = checkbox.closest("tr");
      const rows = [first];
      let next = first.nextElementSibling;
      while (next && !next.querySelector(".kanji-check")) { rows.push(next); next = next.nextElementSibling; }
      const label = document.createElement("p");
      label.className = "usage-label";
      label.textContent = getVocabularyLabel(level, item);
      first.children[3].append(label);
      const search = normalizeSearch([item[0], item[2], ...getKanjiReadings(level, item[0]),
        ...getVocabularyEntries(level, item).flat()].join(" "));
      entries.push({ topic: topic.id, item, checkbox, proxy, card, rows, search, section });
      proxy.addEventListener("change", () => {
        if (checkbox.disabled) { proxy.checked = checkbox.checked; return; }
        checkbox.checked = proxy.checked;
        checkbox.dispatchEvent(new Event("change", { bubbles: true }));
      });
    });
  });
  let openTopic = "";
  const setExpanded = (section, open) => {
    section.querySelector(".kanji-topic-body").hidden = !open;
    section.querySelector(".kanji-topic-toggle").setAttribute("aria-expanded", String(open));
    section.classList.toggle("expanded", open);
  };
  const isFiltering = (state) => Boolean(state.search.trim() || state.status);
  const apply = (state) => {
    let count = 0;
    root.dataset.presentation = state.view;
    entries.forEach((entry) => {
      entry.proxy.checked = entry.checkbox.checked;
      entry.proxy.disabled = entry.checkbox.disabled;
      const visible = searchMatches(entry.search, state.search) &&
        (!state.category || state.category === entry.topic) &&
        (!state.status || (state.status === "learned") === entry.checkbox.checked);
      entry.card.hidden = !visible;
      entry.rows.forEach((row) => { row.hidden = !visible; });
      if (visible) count++;
    });
    root.querySelectorAll(".kanji-topic").forEach((section) => {
      section.hidden = ![...section.querySelectorAll(".kanji-study-card")].some((card) => !card.hidden);
      const id = section.id.slice("kanji-".length);
      // Searches and status filters open every matching category; otherwise only one category is open.
      setExpanded(section, !section.hidden && (isFiltering(state) || state.category === id || openTopic === id));
    });
    controls.querySelector("[data-result]").textContent = `${count} / ${entries.length} kanji match. Progress totals still include hidden items.`;
    const other = state.search.trim() ? findKanjiOnOtherLevels(level, state.search) : [];
    controls.querySelector("[data-other-levels]").innerHTML = other.length
      ? `<p>${count ? "Also found on other level pages" : "Not on this level page — found on"}:</p><ul>${other.map(({ level: id, item }) =>
        `<li><a href="${id.toLowerCase()}.html?kanji=${encodeURIComponent(item[0])}#kanji"><span lang="ja">${escapeDictionaryText(item[0])}</span> ${id} · ${escapeDictionaryText(item[2])}</a></li>`).join("")}</ul>`
      : "";
  };
  const refresh = connectFilters(level, "kanji", controls, apply);
  root.onchange = () => { refresh(); refreshVocabularyFilters(); };
  root.querySelectorAll(".kanji-topic-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const section = toggle.closest(".kanji-topic");
      const id = section.id.slice("kanji-".length);
      const state = studyFilterState[`${level}-kanji`];
      const opening = toggle.getAttribute("aria-expanded") !== "true";
      if (isFiltering(state) || state.category) {
        setExpanded(section, opening);
        return;
      }
      openTopic = opening ? id : "";
      refresh();
      if (opening) section.scrollIntoView({ block: "start" });
    });
  });
  // Account loading can disable trackers after initial rendering.
  root.querySelectorAll("[data-kanji-category]").forEach((button) => {
    button.addEventListener("click", () => {
      const state = studyFilterState[`${level}-kanji`];
      state.category = button.dataset.kanjiCategory;
      openTopic = state.category;
      state.search = "";
      state.status = "";
      controls.querySelector("[data-category]").value = state.category;
      controls.querySelector("[data-search]").value = "";
      controls.querySelector("[data-status]").value = "";
      refresh();
      const heading = document.querySelector(`#kanji-${state.category} h4`);
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: "start" });
    });
  });
}

function initializeVocabularyExplorer(level) {
  const root = document.querySelector("#linked-vocabulary");
  root.querySelector(".study-help").insertAdjacentHTML("afterend", filterControls(level, "vocabulary-filters"));
  const boxes = new Map([...document.querySelectorAll(".kanji-topic .kanji-check")].map((box) =>
    [box.closest("tr").firstElementChild.textContent, box]));
  const cards = [...root.querySelectorAll(".vocabulary-card")].map((card) => ({
    card, search: normalizeSearch(card.textContent),
    checkbox: boxes.get(card.dataset.vocabularyKanji)
  }));
  const refresh = connectFilters(level, "vocabulary", root.querySelector("#vocabulary-filters"), (state) => {
    let count = 0;
    cards.forEach(({ card, search, checkbox }) => {
      const visible = searchMatches(search, state.search) &&
        (!state.category || card.dataset.category === state.category) &&
        (!state.status || (state.status === "learned") === checkbox.checked);
      card.hidden = !visible;
      if (visible) count++;
    });
    root.querySelectorAll(".study-module").forEach((module) => {
      module.hidden = ![...module.querySelectorAll(".vocabulary-card")].some((card) => !card.hidden);
    });
    root.querySelector("[data-result]").textContent = `${count} / ${cards.length} linked vocabulary entries match. N5's separate topic words are below.`;
  });
  refreshVocabularyFilters = refresh;
}

function renderReadingLessons(level) {
  document.querySelector("#reading-lessons").innerHTML = `<section class="lesson-block"><h3>Read in context</h3>
    <p class="study-help">Original short passages; read first, then reveal the translation. These are guided exercises, not official JLPT passages. Answers and reading scores are not saved.</p>
    ${readingLessons[level].map((lesson, index) => `<article class="reading-lesson">
      <h4>${lesson.title}</h4><p lang="ja" class="reading-text">${lesson.text}</p>
      ${lesson.focus ? `<p>Patterns to notice: ${lesson.focus}</p>` : ""}
      <details><summary>Show English translation</summary><p>${lesson.translation}</p></details>
      <form data-reading="${index}"><fieldset><legend>${lesson.question}</legend>
        ${lesson.options.map((option, i) => `<label><input type="radio" name="reading-answer" value="${i}" /> ${option}</label>`).join("")}
      </fieldset><button class="study-button" type="submit">Check understanding</button><p role="status" aria-live="polite"></p></form>
    </article>`).join("")}</section>`;
  document.querySelectorAll("[data-reading]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const lesson = readingLessons[level][Number(form.dataset.reading)];
      const selected = form.querySelector("input:checked");
      form.querySelector('[role="status"]').textContent = !selected ? "Choose an answer first." :
        `${Number(selected.value) === lesson.answer ? "Correct." : "Not quite."} ${lesson.explanation}`;
    });
    form.addEventListener("change", () => { form.querySelector('[role="status"]').textContent = ""; });
  });
}

function knownStudyIds() {
  return new Set(Object.values(progressCatalog).flat());
}

function validateReview(records) {
  if (!records || typeof records !== "object" || Array.isArray(records)) throw new Error("Invalid review history.");
  const ids = knownStudyIds();
  for (const [id, entry] of Object.entries(records)) {
    if (!ids.has(id) || !id.includes(":kanji:") || !entry || typeof entry !== "object" ||
        !Number.isInteger(entry.stage) || entry.stage < 0 || entry.stage > reviewIntervals.length ||
        !Number.isSafeInteger(entry.due) || entry.due < 0 || entry.due > 8640000000000000 ||
        !Number.isSafeInteger(entry.reviewedAt) || entry.reviewedAt < 0 || entry.reviewedAt > Date.now() + dayMilliseconds ||
        typeof entry.difficult !== "boolean") throw new Error(`Invalid review record: ${id}`);
    if (Object.keys(entry).some((key) => !["stage", "due", "reviewedAt", "difficult"].includes(key))) {
      throw new Error(`Unexpected review field: ${id}`);
    }
  }
  return records;
}

function readReview(scope = accountProgress.storageScope) {
  return validateReview(JSON.parse(localStorage.getItem(`nihongo-kaidan-review-v1-${scope}`) || "{}"));
}

function nextReview(previous, rating, now = Date.now()) {
  if (!["again", "hard", "good"].includes(rating)) throw new Error("Unknown review rating.");
  const stage = rating === "good" ? Math.min((previous?.stage || 0) + 1, reviewIntervals.length) :
    rating === "hard" ? Math.max(1, previous?.stage || 1) : 0;
  const delay = rating === "again" ? 10 * 60000 : rating === "hard" ? dayMilliseconds :
    reviewIntervals[stage - 1] * dayMilliseconds;
  return { stage, due: now + delay, reviewedAt: now, difficult: rating !== "good" };
}

function initializeReview(level) {
  const root = document.querySelector("#review-tools");
  root.innerHTML = `<section class="lesson-block"><h3>Flashcards &amp; spaced review</h3>
    <p class="study-help">Review kanji readings and meanings. Ratings schedule the next review; they do not change learned checkboxes. Review history is browser-local and isolated between guest and each signed-in user; it is not cloud-synced. Guest backups include guest review history.</p>
    <div class="study-filters"><label>Category<select id="review-category"><option value="">All categories</option>${lessonData[level].kanjiTopics.map((t) => `<option value="${t.id}">${t.title}</option>`).join("")}</select></label>
    <label>Session<select id="review-mode"><option value="due">Due + new</option><option value="difficult">Difficult items</option><option value="all">All items</option></select></label>
    <button type="button" class="study-button" id="review-start">Start / restart session</button></div>
    <p id="review-status" role="status" aria-live="polite"></p><div id="review-card"></div></section>`;
  let queue = [];
  let records;
  let position = 0;
  let sessionScope;
  const display = () => {
    const host = root.querySelector("#review-card");
    if (position >= queue.length) {
      host.innerHTML = '<p>Session complete. Restart to check for more due cards, or choose another session.</p>';
      return;
    }
    const { item } = queue[position];
    const id = `${level}:kanji:${item[0]}`;
    const [kun, on] = getKanjiReadings(level, item[0]);
    host.innerHTML = `<article class="flashcard"><p>Card ${position + 1} / ${queue.length}</p><h4 lang="ja">${item[0]}</h4>
      <button type="button" class="study-button secondary" data-reveal="reading">Show readings</button>
      <p data-answer="reading" hidden>Kun: <span lang="ja">${kun}</span><br />On: <span lang="ja">${on}</span></p>
      <button type="button" class="study-button secondary" data-reveal="meaning">Show meaning &amp; words</button>
      <div data-answer="meaning" hidden><p>${item[2]}</p>${getVocabularyEntries(level, item).map(([w, r, m]) => `<p><span lang="ja">${w} (${r})</span> — ${m}</p>`).join("")}</div>
      <p>Reveal both answers before rating your recall.</p><div class="account-actions">
        <button type="button" class="study-button secondary" data-rating="again" disabled>Again · 10 minutes</button>
        <button type="button" class="study-button secondary" data-rating="hard" disabled>Hard · 1 day</button>
        <button type="button" class="study-button" data-rating="good" disabled>Good · ${reviewIntervals[Math.min(records[id]?.stage || 0, reviewIntervals.length - 1)]} days</button>
      </div></article>`;
    host.querySelectorAll("[data-reveal]").forEach((button) => button.addEventListener("click", () => {
      host.querySelector(`[data-answer="${button.dataset.reveal}"]`).hidden = false;
      button.disabled = true;
      if ([...host.querySelectorAll("[data-answer]")].every((element) => !element.hidden)) {
        host.querySelectorAll("[data-rating]").forEach((element) => { element.disabled = false; });
      }
    }));
    host.querySelectorAll("[data-rating]").forEach((button) => button.addEventListener("click", () => {
      try {
        if (sessionScope !== accountProgress.storageScope) throw new Error("The account changed. Restart this review session.");
        // Re-read so a rating does not erase another tab's already-saved cards.
        records = readReview();
        records[id] = nextReview(records[id], button.dataset.rating);
        localStorage.setItem(`nihongo-kaidan-review-v1-${sessionScope}`, JSON.stringify(records));
        studyMessage("review-status", `Saved locally. Next review: ${new Date(records[id].due).toLocaleString()}.`);
        position++;
        display();
      } catch (error) { studyMessage("review-status", `Review not saved: ${error.message}`, true); }
    }));
  };
  root.querySelector("#review-start").addEventListener("click", () => {
    try {
      records = readReview();
      sessionScope = accountProgress.storageScope;
      const category = root.querySelector("#review-category").value;
      const mode = root.querySelector("#review-mode").value;
      const now = Date.now();
      queue = lessonData[level].kanjiTopics.filter((t) => !category || t.id === category).flatMap((topic) =>
        topic.items.map((item) => ({ item, record: records[`${level}:kanji:${item[0]}`] })))
        .filter(({ record }) => mode === "all" || (mode === "difficult" ? record?.difficult : !record || record.due <= now))
        .sort((a, b) => (a.record ? a.record.due : Infinity) - (b.record ? b.record.due : Infinity))
        .slice(0, 20);
      position = 0;
      studyMessage("review-status", `${queue.length} cards in this session (maximum 20).`);
      display();
    } catch (error) { studyMessage("review-status", `Could not load review history: ${error.message}`, true); }
  });
}

function buildGuestBackup() {
  const learned = [];
  Object.entries(progressCatalog).forEach(([key, ids]) => {
    const flags = JSON.parse(accountProgress.getGuestItem(key) || "[]");
    if (flags.length > ids.length) {
      throw new Error(`Invalid guest progress: ${key}. Fix or back up browser storage before exporting.`);
    }
    ids.forEach((id, index) => {
      if (flags[index] === true) learned.push(id);
    });
  });
  return { format: "nihongo-kaidan-backup", version: 1, exportedAt: new Date().toISOString(),
    learned: [...new Set(learned)], reviews: readReview("guest") };
}

function validateBackup(data) {
  if (!data || data.format !== "nihongo-kaidan-backup" || data.version !== 1 ||
      !Array.isArray(data.learned) || typeof data.exportedAt !== "string" || !Number.isFinite(Date.parse(data.exportedAt))) {
    throw new Error("Not a supported Nihongo Kaidan backup file.");
  }
  if (Object.keys(data).some((key) => !["format", "version", "exportedAt", "learned", "reviews"].includes(key))) {
    throw new Error("Unexpected backup fields. Account credentials and arbitrary storage cannot be imported.");
  }
  const allowed = knownStudyIds();
  if (data.learned.length > allowed.size || data.learned.some((id) => typeof id !== "string" || !allowed.has(id)) ||
      new Set(data.learned).size !== data.learned.length) throw new Error("Backup has unknown or duplicated lesson IDs.");
  validateReview(data.reviews);
  return data;
}

function mergeGuestBackup(data) {
  validateBackup(data);
  if (accountProgress.signedIn) throw new Error("Sign out before restoring guest progress. Account data is not changed.");
  const current = buildGuestBackup();
  const learned = new Set([...current.learned, ...data.learned]);
  const reviews = { ...current.reviews };
  Object.entries(data.reviews).forEach(([id, entry]) => {
    if (!reviews[id] || reviews[id].reviewedAt < entry.reviewedAt) reviews[id] = entry;
  });
  const writes = Object.entries(progressCatalog).map(([key, ids]) => [key, JSON.stringify(ids.map((id) => learned.has(id)))]);
  writes.push(["nihongo-kaidan-review-v1-guest", JSON.stringify(reviews)]);
  const originals = writes.map(([key]) => [key, localStorage.getItem(key)]);
  try {
    writes.forEach(([key, value]) => localStorage.setItem(key, value));
  } catch (error) {
    let rollbackFailed = false;
    originals.forEach(([key, value]) => {
      try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); }
      catch (rollbackError) { rollbackFailed = true; console.error("Backup rollback failed.", rollbackError); }
    });
    throw new Error(`Restore failed: ${error.message}.${rollbackFailed ? " Rollback was incomplete; keep your backup and check storage permissions." : " Previous guest values were restored."}`);
  }
  return { learned: learned.size, reviews: Object.keys(reviews).length };
}

function checkAccountSetup() {
  const config = window.nihongoKaidanConfig;
  if (!config?.supabaseUrl || !config?.supabasePublishableKey) {
    return "Not activated: add your Supabase public URL and publishable/anon key in config.js. Run supabase-schema.sql, enable your sign-in providers, and allow each page redirect. No account project has been created by this site.";
  }
  const url = new URL(config.supabaseUrl);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new Error("Use the public HTTPS Supabase project origin, without credentials, paths, query strings or fragments.");
  }
  const key = config.supabasePublishableKey;
  if (key.startsWith("sb_secret_")) throw new Error("A secret key must never be put in browser configuration. Remove and rotate it.");
  if (!key.startsWith("sb_publishable_")) {
    const parts = key.split(".");
    if (parts.length !== 3) throw new Error("Expected a browser-safe publishable or legacy anon key.");
    const encoded = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(encoded.padEnd(Math.ceil(encoded.length / 4) * 4, "=")));
    if (payload.role !== "anon") throw new Error("Only a legacy anon key is allowed in browser configuration.");
  }
  if (location.protocol === "file:") throw new Error("Use localhost or HTTPS hosting for sign-in, not a file URL.");
  return `Public configuration shape is valid. This does NOT verify sign-in providers, the database or RLS. Allow redirect ${location.origin}${location.pathname}; follow the README two-user launch checks.`;
}

let backupInitialized = false;
function initializeBackup() {
  if (backupInitialized) return;
  backupInitialized = true;
  let selected;
  document.querySelector("#backup-export").addEventListener("click", () => {
    try {
      const backup = buildGuestBackup();
      const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `nihongo-kaidan-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      studyMessage("backup-status", `Backup download requested: ${backup.learned.length} learned guest items and ${Object.keys(backup.reviews).length} review records. Check your downloads and keep the file safe.`);
    } catch (error) { studyMessage("backup-status", `Export failed: ${error.message}`, true); }
  });
  document.querySelector("#backup-file").addEventListener("change", async (event) => {
    selected = null;
    const button = document.querySelector("#backup-import");
    button.disabled = true;
    const file = event.target.files[0];
    if (!file) return;
    try {
      if (file.size > 2000000) throw new Error("Backup must be smaller than 2 MB.");
      const data = validateBackup(JSON.parse(await file.text()));
      // Ignore an earlier file read if the selection has since changed.
      if (event.target.files[0] !== file) return;
      selected = data;
      button.disabled = false;
      studyMessage("backup-status", `Validated ${data.learned.length} learned items. Click Merge selected backup to restore as guest.`);
    } catch (error) {
      if (event.target.files[0] !== file) return;
      studyMessage("backup-status", `Backup rejected: ${error.message}`, true);
    }
  });
  document.querySelector("#backup-import").addEventListener("click", () => {
    try {
      if (!selected) throw new Error("Choose a validated backup first.");
      const result = mergeGuestBackup(selected);
      selected = null;
      document.querySelector("#backup-import").disabled = true;
      document.querySelector("#backup-file").value = "";
      renderLevel(document.body.dataset.level);
      studyMessage("backup-status", `Merged guest backup: ${result.learned} learned items; ${result.reviews} review records. Existing learned items were retained.`);
    } catch (error) { studyMessage("backup-status", `Restore failed: ${error.message}`, true); }
  });
  document.querySelector("#setup-check").addEventListener("click", () => {
    try { studyMessage("setup-status", checkAccountSetup()); }
    catch (error) { studyMessage("setup-status", `Setup check failed: ${error.message}`, true); }
  });
}