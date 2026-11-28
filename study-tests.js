// Load this script on a level page, then run runStudyUpgradeTests() in the browser.
function runStudyUpgradeTests() {
    const assert = (condition, message) => { if (!condition) throw new Error(message); };
    const expected = { N5: 86, N4: 160, N3: 361, N2: 372, N1: 1233 };
    const expectedGrammar = { N5: 50, N4: 100, N3: 200, N2: 250, N1: 350 };
    const expectedPairs = { N5: 0, N4: 0, N3: 80, N2: 110, N1: 150 };
    const keys = [...Object.keys(progressCatalog), "nihongo-kaidan-review-v1-guest"];
    const backup = keys.map((key) => [key, localStorage.getItem(key)]);
    const originalLevel = document.body.dataset.level;
    const results = [];
    try {
      for (const [level, count] of Object.entries(expected)) {
        renderLevel(level);
        assert(document.querySelectorAll(".kanji-check").length === count, `${level}: kanji count`);
        assert(document.querySelectorAll(".kanji-study-card").length === count, `${level}: mobile card count`);
        assert(getGrammarEntries(level).length === expectedGrammar[level], `${level}: grammar count`);
        assert(getGrammarCounts(level).pair === expectedPairs[level], `${level}: paired lesson count`);
        const course = grammarCourse[level];
        assert(new Set(course.map((entry) => entry.id)).size === course.length, "Duplicate grammar IDs");
        assert(new Set(course.map((entry) => entry.item[0])).size === course.length, "Duplicate grammar headings");
        course.forEach((entry) => {
          assert(entry.item.length === 5 && entry.item.every((field) => typeof field === "string" && field.trim()), "Incomplete grammar entry");
          assert(grammarCategories[entry.category] && grammarEntryTypes[entry.type], "Invalid grammar metadata");
          assert(entry.id.length <= 500, "Grammar cloud ID too long");
          if (entry.type === "pair") {
            const members = entry.members.map((id) => course.find((candidate) => candidate.id === id));
            assert(members.length === 2 && members.every((member) => member && member.type !== "pair") && members[0] !== members[1], "Invalid pair members");
            assert(members.every((member) => member.category === entry.category), "Unrelated pair categories");
            assert(entry.item[3] === `A: ${members[0].item[3]}\nB: ${members[1].item[3]}` &&
              entry.item[4] === `A: ${members[0].item[4]}\nB: ${members[1].item[4]}`, "Pair lost examples or translations");
          }
        });
        const catalog = progressCatalog[`nihongo-kaidan-progress-${level}-grammar-item`];
        assert(JSON.stringify(catalog) === JSON.stringify(course.map((entry) => entry.id)), "Grammar catalogue order mismatch");
        assert(document.querySelectorAll("#grammar-section [data-progress-item]").length === getGrammarEntries(level).length, `${level}: grammar controls`);
        assert(readingLessons[level].length === 2, `${level}: reading passages`);
        assert(getPracticeQuestions(level).length === (level === "N5" ? 10 : 8), `${level}: practice count`);
        assert(getGrammarEntries(level).slice(0, 5).every((row, i) => row === lessonData[level].grammar[i]), "Original grammar order changed");
        const grammarKey = `nihongo-kaidan-progress-${level}-grammar-item`;
        const oldFlags = getCoreGrammarEntries(level).map((_, i) => i % 2 === 0);
        localStorage.setItem(grammarKey, JSON.stringify(oldFlags));
        renderLevel(level);
        assert([...document.querySelectorAll("#grammar-section [data-progress-item]")].slice(0, oldFlags.length)
          .every((box, i) => box.checked === (i % 2 === 0)), "Saved grammar flags changed");
        assert(course.slice(0, oldFlags.length).every((entry, i) =>
          entry.item === getCoreGrammarEntries(level)[i] && entry.id === `${level}:grammar:${entry.item[0]}`), "Core grammar IDs/order changed");
        const grammarRoot = document.getElementById("grammar-section");
        const grammarFilters = grammarRoot.querySelector("#grammar-filters");
        const grammarSearch = grammarFilters.querySelector("[data-grammar-search]");
        grammarSearch.value = "no-grammar-match-xyz";
        grammarSearch.dispatchEvent(new Event("input"));
        assert([...grammarRoot.querySelectorAll(".grammar-card")].every((card) => card.hidden), "Grammar no-match search");
        assert(grammarRoot.querySelectorAll("[data-progress-item]").length === course.length, "Grammar filters removed trackers");
        grammarFilters.querySelector("[data-grammar-clear]").click();
        const grammarCategory = grammarFilters.querySelector("[data-grammar-category]");
        grammarCategory.value = "conditions";
        grammarCategory.dispatchEvent(new Event("change"));
        assert([...grammarRoot.querySelectorAll(".grammar-card:not([hidden])")].length ===
          course.filter((entry) => entry.category === "conditions").length, "Grammar category filter");
        grammarFilters.querySelector("[data-grammar-clear]").click();
        const grammarStatus = grammarFilters.querySelector("[data-grammar-status]");
        grammarStatus.value = "learned";
        grammarStatus.dispatchEvent(new Event("change"));
        assert([...grammarRoot.querySelectorAll(".grammar-card:not([hidden])")].every((card) =>
          card.querySelector("[data-progress-item]").checked), "Grammar learned filter");
        assert(grammarRoot.querySelectorAll(".grammar-card:not([hidden])").length === oldFlags.filter(Boolean).length, "Grammar learned filter count");
        grammarFilters.querySelector("[data-grammar-clear]").click();
        for (const type of Object.keys(grammarEntryTypes)) {
          const select = grammarFilters.querySelector("[data-grammar-type]");
          select.value = type;
          select.dispatchEvent(new Event("change"));
          assert([...grammarRoot.querySelectorAll(".grammar-card:not([hidden])")].length === getGrammarCounts(level)[type], "Grammar type filter");
        }
        grammarFilters.querySelector("[data-grammar-clear]").click();
        const finalBox = [...grammarRoot.querySelectorAll("[data-progress-item]")].at(-1);
        finalBox.checked = true;
        finalBox.dispatchEvent(new Event("change", { bubbles: true }));
        assert(buildGuestBackup().learned.includes(course.at(-1).id), "New grammar stable ID not backed up");
        renderLevel(level);
        const persistedBox = [...document.querySelectorAll("#grammar-section [data-progress-item]")].at(-1);
        assert(persistedBox.checked, "New grammar flag did not persist");
        persistedBox.checked = false;
        persistedBox.dispatchEvent(new Event("change", { bubbles: true }));
        assert(!buildGuestBackup().learned.includes(course.at(-1).id), "Unlearned grammar remained in backup");
        const filters = document.getElementById("kanji-filters");
        const search = filters.querySelector("[data-search]");
        search.value = "no-match-xyz";
        search.dispatchEvent(new Event("input"));
        assert([...document.querySelectorAll(".kanji-topic")].every((topic) => topic.hidden), "No-match search");
        assert(document.querySelectorAll(".kanji-check").length === count, "Filtering removed trackers");
        filters.querySelector("[data-clear]").click();
        assert([...document.querySelectorAll(".kanji-topic")].every((topic) => !topic.hidden), "Clear filters");
        const checkbox = document.querySelector(".kanji-check");
        const proxy = document.querySelector("[data-card-index]");
        const before = checkbox.checked;
        proxy.checked = !before;
        proxy.dispatchEvent(new Event("change", { bubbles: true }));
        assert(checkbox.checked === !before, "Mobile/table control mismatch");
        renderLevel(level);
        assert(document.querySelector(".kanji-check").checked === !before, "Learned state did not persist");
        const controls = document.getElementById("kanji-filters");
        controls.querySelector("[data-status]").value = !before ? "new" : "learned";
        controls.querySelector("[data-status]").dispatchEvent(new Event("change"));
        assert(document.querySelector(".kanji-study-card").hidden, "Learned filter mismatch");
        controls.querySelector("[data-clear]").click();
        const readingForm = document.querySelector("[data-reading]");
        readingForm.querySelector(`input[value="${readingLessons[level][0].answer}"]`).checked = true;
        readingForm.dispatchEvent(new Event("submit", { cancelable: true }));
        assert(readingForm.querySelector('[role="status"]').textContent.startsWith("Correct."), "Reading answer check");
        const form = document.getElementById("n5-quiz");
        const questions = getPracticeQuestions(level);
        questions.forEach((question, i) => {
          assert(new Set(question.options).size === question.options.length, "Duplicated quiz options");
          assert(question.explanation && question.options[question.answer], "Invalid question");
          form.querySelector(`input[name="question-${i}"][value="${question.answer}"]`).checked = true;
        });
        form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        assert(form.querySelector("#quiz-result").textContent.startsWith(`${questions.length} / ${questions.length} correct`), "Correct answers scored incorrectly");
        form.reset();
        form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        assert(form.querySelector("#quiz-result").textContent.includes("0 /") &&
          [...form.querySelectorAll(".practice-feedback")].every((p) => p.textContent.startsWith("Not answered.")), "Unanswered scoring");
        results.push({ level, kanji: count, grammar: getGrammarEntries(level).length, questions: questions.length, readings: 2 });
      }
      assert(romajiToHiragana("mizu") === "みず" && romajiToHiragana("kyuu") === "きゅう" && romajiToHiragana("gakkou") === "がっこう", "Romaji search conversion");
      assert(searchMatches(normalizeSearch("はか(る)・あ.う スイ water"), "はかる") && searchMatches(normalizeSearch("あ.う"), "au") &&
        searchMatches(normalizeSearch("スイ"), "sui") && searchMatches(normalizeSearch("water"), "Water"), "Kanji reading search");
      assert(findKanjiOnOtherLevels("N1", "飲")[0]?.level === "N5", "Search did not find kanji on another level");
      const now = 1700000000000;
      let record;
      reviewIntervals.forEach((interval, index) => {
        record = nextReview(record, "good", now);
        assert(record.stage === index + 1 && record.due === now + interval * dayMilliseconds && !record.difficult, "Good review interval");
      });
      assert(nextReview(record, "good", now).due === now + 60 * dayMilliseconds, "Review cap");
      assert(nextReview(record, "hard", now).due === now + dayMilliseconds, "Hard review interval");
      const again = nextReview(record, "again", now);
      assert(again.stage === 0 && again.due === now + 600000 && again.difficult, "Again review interval");
      const valid = buildGuestBackup();
      const invalid = [
        { ...valid, version: 999 },
        { ...valid, learned: ["unknown:kanji:一"] },
        { ...valid, learned: [valid.learned[0], valid.learned[0]] },
        { ...valid, reviews: { "N5:kanji:一": { ...again, stage: -1 } } },
        { ...valid, credentials: "not-allowed" }
      ];
      invalid.forEach((data) => {
        const before = JSON.stringify(keys.map((key) => localStorage.getItem(key)));
        let rejected = false;
        try { mergeGuestBackup(data); } catch { rejected = true; }
        assert(rejected, "Invalid backup accepted");
        assert(JSON.stringify(keys.map((key) => localStorage.getItem(key))) === before, "Rejected backup changed storage");
      });
      const id = "N5:kanji:一";
      const merged = mergeGuestBackup({ ...valid, learned: [...new Set([...valid.learned, id])],
        reviews: { [id]: nextReview(null, "good") } });
      assert(merged.learned >= valid.learned.length && buildGuestBackup().learned.includes(id), "Guest merge lost flags");
      assert(readReview("guest")[id].stage === 1, "Review backup failed");
      assert(buildGuestBackup().learned.every((id) => knownStudyIds().has(id)), "Unknown exported IDs");
      const beforeFailure = JSON.stringify(keys.map((key) => localStorage.getItem(key)));
      const setItem = Storage.prototype.setItem;
      let writes = 0;
      let quotaRejected = false;
      try {
        Storage.prototype.setItem = function(key, value) {
          if (++writes === 3) throw new DOMException("Simulated quota failure", "QuotaExceededError");
          return setItem.call(this, key, value);
        };
        try { mergeGuestBackup(valid); } catch { quotaRejected = true; }
      } finally { Storage.prototype.setItem = setItem; }
      assert(quotaRejected && JSON.stringify(keys.map((key) => localStorage.getItem(key))) === beforeFailure, "Failed restore did not roll back");
      const config = window.nihongoKaidanConfig;
      try {
        window.nihongoKaidanConfig = { supabaseUrl: "https://test.supabase.co", supabasePublishableKey: "sb_secret_invalid" };
        let rejected = false;
        try { checkAccountSetup(); } catch { rejected = true; }
        assert(rejected, "Secret configuration was not rejected");
      } finally { window.nihongoKaidanConfig = config; }
      const ids = Object.values(progressCatalog).flat();
      assert(ids.length === new Set(ids).size, "Duplicate cloud IDs");
      return { passed: true, results, reviewIntervalsVerified: reviewIntervals, stableIDs: ids.length, invalidBackupsRejected: invalid.length };
    } finally {
      backup.forEach(([key, value]) => value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value));
      renderLevel(originalLevel);
    }
  }