const levels = {
    N5: {
      kicker: "THE FIRST STEPS",
      title: "Build your foundation",
      description: "Understand familiar everyday expressions and simple sentences. Get comfortable reading kana, recognizing basic kanji, and introducing yourself.",
      targets: [["Kanji", "≈ 100"], ["Vocabulary", "≈ 800"], ["Grammar", "Core basics"], ["Reading", "Short phrases"]],
      examples: [["Kanji", "日・人・学", "day · person · study"], ["Vocabulary", "学生・学校", "student · school"], ["Grammar patterns", "〜は〜です", "Topic + description"]],
      focus: "Master hiragana and katakana, core particles, everyday verbs, and simple present, past, and negative forms.",
      checklist: [["Kanji foundations", "漢字"], ["Everyday vocabulary", "言葉"], ["Essential grammar", "文法"], ["Listening & reading", "読む・聞く"]]
    },
    N4: {
      kicker: "BUILDING CONFIDENCE",
      title: "Grow your everyday Japanese",
      description: "Follow conversations on familiar topics and read short passages. Extend the grammar and vocabulary you need for daily life.",
      targets: [["Kanji", "≈ 300"], ["Vocabulary", "≈ 1,500"], ["Grammar", "Basic patterns"], ["Reading", "Short passages"]],
      examples: [["Kanji", "駅・道・近", "station · road · near"], ["Vocabulary", "運転・必要", "driving · necessary"], ["Grammar patterns", "〜と思います", "I think that…"]],
      focus: "Connect ideas with common conjunctions, express plans and reasons, and understand casual as well as polite forms.",
      checklist: [["Kanji in context", "漢字"], ["Daily-life vocabulary", "言葉"], ["Connected sentences", "文法"], ["Short texts & audio", "読む・聞く"]]
    },
    N3: {
      kicker: "THE BRIDGE LEVEL",
      title: "Connect the dots",
      description: "Bridge beginner and advanced Japanese. Understand everyday conversations at near-natural speed and follow a range of written topics.",
      targets: [["Kanji", "≈ 650"], ["Vocabulary", "≈ 3,750"], ["Grammar", "Intermediate"], ["Reading", "Everyday texts"]],
      examples: [["Kanji", "経験・予定", "experience · plan"], ["Vocabulary", "手続き・影響", "procedure · influence"], ["Grammar patterns", "〜わけではない", "It does not mean that…"]],
      focus: "Learn to distinguish similar grammar patterns, infer meaning from context, and read longer passages without translating every word.",
      checklist: [["Intermediate kanji", "漢字"], ["Topic-based vocabulary", "言葉"], ["Nuanced grammar", "文法"], ["Longer texts & audio", "読む・聞く"]]
    },
    N2: {
      kicker: "INDEPENDENT JAPANESE",
      title: "Work with authentic material",
      description: "Read articles and commentary on a variety of subjects. Follow coherent conversations and grasp the speaker's intent.",
      targets: [["Kanji", "≈ 1,000"], ["Vocabulary", "≈ 6,000"], ["Grammar", "Advanced"], ["Reading", "Articles & essays"]],
      examples: [["Kanji", "状況・判断", "situation · judgment"], ["Vocabulary", "傾向・対策", "tendency · countermeasure"], ["Grammar patterns", "〜一方で", "while / on the other hand"]],
      focus: "Build reading speed, recognize formal written expressions, and listen for attitude, implication, and shifts in topic.",
      checklist: [["Advanced-use kanji", "漢字"], ["News & academic words", "言葉"], ["Formal grammar", "文法"], ["Articles & natural audio", "読む・聞く"]]
    },
    N1: {
      kicker: "ADVANCED MASTERY",
      title: "Read between the lines",
      description: "Engage with complex texts and lectures. Develop precision with abstract vocabulary, subtle nuance, and dense written Japanese.",
      targets: [["Kanji", "≈ 2,000"], ["Vocabulary", "≈ 10,000"], ["Grammar", "Nuance & register"], ["Reading", "Complex texts"]],
      examples: [["Kanji", "概念・促進", "concept · promotion"], ["Vocabulary", "懸念・顕著", "concern · remarkable"], ["Grammar patterns", "〜を余儀なくされる", "be forced to…"]],
      focus: "Study near-synonyms, idioms, and formal registers. Practice synthesizing information and identifying an author's position.",
      checklist: [["Nuanced kanji", "漢字"], ["Abstract & specialized words", "言葉"], ["Register & nuance", "文法"], ["Complex texts & lectures", "読む・聞く"]]
    }
  };
  
  const checklist = document.querySelector("#checklist");
  const kanaRowLabels = ["a", "ka", "sa", "ta", "na", "ha", "ma", "ya", "ra", "wa", "n"];
  const kanaRomaji = [
    ["a", "i", "u", "e", "o"],
    ["ka", "ki", "ku", "ke", "ko"],
    ["sa", "shi", "su", "se", "so"],
    ["ta", "chi", "tsu", "te", "to"],
    ["na", "ni", "nu", "ne", "no"],
    ["ha", "hi", "fu", "he", "ho"],
    ["ma", "mi", "mu", "me", "mo"],
    ["ya", "", "yu", "", "yo"],
    ["ra", "ri", "ru", "re", "ro"],
    ["wa", "", "", "", "wo"],
    ["n", "", "", "", ""]
  ];
  
  function progressHeader(title, total, kind = "item") {
    return `<div class="subsection-progress"><span class="subsection-progress-label">${title} <strong data-progress-count="${kind}">0 / ${total}</strong></span><div class="progress-track" role="progressbar" aria-label="${title}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0"><span data-progress-bar="${kind}"></span></div></div>`;
  }
  
  function getVocabularyEntries(level, item) {
    const [kanji, , , example, exampleReading, exampleMeaning] = item;
    const entries = example ? [[example, exampleReading, exampleMeaning]] : [];
    if (level === "N5") entries.push(...(n5Vocabulary[kanji] || []));
    if (!entries.length) {
      entries.push(...(vocabularyChoices[kanji] || kanjiVocabulary[kanji] || []).map(([word, reading, meaning]) => [
        escapeDictionaryText(word),
        escapeDictionaryText(reading.replace(/[\u30a1-\u30f6]/g, (character) =>
          String.fromCharCode(character.charCodeAt(0) - 0x60))),
        escapeDictionaryText(meaning)
      ]));
    }
    return entries;
  }
  
  function getTopicVocabularyTotal(level, topic) {
    return topic.items.reduce((total, item) => total + getVocabularyEntries(level, item).length, 0);
  }
  
  function getGrammarEntries(level) {
    return grammarCourse[level].map((lesson) => lesson.item);
  }
  
  function renderGrammarCards(level) {
    return `<div class="grammar-grid">${grammarCourse[level].map((lesson, index) => {
      const [pattern, meaning, explanation, example, translation] = lesson.item.map(escapeDictionaryText);
      return `<article class="grammar-card" data-grammar-index="${index}" data-grammar-category="${lesson.category}" data-grammar-type="${lesson.type}">
        <p class="usage-label">${index + 1}. ${grammarEntryTypes[lesson.type]} · ${grammarCategories[lesson.category]}</p>
        <span class="grammar-pattern" lang="ja">${pattern}</span><span class="grammar-meaning">${meaning}</span>
        <p class="grammar-explanation">${explanation}</p><p class="grammar-example" lang="ja">${example}<span class="grammar-translation" lang="en">${translation}</span></p>
        <label class="subsection-check"><input type="checkbox" data-progress-item /><span>I've studied this ${lesson.type === "pair" ? "paired lesson" : "entry"}</span></label></article>`;
    }).join("")}</div>`;
  }
  
  function renderN5Study(level) {
    const isN5 = level === "N5";
    document.querySelector("#topic-vocabulary").innerHTML = isN5 ? `
      <section class="lesson-block" aria-labelledby="vocabulary-title">
        <div class="lesson-block-heading"><div><span class="lesson-step">03</span><h3 id="vocabulary-title">Everyday vocabulary by topic</h3></div><span class="lesson-caption">Words beyond the kanji tables</span></div>
        <p class="study-help">Learn these kana-based words and expressions in context. Track these words here; vocabulary attached to kanji still progresses automatically when you learn its kanji. The Vocabulary summary combines both sets of study entries.</p>
        <div class="vocabulary-topics">${n5Study.vocabularyTopics.map((topic) => `
          <section class="vocabulary-topic tracked-subsection" data-progress-id="N5-vocabulary-${topic.id}">
            <h4>${topic.title}</h4><p class="study-help">${topic.note}</p>
            ${progressHeader("Words learned", topic.items.length)}
            <div class="vocabulary-grid">${topic.items.map(([word, reading, meaning, example, translation]) => `
              <article class="vocabulary-card"><h5 lang="ja">${word}</h5><span lang="ja" class="word-reading">${reading}</span><p>${meaning}</p><p lang="ja">${example}<span lang="en" class="grammar-translation">${translation}</span></p><label class="subsection-check"><input type="checkbox" data-progress-item aria-label="Mark ${word} (${meaning}) learned" /><span>I've learned this word</span></label></article>`).join("")}</div>
          </section>`).join("")}</div>
      </section>` : "";
    const questions = getPracticeQuestions(level);
    document.querySelector("#n5-practice").innerHTML = `
      <section class="lesson-block" aria-labelledby="practice-title">
        <div class="lesson-block-heading"><div><span class="lesson-step">06</span><h3 id="practice-title">${level} practice check</h3></div><span class="lesson-caption">Original questions · not a mock JLPT</span></div>
        <p class="study-help">Work through the grammar modules in order, then try these questions. Review the explanations after checking. This short practice score is not saved and does not mark lessons learned.</p>
        <form id="n5-quiz" novalidate>
          <div class="practice-grid">${questions.map((question, index) => `
            <fieldset class="practice-question" aria-describedby="feedback-${index}"><legend>${index + 1}. ${question.prompt}</legend>
              ${question.options.map((option, optionIndex) => `<label><input type="radio" name="question-${index}" value="${optionIndex}" /><span lang="ja">${option}</span></label>`).join("")}
              <p class="practice-feedback" id="feedback-${index}" hidden></p>
            </fieldset>`).join("")}</div>
          <div class="practice-actions"><button class="study-button" type="submit">Check answers</button><button class="study-button secondary" type="reset">Try again</button><p id="quiz-result" role="status" aria-live="polite"></p></div>
        </form>
      </section>`;
    {
      const form = document.querySelector("#n5-quiz");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        let correct = 0;
        let answered = 0;
        questions.forEach((question, index) => {
          const selected = form.querySelector(`input[name="question-${index}"]:checked`);
          const isCorrect = selected !== null && Number(selected.value) === question.answer;
          if (selected) answered += 1;
          if (isCorrect) correct += 1;
          const feedback = form.querySelector(`#feedback-${index}`);
          feedback.hidden = false;
          feedback.dataset.correct = String(isCorrect);
          feedback.textContent = `${selected ? isCorrect ? "Correct." : "Not quite." : "Not answered."} Answer: ${question.options[question.answer]}. ${question.explanation}`;
        });
        form.querySelector("#quiz-result").textContent = `${correct} / ${questions.length} correct; ${answered} / ${questions.length} answered. Review the explanations below each question.`;
      });
      const clearFeedback = () => {
        form.querySelectorAll(".practice-feedback").forEach((feedback) => { feedback.hidden = true; });
        form.querySelector("#quiz-result").textContent = "";
      };
      form.addEventListener("reset", clearFeedback);
      form.addEventListener("change", clearFeedback);
    }
  }
  
  function getKanjiReadings(level, kanji) {
    const [kunyomi, onyomi] = kanjiReadings[level][kanji] || ["—", "—"];
    return [kunyomi, onyomi.replace(/[\u3041-\u3096]/g, (character) =>
      String.fromCharCode(character.charCodeAt(0) + 0x60)
    )];
  }
  
  function renderKanaChart(level, id, title, subtitle, rows) {
    return `<div class="kana-chart tracked-subsection" data-progress-id="${level}-kana-${id}">
      <h4>${title}<span>${subtitle}</span></h4>
      ${progressHeader(`${title} rows learned`, rows.length)}
      <div class="kana-row-list">${rows.map((row, index) =>
        `<div class="kana-row-item">
          <div class="kana-row">
            <span class="kana-row-label">${kanaRowLabels[index]}</span>
            ${row.map((character, column) => character
              ? `<span class="kana-cell"><span class="kana-char" lang="ja">${character}</span><span class="kana-romaji">${kanaRomaji[index][column]}</span></span>`
              : `<span class="kana-cell kana-cell-empty" aria-hidden="true"></span>`
            ).join("")}
          </div>
          <div class="kana-row-track">
            <label class="kana-row-check"><input type="checkbox" data-progress-item aria-label="Mark ${title} ${kanaRowLabels[index]} row learned" /><span>Learn row</span></label>
            <span class="kana-row-progress" aria-hidden="true"><span></span></span>
          </div>
        </div>`
      ).join("")}</div>
    </div>`;
  }
  
  function renderLesson(level) {
    const lesson = lessonData[level];
    const hasKanaFoundation = level === "N5";
    document.querySelector("#lesson-title").innerHTML = `${level} study notes<span>.</span>`;
    document.querySelector("#lesson-intro").textContent = `${lesson.intro} The kanji below are a curated study set, not an exhaustive level list.`;
    document.querySelector("#lesson-level-mark").textContent = level;
    document.querySelector("#kana-foundation").innerHTML = hasKanaFoundation
      ? `<section class="kana-foundation" aria-labelledby="kana-title">
          <div class="kana-top"><span class="kana-step">01</span><div><h3 id="kana-title">First step: Hiragana &amp; Katakana</h3><p>${lesson.kanaNote}</p></div></div>
          <div class="kana-charts">
            ${renderKanaChart(level, "hiragana", "Hiragana", "ひらがな · native words and grammar", kanaRows)}
            ${renderKanaChart(level, "katakana", "Katakana", "カタカナ · loanwords and names", katakanaRows)}
          </div>
          <p class="kana-note">Study the matching sounds across each row: あ / ア = a, い / イ = i, う / ウ = u, え / エ = e, お / オ = o.</p>
        </section>`
      : "";
    document.querySelector("#kanji-step").textContent = hasKanaFoundation ? "02" : "01";
    document.querySelector("#grammar-step").textContent = hasKanaFoundation ? "04" : "02";
    document.querySelector("#conversation-step").textContent = hasKanaFoundation ? "05" : "03";
    document.querySelector("#kanji-topics").innerHTML = `
      <section class="kanji-primer" aria-labelledby="kanji-primer-title">
        <h4 id="kanji-primer-title">Kanji: the essentials</h4>
        <p><strong>What are kanji?</strong> Characters that represent meanings and are used alongside hiragana and katakana in Japanese writing. Many came from Chinese characters, and their pronunciation depends on the word and context.</p>
        <p><strong>How are they formed?</strong> Some began as pictures or simple symbols; many combine meaning-bearing parts with sound-bearing parts. These patterns can offer clues, but are not rules for guessing every character.</p>
        <p><strong>How many?</strong> There is no single total for all kanji ever used. Japan's commonly used <em>Jōyō Kanji</em> list contains 2,136 characters. There is also no fixed count of characters with native Japanese readings (<em>kun'yomi</em>).</p>
        <p><strong>How many for N5?</strong> The JLPT publishes no official kanji list or required count. Around 80–100 basic kanji is a common study estimate. This site now includes the source catalogue's estimated N5–N1 sets, plus the original curated characters. Source assignments are estimates; completing this catalogue does not guarantee exam coverage.</p>
        <p><strong>Kun'yomi and on'yomi:</strong> Kun'yomi are native Japanese readings, often used when a kanji stands alone or with hiragana endings. On'yomi are Japanese readings adapted from Chinese, often used in compounds, not modern Chinese pronunciation. Following the usual dictionary convention, kun'yomi are shown in hiragana (ひと) and on'yomi in katakana (ジン・ニン); whole-word pronunciations stay in hiragana. These are tendencies, not strict rules; learn each reading with example words. A dash means no common beginner reading is listed here.</p>
        <p>Kanji are grouped by meaning into original study categories. A character can fit several subjects; its placement here is a study aid, not an official JLPT classification or a textbook chapter list. Your existing learned marks are preserved. Words illustrate their kanji; they are not an official level-specific vocabulary list and may contain characters from later levels.</p>
        <p>Added dictionary meanings, readings and vocabulary: EDRDG / KANJIDIC, JMdict and JMnedict, CC BY-SA 4.0. Rare characters without eligible word examples have clearly labelled given-name examples instead. <a href="kanji-license.html">Data sources, changes and licence</a>.</p>
      </section>
      <nav class="kanji-category-nav" aria-label="Kanji categories">${lesson.kanjiTopics.map((topic) =>
        `<button type="button" data-kanji-category="${topic.id}">${topic.title} (${topic.items.length})</button>`
      ).join("")}</nav>
      ${lesson.kanjiTopics.map((topic) =>
      `<section id="kanji-${topic.id}" class="kanji-topic tracked-subsection" data-progress-id="${level}-kanji-${topic.id}">
        <div class="kanji-topic-heading"><h4><button type="button" class="kanji-topic-toggle" aria-expanded="false" aria-controls="kanji-${topic.id}-body"><span class="kanji-toggle-icon" aria-hidden="true"></span><span>${topic.title}</span><span class="kanji-topic-count">${topic.items.length} kanji</span></button></h4>${progressHeader("Kanji learned", topic.items.length)}</div>
        <p class="kanji-topic-preview" lang="ja">${topic.items.slice(0, 20).map(([kanji]) => kanji).join(" ")}${topic.items.length > 20 ? ` <span lang="en">+${topic.items.length - 20} more</span>` : ""}</p>
        ${topic.note ? `<p class="kanji-topic-note">${topic.note}</p>` : ""}
        <div class="kanji-topic-body" id="kanji-${topic.id}-body" hidden>
        <p class="kanji-topic-note">Mark a kanji learned to include all its listed words in your Vocabulary progress. Uncheck it to remove them.</p>
        <div class="kanji-table-wrap"><table class="kanji-table">
          <thead><tr><th scope="col">Kanji</th><th scope="col">Kun'yomi · ひらがな</th><th scope="col">On'yomi · カタカナ</th><th scope="col">Meaning</th><th scope="col">Vocabulary</th><th scope="col">Word reading</th><th scope="col">Meaning</th><th scope="col">Kanji learned</th></tr></thead>
          <tbody>${topic.items.map(([kanji, , meaning], kanjiIndex) => {
            const [kunyomi, onyomi] = getKanjiReadings(level, kanji);
            const vocabulary = getVocabularyEntries(level, topic.items[kanjiIndex]);
            const displayRows = vocabulary.length ? vocabulary : [["—", "—", "Vocabulary examples not added yet"]];
            return displayRows.map(([word, wordReading, wordMeaning], wordIndex) =>
              `<tr>${wordIndex === 0 ? `<td lang="ja" rowspan="${displayRows.length}">${kanji}</td><td class="kanji-reading" lang="ja" rowspan="${displayRows.length}">${kunyomi}</td><td class="kanji-reading" lang="ja" rowspan="${displayRows.length}">${onyomi}</td><td rowspan="${displayRows.length}">${meaning}</td>` : ""}<td class="kanji-example" lang="ja">${word}</td><td class="kanji-reading" lang="ja">${wordReading}</td><td>${wordMeaning}</td>${wordIndex === 0 ? `<td rowspan="${displayRows.length}"><label class="kanji-learn-control"><input type="checkbox" class="kanji-check" data-progress-item data-vocabulary-count="${vocabulary.length}" aria-label="Mark ${kanji} (${meaning}) learned" /><span class="sr-only">Kanji learned</span></label></td>` : ""}</tr>`
            ).join("");
          }).join("")}</tbody>
        </table></div>
        </div>
      </section>`
    ).join("")}`;
    const grammarSection = document.querySelector("#grammar-section");
    grammarSection.dataset.progressId = `${level}-grammar`;
    const grammarCounts = getGrammarCounts(level);
    grammarSection.innerHTML = `${progressHeader("Grammar study entries completed", grammarCourse[level].length)}
      <p class="study-help">${grammarCourse[level].length} study entries: ${grammarCounts.construction} construction lessons, ${grammarCounts.use} distinct-use/application lessons, ${grammarCounts.variant} form/register variants and ${grammarCounts.pair} paired-pattern lessons. Paired lessons revisit two constructions; they are not additional independent patterns. These are teaching estimates, not an official or exhaustive JLPT list.</p>
      <p class="study-help">N = noun; V = verb; dictionary form is the plain non-past form. A paired lesson shows two separate examples, not one combined sentence.</p>
      ${renderGrammarCards(level)}`;
    document.querySelector("#conversation-context").textContent = lesson.conversation.context;
    document.querySelector("#conversation-lines").innerHTML = lesson.conversation.lines.map(([speaker, japanese, reading, translation]) =>
      `<div class="conversation-line"><span class="speaker">${speaker}</span><div><span class="conversation-japanese" lang="ja">${japanese}</span><span class="conversation-reading" lang="ja">${reading}</span><span class="conversation-translation" lang="en">${translation}</span></div></div>`
    ).join("");
    const conversationSection = document.querySelector("#conversation-section");
    conversationSection.dataset.progressId = `${level}-conversation`;
    conversationSection.querySelectorAll(":scope > .subsection-progress, :scope > .subsection-check").forEach((element) => element.remove());
    conversationSection.insertAdjacentHTML("beforeend", `${progressHeader("Conversation practiced", 1)}<label class="subsection-check"><input type="checkbox" data-progress-item /><span>I've practiced this conversation</span></label>`);
    renderN5Study(level);
    initializeTrackers();
  }
  
  function initializeTrackers() {
    document.querySelectorAll(".tracked-subsection").forEach((group) => {
      const storageKey = `nihongo-kaidan-progress-${group.dataset.progressId}-item`;
      const items = [...group.querySelectorAll("[data-progress-item]")];
      if (!items.length) return;
      let saved = [];
      try {
        const stored = JSON.parse(accountProgress.getItem(storageKey) || "[]");
        if (Array.isArray(stored)) saved = stored;
      } catch (error) {
        console.warn(`Could not read saved progress for ${group.dataset.progressId}.`, error);
        group.dataset.progressError = "true";
        items.forEach((item) => { item.disabled = true; });
        const label = group.querySelector('[data-progress-count="item"]');
        if (label) label.textContent = "Saved progress could not be read. Tracking paused.";
        return;
      }
      delete group.dataset.progressError;
      items.forEach((item, index) => {
        item.checked = saved[index] === true;
        item.disabled = !accountProgress.ready;
        item.addEventListener("change", () => updateTracker(group, storageKey));
      });
      updateTracker(group, storageKey);
    });
    updateCoreAreas(document.querySelector("#level-badge").textContent);
  }
  
  function updateTracker(group, storageKey) {
    const items = [...group.querySelectorAll("[data-progress-item]")];
    const completed = items.filter((item) => item.checked).length;
    const total = items.length;
    const count = group.querySelector('[data-progress-count="item"]');
    const bar = group.querySelector('[data-progress-bar="item"]');
    const progress = bar?.closest('[role="progressbar"]');
    if (count) count.textContent = `${completed} / ${total}`;
    if (bar) bar.style.width = `${total ? completed / total * 100 : 0}%`;
    if (progress) progress.setAttribute("aria-valuenow", String(completed));
    if (group.dataset.progressId.includes("-kana-")) {
      items.forEach((item) => {
        const rowTrack = item.closest(".kana-row-item")?.querySelector(".kana-row-progress > span");
        if (rowTrack) rowTrack.style.width = item.checked ? "100%" : "0%";
      });
    }
    let saveError = group.querySelector(":scope > .progress-save-error");
    try {
      accountProgress.setItem(storageKey, JSON.stringify(items.map((item) => item.checked)));
      saveError?.remove();
    } catch (error) {
      console.warn(`Could not save progress for ${group.dataset.progressId}.`, error);
      if (!saveError) {
        saveError = document.createElement("p");
        saveError.className = "progress-save-error";
        saveError.setAttribute("role", "alert");
        const header = group.querySelector(":scope > .subsection-progress");
        if (header) header.after(saveError); else group.prepend(saveError);
      }
      saveError.textContent = "Couldn't save on this device — browser storage may be full or blocked. Your latest ticks will be lost when you leave this page.";
    }
    updateCoreAreas(document.querySelector("#level-badge").textContent);
  }
  
  function readCompleted(key, total) {
    try {
      const saved = JSON.parse(accountProgress.getItem(key) || "[]");
      return Array.isArray(saved) ? saved.slice(0, total).filter((item) => item === true).length : 0;
    } catch (error) {
      console.warn(`Could not read saved progress for ${key}.`, error);
      return 0;
    }
  }
  
  function updateCoreAreas(level) {
    if (!lessonData[level]) return;
    const kanaAreas = level === "N5" ? [
      { id: "hiragana", title: "Hiragana", storage: "N5-kana-hiragana", total: 11 },
      { id: "katakana", title: "Katakana", storage: "N5-kana-katakana", total: 11 }
    ] : [];
    const topics = lessonData[level].kanjiTopics;
    const kanjiTotal = topics.reduce((sum, topic) => sum + topic.items.length, 0);
    const kanjiCompleted = topics.reduce((sum, topic) =>
      sum + readCompleted(`nihongo-kaidan-progress-${level}-kanji-${topic.id}-item`, topic.items.length), 0);
    const vocabularyCompleted = [...document.querySelectorAll(`[data-progress-id^="${level}-kanji-"] .kanji-check:checked`)]
      .reduce((sum, item) => sum + Number(item.dataset.vocabularyCount), 0);
    const vocabularyTopics = level === "N5" ? n5Study.vocabularyTopics : [];
    const topicVocabularyCompleted = vocabularyTopics.reduce((sum, topic) =>
      sum + readCompleted(`nihongo-kaidan-progress-N5-vocabulary-${topic.id}-item`, topic.items.length), 0);
    const vocabularyTotal = topics.reduce((sum, topic) => sum + getTopicVocabularyTotal(level, topic), 0)
      + vocabularyTopics.reduce((sum, topic) => sum + topic.items.length, 0);
    const grammarTotal = getGrammarEntries(level).length;
    const areas = [
      ...kanaAreas.map((area) => ({
        ...area,
        completed: readCompleted(`nihongo-kaidan-progress-${area.storage}-item`, area.total)
      })),
      { id: "kanji", title: "Kanji", completed: kanjiCompleted, total: kanjiTotal },
      { id: "vocabulary", title: "Vocabulary covered", completed: vocabularyCompleted + topicVocabularyCompleted, total: vocabularyTotal },
      { id: "grammar", title: "Grammar study entries", completed: readCompleted(`nihongo-kaidan-progress-${level}-grammar-item`, grammarTotal), total: grammarTotal },
      { id: "listening-reading", title: "Conversation practised", completed: readCompleted(`nihongo-kaidan-progress-${level}-conversation-item`, 1), total: 1 }
    ];
    const rows = areas.map(({ id, title, completed, total }) =>
      `<div class="core-progress-row" data-core-area="${id}"><div class="core-progress-heading"><span class="check-text">${title}</span><span class="core-progress-count">${completed} / ${total}</span></div><div class="progress-track" role="progressbar" aria-label="${title} progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${completed}"><span style="width:${total ? completed / total * 100 : 0}%"></span></div></div>`
    ).join("");
    checklist.innerHTML = rows;
    const completedAreas = areas.filter((area) => area.total > 0 && area.completed === area.total).length;
    const total = areas.reduce((sum, area) => sum + area.total, 0);
    const completed = areas.reduce((sum, area) => sum + area.completed, 0);
    document.querySelector("#check-count").textContent = `${completedAreas} / ${areas.length} areas`;
    document.querySelector("#progress-bar").style.width = `${total ? completed / total * 100 : 0}%`;
    const overallTrack = document.querySelector("#core-progress-track");
    overallTrack.setAttribute("aria-valuemax", String(total));
    overallTrack.setAttribute("aria-valuenow", String(completed));
  }
  
  function renderLevel(level) {
    const data = levels[level];
    document.querySelector("#level-badge").textContent = level;
    renderExamInfo(level);
    renderLesson(level);
    document.querySelector("#level-badge").textContent = level;
    document.querySelector("#level-kicker").textContent = data.kicker;
    document.querySelector("#level-title").textContent = data.title;
    document.querySelector("#level-description").textContent = data.description;
    document.querySelector("#level-focus-text").textContent = data.focus;
    document.querySelector("#target-grid").innerHTML = data.targets.map(([label, value]) =>
      `<div class="target"><span class="target-label">${label} ${label === "Kanji" || label === "Vocabulary" ? "study target" : ""}</span><span class="target-value">${value}</span></div>`
    ).join("");
    const kanjiIncluded = lessonData[level].kanjiTopics.reduce((sum, topic) => sum + topic.items.length, 0);
    const order = ["N5", "N4", "N3", "N2", "N1"];
    const cumulative = new Set(order.slice(0, order.indexOf(level) + 1).flatMap((id) =>
      lessonData[id].kanjiTopics.flatMap((topic) => topic.items.map(([character]) => character))
    )).size;
    const vocabulary = lessonData[level].kanjiTopics.flatMap((topic) =>
      topic.items.flatMap((item) => getVocabularyEntries(level, item)));
    const separateVocabulary = level === "N5" ? n5Study.vocabularyTopics.flatMap((topic) => topic.items) : [];
    const vocabularyRows = vocabulary.length + separateVocabulary.length;
    const distinctWords = new Set([...vocabulary, ...separateVocabulary].map(([word]) => word)).size;
    document.querySelector("#content-coverage").textContent =
      `Included: ${kanjiIncluded} kanji in this level; ${cumulative} unique kanji across N5 through ${level}. Vocabulary: ${vocabularyRows} study entries (${distinctWords} distinct written words). Grammar: ${grammarCourse[level].length} study entries, including ${getGrammarCounts(level).pair} paired lessons (not independent patterns). Repeated words count once per linked kanji. The approximate targets above are cumulative estimates, not exact list sizes. Review earlier level pages for earlier kanji and grammar.`;
    document.querySelector("#examples-grid").innerHTML = data.examples.map(([label, value, meaning]) =>
      `<div class="example"><span class="example-label">${label}</span><span class="example-value" lang="ja">${value}</span><span class="example-meaning">${meaning}</span></div>`
    ).join("");
  
    updateCoreAreas(level);
    accountProgress.refresh();
    renderStudyNavigation(level);
    initializeStudyTools(level);
  }
  
  function getStudySections(level) {
    return [
      ...(level === "N5" ? [["kana", "Hiragana & Katakana", "Start with the kana charts and row-by-row progress."]] : []),
      ["kanji", "Kanji", "Study topic-based characters, readings and related words."],
      ["vocabulary", "Vocabulary", "Review words, pronunciations and English meanings."],
      ["grammar", "Grammar", "Learn patterns with explanations and translated examples."],
      ["conversation", "Conversation", "Practise short dialogues and their translations."],
      ["reading", "Reading", "Read original passages and check your understanding."],
      ["review", "Flashcards & review", "Reveal answers and revisit difficult kanji on a spaced schedule."],
      ["practice", "Practice quiz", "Check readings, meanings, grammar and comprehension."]
    ];
  }
  
  function renderStudyNavigation(level) {
    const sections = getStudySections(level);
    document.querySelector("#study-section-cards").innerHTML = sections.map(([id, title, description]) =>
      `<a class="study-section-card" href="#${id}"><h3>${title}</h3><p>${description}</p><span>Open ${title} →</span></a>`
    ).join("");
    document.querySelector("#linked-vocabulary").innerHTML = `
      <section class="lesson-block" aria-labelledby="linked-vocabulary-title">
        <h3 id="linked-vocabulary-title">Vocabulary linked to kanji</h3>
        <p class="study-help">These words progress automatically when you learn their kanji. <a href="#kanji">Open Kanji to update progress</a>. Repeated words are shown with each character they help you practise. Added words come from JMdict; they illustrate the character, not a guaranteed JLPT vocabulary level. Dictionary usage labels are retained where relevant. A few rare characters have explicitly labelled JMnedict given-name examples instead of general vocabulary. <a href="kanji-license.html">Dictionary attribution and licence</a>.</p>
        ${lessonData[level].kanjiTopics.filter((topic) => getTopicVocabularyTotal(level, topic) > 0).map((topic) => `
          <section class="study-module"><h4>${topic.title}</h4><div class="vocabulary-grid">
            ${topic.items.flatMap((item) => getVocabularyEntries(level, item).map(([word, reading, meaning]) =>
              `<article class="vocabulary-card" data-vocabulary-kanji="${item[0]}" data-category="${topic.id}"><h5 lang="ja">${word}</h5><span class="word-reading" lang="ja">${reading}</span><p>${meaning}</p><p>Kanji: <span lang="ja">${item[0]}</span></p><p class="usage-label">${getVocabularyLabel(level, item)}</p></article>`
            )).join("")}
          </div></section>`).join("")}
      </section>`;
    showStudySection();
  }
  
  function showStudySection() {
    const level = document.body.dataset.level;
    const requested = location.hash.slice(1);
    const section = getStudySections(level).find(([id]) => id === requested);
    document.querySelectorAll("[data-overview]").forEach((element) => { element.hidden = Boolean(section); });
    document.querySelector("#study-content").hidden = !section;
    document.querySelector("#section-back").hidden = !section;
    document.querySelectorAll("[data-study-section]").forEach((element) => {
      element.hidden = !section || element.dataset.studySection !== section[0];
    });
    document.querySelector("#jlpt-title").textContent = section ? `${level} · ${section[1]}` : `${level} study space`;
    document.querySelector("#section-description").textContent = section ? section[2] : "Exam information, progress, and study sections for your level.";
    document.querySelector("#lesson-title").textContent = section ? section[1] : `${level} study notes`;
    document.querySelector("#lesson-intro").textContent = section
      ? `${section[2]} ${["review", "reading", "practice"].includes(section[0])
        ? "Review ratings and exercise scores do not mark lessons learned."
        : "Your progress is shared with this level's overview."}`
      : lessonData[level].intro;
    document.title = `${level}${section ? ` ${section[1]}` : " study sections"} — Nihongo Kaidan`;
  }
  
  window.addEventListener("hashchange", () => {
    showStudySection();
    document.querySelector("#jlpt-title").tabIndex = -1;
    document.querySelector("#jlpt-title").focus();
    window.scrollTo(0, 0);
  });
  
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
  
  const progressCatalog = {};
  Object.keys(lessonData).forEach((level) => {
    const add = (group, ids) => { progressCatalog[`nihongo-kaidan-progress-${group}-item`] = ids; };
    lessonData[level].kanjiTopics.forEach((topic) =>
      add(`${level}-kanji-${topic.id}`, topic.items.map(([kanji]) => `${level}:kanji:${kanji}`)));
    add(`${level}-grammar`, grammarCourse[level].map((lesson) => lesson.id));
    add(`${level}-conversation`, [`${level}:conversation:main`]);
  });
  ["hiragana", "katakana"].forEach((script) => {
    progressCatalog[`nihongo-kaidan-progress-N5-kana-${script}-item`] =
      kanaRowLabels.map((row) => `N5:kana:${script}:${row}`);
  });
  n5Study.vocabularyTopics.forEach((topic) => {
    progressCatalog[`nihongo-kaidan-progress-N5-vocabulary-${topic.id}-item`] =
      topic.items.map(([word]) => `N5:vocabulary:${topic.id}:${word}`);
  });
  renderLevel(document.body.dataset.level);
  accountProgress.initialize(progressCatalog, () => renderLevel(document.querySelector("#level-badge").textContent));