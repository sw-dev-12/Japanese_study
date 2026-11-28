const pageLevel = document.body.dataset.level;
document.head.insertAdjacentHTML("beforeend", `
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&amp;family=Manrope:wght@400;500;600;700;800&amp;family=Noto+Sans+JP:wght@400;500;600;700&amp;display=swap" rel="stylesheet" />`);
document.body.innerHTML = `
  <div class="app-shell">
    <aside class="sidebar" aria-label="Main navigation">
      <a class="brand" href="index.html"><img class="brand-mark" src="logo.svg" alt="" width="38" height="38" /><span class="brand-text"><span>Nihongo Kaidan<span class="brand-period">.</span></span><small class="brand-ja" lang="ja">日本語階段</small></span></a>
      <div class="sidebar-label">YOUR STUDY MAP</div>
      <nav class="side-nav">
        <a class="nav-link" href="index.html">Overview</a>
        <a class="nav-link active" href="jlpt.html">JLPT levels</a>
        <a class="nav-link" href="business.html">Business Japanese</a>
      </nav>
      <div class="sidebar-footer">Your progress is saved on this device.</div>
    </aside>
    <main>
      <header class="topbar"><div class="breadcrumb"><a href="jlpt.html">JLPT LEVELS</a> <span>/</span> ${pageLevel}</div><a href="business.html" class="top-link">Business Japanese</a></header>
      <details class="account-panel" id="account-panel" hidden>
        <summary id="account-title">Your study account</summary>
        <p id="account-user">Guest study</p>
        <p>Study free as a guest, or sign in (Google, Microsoft, Facebook, X or email) to sync progress across devices.</p>
        <div class="account-actions">
          <button type="button" class="study-button" id="account-login">Sign in / create account</button>
          <button type="button" class="study-button secondary" id="account-signout" hidden>Sign out</button>
          <button type="button" class="study-button secondary" id="account-import" hidden>Merge this browser's guest progress</button>
          <button type="button" class="study-button secondary" id="account-retry">Retry sync / refresh</button>
        </div>
        <p class="account-privacy">Merging only adds learned items. Sign out on shared devices. Sessions and pending changes are stored in this browser. Quiz scores are not synced.</p>
      </details>
      <p id="account-status" role="status" aria-live="polite"></p>
      <details class="account-panel">
        <summary>Back up &amp; restore progress</summary>
        <p>Progress is saved in this browser. Export a backup file so clearing browser data or changing devices doesn't erase your learned items and review history.</p>
        <div class="account-actions">
          <button type="button" class="study-button secondary" id="backup-export">Export backup</button>
          <label class="study-button secondary">Choose backup <input type="file" id="backup-file" accept=".json,application/json" /></label>
          <button type="button" class="study-button secondary" id="backup-import" disabled>Merge selected backup</button>
          <button type="button" class="study-button secondary" id="setup-check" hidden>Check account setup</button>
        </div>
        <p id="backup-status" role="status" aria-live="polite"></p>
        <p id="setup-status" role="status" aria-live="polite"></p>
        <p>Restore checks the whole file first, then adds learned items without clearing current ones.</p>
      </details>
      <nav class="level-tabs" aria-label="JLPT levels">
        ${["N5", "N4", "N3", "N2", "N1"].map((level) => `<a class="level-tab${level === pageLevel ? " active" : ""}" href="${level.toLowerCase()}.html"${level === pageLevel ? ' aria-current="page"' : ""}>${level}</a>`).join("")}
      </nav>
      <section class="roadmap-section jlpt-page" aria-labelledby="jlpt-title">
        <div class="section-heading"><div><div class="eyebrow">YOUR LEVEL</div><h1 id="jlpt-title" class="page-title">${pageLevel} study space</h1><p id="section-description">Choose a study section below.</p></div></div>
        <a class="section-back" id="section-back" href="#overview" hidden>← Back to ${pageLevel} study sections</a>
        <section class="exam-info" id="exam-info" aria-label="${pageLevel} exam information" data-overview></section>
        <div class="level-detail" id="level-detail" data-overview>
          <div class="level-overview">
            <div class="level-title-row"><span class="level-badge" id="level-badge">${pageLevel}</span><div><span class="level-kicker" id="level-kicker"></span><h2 id="level-title"></h2></div></div>
            <p class="level-description" id="level-description"></p>
            <div class="target-grid" id="target-grid"></div><p class="study-help" id="content-coverage"></p><div class="examples-grid" id="examples-grid"></div>
            <div class="level-focus"><p><strong>What to focus on</strong><span id="level-focus-text"></span></p></div>
          </div>
          <div class="study-panel">
            <div class="panel-heading"><div><span class="panel-kicker">YOUR STUDY PROGRESS</span><h3>Core study areas</h3></div><span id="check-count" class="check-count"></span></div>
            <div class="progress-track" id="core-progress-track" role="progressbar" aria-label="Overall core study progress" aria-valuemin="0" aria-valuemax="1" aria-valuenow="0"><span id="progress-bar"></span></div>
            <div class="checklist" id="checklist"></div><p class="save-note" id="progress-save-note"></p>
          </div>
        </div>
        <section id="study-section-menu" data-overview aria-labelledby="study-menu-title"><h2 id="study-menu-title">Study notes</h2><div class="study-section-cards" id="study-section-cards"></div></section>
        <section class="lesson-section" id="study-content" aria-labelledby="lesson-title" hidden>
          <div class="lesson-heading"><div><h2 id="lesson-title"></h2><p id="lesson-intro"></p></div><span class="lesson-level-mark" id="lesson-level-mark" aria-hidden="true"></span></div>
          <div id="kana-foundation" data-study-section="kana" hidden></div>
          <section class="lesson-block" data-study-section="kanji" aria-labelledby="kanji-title" hidden>
            <div class="lesson-block-heading"><div><span class="lesson-step" id="kanji-step"></span><h3 id="kanji-title">Kanji study set</h3></div><span class="lesson-caption">One learned control per kanji</span></div>
            <div class="kanji-topics" id="kanji-topics"></div>
          </section>
          <div id="linked-vocabulary" data-study-section="vocabulary" hidden></div>
          <div id="topic-vocabulary" data-study-section="vocabulary" hidden></div>
          <section class="lesson-block" data-study-section="grammar" aria-labelledby="grammar-title" hidden>
            <div class="lesson-block-heading"><div><span class="lesson-step" id="grammar-step"></span><h3 id="grammar-title">Grammar patterns & study lessons</h3></div></div>
            <div class="tracked-subsection" id="grammar-section"></div>
          </section>
          <section class="lesson-block" data-study-section="conversation" aria-labelledby="conversation-title" hidden>
            <div class="lesson-block-heading"><div><span class="lesson-step" id="conversation-step"></span><h3 id="conversation-title">Everyday conversation</h3></div></div>
            <div class="conversation-card tracked-subsection" id="conversation-section"><div id="conversation-context" class="conversation-context"></div><div id="conversation-lines" class="conversation-lines"></div></div>
          </section>
          <div id="n5-practice" data-study-section="practice" hidden></div>
          <div id="reading-lessons" data-study-section="reading" hidden></div>
          <div id="review-tools" data-study-section="review" hidden></div>
        </section>
        <p class="estimate-note">Study targets and selected lessons are not official or exhaustive JLPT lists.</p>
      </section>
      <footer class="footer"><a class="footer-brand" href="index.html"><span lang="ja">階段</span> Nihongo Kaidan<span>.</span></a><a href="jlpt.html">All JLPT levels</a></footer>
    </main>
  </div>`;