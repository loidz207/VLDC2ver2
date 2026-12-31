/* ==========================================================================
   PH1120 Vật lý Đại cương 2 (ĐHBK Hà Nội) — Interactive Quiz & Study Engine
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'vldc2_ph1120_state_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];

  // Sort chapters by order (1..8)
  const CHAPTERS = (window.VLDC2_CHAPTERS || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));

  // Persistent state
  let store = loadStore();

  // Ephemeral UI state
  let route = { view: 'dashboard' };
  let openAccordions = new Set(CHAPTERS.length ? [CHAPTERS[0].id] : []);
  let quizRuntime = {
    mode: 'practice',       // 'practice' | 'exam'
    subTab: 'both',         // 'both' | 'quiz' | 'study' (for Part I & II)
    p4Tab: 'quiz',          // 'quiz' | 'essays'
    dangFilter: 'all',      // 'all' | 'p2_d1' .. 'p2_d6'
    levelFilter: 'all',     // 'all' | 'M1' | 'M2' | 'M3' | 'M4'
    statusFilter: 'all',    // 'all' | 'unanswered' | 'wrong' | 'bookmarked'
    shuffledIds: null,      // optional shuffled order for current view
    examAnswers: {},        // { qId: optionIndex }
    examFlags: {},          // { qId: true }
    examSubmitted: false,
    examTimerSec: 0,
    examTimerId: null,
    examShowOnlyWrong: false,
    mockQuestions: [],
    mockMeta: null
  };

  // Build flat index of all questions across all 8 chapters
  const ALL_QUESTIONS = [];
  const QUESTION_MAP = {};
  const CHAPTER_MAP = {};

  function indexAllData() {
    ALL_QUESTIONS.length = 0;
    CHAPTERS.forEach(ch => {
      CHAPTER_MAP[ch.id] = ch;
      const addList = (list, meta) => {
        (list || []).forEach(q => {
          const enriched = Object.assign({}, q, {
            _chId: ch.id,
            _chOrder: ch.order,
            _chLabel: ch.chapterLabel,
            _chTitle: ch.title,
            _sectionKey: meta.sectionKey,
            _sectionLabel: meta.sectionLabel,
            _passage: meta.passages && q.passageId ? meta.passages[q.passageId] : null
          });
          ALL_QUESTIONS.push(enriched);
          QUESTION_MAP[enriched.id] = enriched;
        });
      };

      if (ch.part1) {
        if (ch.part1.sec1_1) addList(ch.part1.sec1_1.questions, { sectionKey: 'p1_1', sectionLabel: 'Phần I – 1.1 Công thức' });
        if (ch.part1.sec1_2) addList(ch.part1.sec1_2.questions, { sectionKey: 'p1_2', sectionLabel: 'Phần I – 1.2 Lý thuyết' });
        if (ch.part1.sec1_3) addList(ch.part1.sec1_3.questions, { sectionKey: 'p1_3', sectionLabel: 'Phần I – 1.3 Bẫy tư duy' });
      }
      if (ch.part2 && ch.part2.types) {
        ch.part2.types.forEach(dt => {
          addList(dt.questions, { sectionKey: dt.id, sectionLabel: `Phần II – Dạng ${dt.num}` });
        });
      }
      if (ch.part3) {
        addList(ch.part3.questions, {
          sectionKey: 'p3',
          sectionLabel: 'Phần III – Trắc nghiệm CK',
          passages: ch.part3.passages || {}
        });
      }
      if (ch.part4) {
        addList(ch.part4.questions, { sectionKey: 'p4', sectionLabel: 'Phần IV – Tự luận CK' });
      }
    });
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          theme: parsed.theme || 'light',
          sidebarCollapsed: !!parsed.sidebarCollapsed,
          answers: parsed.answers || {},       // { qId: { selected, correct } }
          bookmarks: parsed.bookmarks || {},   // { qId: true }
          mockHistory: parsed.mockHistory || []
        };
      }
    } catch (e) {}
    return { theme: 'light', sidebarCollapsed: false, answers: {}, bookmarks: {}, mockHistory: [] };
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {}
    updateGlobalProgressUI();
  }

  // Utilities
  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escJsArg(str) {
    if (str === null || str === undefined) return '';
    return esc(String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
  }

  function fmtText(str) {
    if (!str) return '';
    // Preserve clean line breaks and bold **...** without touching LaTeX
    return esc(str)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (e) {
      console.warn('KaTeX render warning:', e);
    }
  }

  function getChapterQuestions(chId, filterSection) {
    return ALL_QUESTIONS.filter(q => {
      if (q._chId !== chId) return false;
      if (!filterSection || filterSection === 'all') return true;
      if (filterSection === 'p1') return q._sectionKey.startsWith('p1_');
      if (filterSection === 'p2') return q._sectionKey.startsWith('p2_');
      return q._sectionKey === filterSection;
    });
  }

  function computeStats(questions) {
    let total = questions.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    questions.forEach(q => {
      const rec = store.answers[q.id];
      if (rec !== undefined) {
        answered++;
        if (rec.correct) correct++;
        else wrong++;
      }
    });
    return {
      total,
      answered,
      correct,
      wrong,
      pctDone: total ? Math.round((answered / total) * 100) : 0,
      pctAcc: answered ? Math.round((correct / answered) * 100) : 0
    };
  }

  function clearExamTimer() {
    if (quizRuntime.examTimerId) {
      clearInterval(quizRuntime.examTimerId);
      quizRuntime.examTimerId = null;
    }
  }

  function formatTimer(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  // Theme & Sidebar Controls
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', store.theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = store.theme === 'dark' ? '☀️' : '🌙';
  }

  window.toggleTheme = function () {
    store.theme = store.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveStore();
  };

  function applySidebarState() {
    document.body.classList.toggle('sidebar-collapsed', !!store.sidebarCollapsed);
    const btn = document.getElementById('sidebar-toggle-btn');
    if (btn) {
      btn.title = store.sidebarCollapsed
        ? 'Hiện mục lục (phím Tab)'
        : 'Ẩn mục lục (phím Tab)';
    }
  }

  window.toggleSidebar = function (force) {
    const isMobile = window.innerWidth <= 960;
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    if (isMobile) {
      const willOpen = typeof force === 'boolean' ? force : !sb.classList.contains('open');
      sb.classList.toggle('open', willOpen);
      ov.classList.toggle('open', willOpen);
    } else {
      const willCollapse = typeof force === 'boolean' ? !force : !store.sidebarCollapsed;
      store.sidebarCollapsed = willCollapse;
      applySidebarState();
      saveStore();
    }
  };

  window.openLightbox = function (src, caption) {
    const lb = document.getElementById('lightbox');
    document.getElementById('lightbox-img').src = src;
    const capEl = document.getElementById('lightbox-caption');
    capEl.innerHTML = fmtText(caption || '');
    renderMath(capEl);
    lb.classList.remove('hidden');
  };

  window.closeLightbox = function () {
    document.getElementById('lightbox').classList.add('hidden');
  };

  window.openConstantsModal = function () {
    const modal = document.getElementById('constants-modal');
    const body = document.getElementById('constants-modal-body');
    const activeCh = route.chId ? CHAPTER_MAP[route.chId] : CHAPTERS[0];
    let html = `
      <div class="card" style="margin-bottom:14px">
        <div class="card-title">Hằng số chuẩn đề thi PH1120 (ĐHBK Hà Nội)</div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Đại lượng</th><th>Ký hiệu</th><th>Giá trị chuẩn SI</th></tr></thead>
            <tbody>
              <tr><td>Số Pi</td><td>$\\pi$</td><td>$3{,}14$</td></tr>
              <tr><td>Gia tốc trọng trường</td><td>$g$</td><td>$9{,}81\\text{ m/s}^2$</td></tr>
              <tr><td>Hằng số điện môi chân không</td><td>$\\varepsilon_0$</td><td>$8{,}86 \\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2) = 8{,}86 \\cdot 10^{-12}\\text{ F/m}$</td></tr>
              <tr><td>Hằng số Coulomb</td><td>$k = \\dfrac{1}{4\\pi\\varepsilon_0}$</td><td>$\\approx 9 \\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$</td></tr>
              <tr><td>Độ từ thẩm chân không</td><td>$\\mu_0$</td><td>$4\\pi \\cdot 10^{-7}\\text{ H/m} \\approx 1{,}2566 \\cdot 10^{-6}\\text{ T}\\cdot\\text{m/A}$</td></tr>
              <tr><td>Tốc độ ánh sáng chân không</td><td style="white-space:nowrap">$c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$</td><td>$3{,}00 \\cdot 10^8\\text{ m/s}$</td></tr>
              <tr><td>Điện tích nguyên tố</td><td>$e$</td><td>$1{,}60 \\cdot 10^{-19}\\text{ C}$</td></tr>
              <tr><td>Khối lượng electron</td><td>$m_e$</td><td>$9{,}10 \\cdot 10^{-31}\\text{ kg}$</td></tr>
              <tr><td>Khối lượng proton</td><td>$m_p$</td><td>$1{,}67 \\cdot 10^{-27}\\text{ kg}$</td></tr>
              <tr><td>Hằng số Boltzmann</td><td>$k_B$</td><td>$1{,}38 \\cdot 10^{-23}\\text{ J/K}$</td></tr>
            </tbody>
          </table>
        </div>
      </div>`;
    if (activeCh && activeCh.constants) {
      html += `
        <div class="constants-strip">
          <strong>Ghi chú gốc của ${esc(activeCh.chapterLabel)} (${esc(activeCh.title)}):</strong><br>
          ${fmtText(activeCh.constants)}
        </div>`;
    }
    body.innerHTML = html;
    renderMath(body);
    modal.classList.remove('hidden');
  };

  window.closeConstantsModal = function () {
    document.getElementById('constants-modal').classList.add('hidden');
  };

  // Navigation
  window.navigate = function (newRoute) {
    clearExamTimer();
    const sameChapterSection =
      route.view === newRoute.view &&
      route.chId === newRoute.chId &&
      route.section === newRoute.section;

    route = Object.assign({}, newRoute);
    if (!sameChapterSection) {
      quizRuntime.mode = newRoute.examMode ? 'exam' : 'practice';
      quizRuntime.subTab = newRoute.subTab || 'both';
      quizRuntime.p4Tab = newRoute.p4Tab || 'quiz';
      quizRuntime.dangFilter = newRoute.dangFilter || 'all';
      quizRuntime.levelFilter = 'all';
      quizRuntime.statusFilter = 'all';
      quizRuntime.shuffledIds = null;
      quizRuntime.examAnswers = {};
      quizRuntime.examFlags = {};
      quizRuntime.examSubmitted = false;
      quizRuntime.examShowOnlyWrong = false;
    }

    if (route.chId) openAccordions.add(route.chId);
    if (window.innerWidth <= 960) toggleSidebar(false);
    renderSidebar();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  window.toggleChapterAccordion = function (chId) {
    if (openAccordions.has(chId)) openAccordions.delete(chId);
    else openAccordions.add(chId);
    renderSidebar();
  };

  function updateGlobalProgressUI() {
    const st = computeStats(ALL_QUESTIONS);
    const pt = document.getElementById('sidebar-progress-text');
    const pf = document.getElementById('sidebar-progress-fill');
    if (pt) pt.textContent = `${st.answered}/${st.total} (${st.pctDone}%)`;
    if (pf) pf.style.width = `${st.pctDone}%`;

    const mb = document.getElementById('mistake-badge');
    if (mb) {
      mb.textContent = st.wrong;
      mb.classList.toggle('hidden', st.wrong === 0);
    }
  }

  function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    if (!nav) return;

    const totalMistakes = computeStats(ALL_QUESTIONS).wrong;
    const totalBookmarks = Object.keys(store.bookmarks).length;

    let html = `
      <div class="nav-group-label">Điều hướng nhanh</div>
      <button class="nav-item ${route.view === 'dashboard' ? 'active' : ''}" onclick="navigate({ view: 'dashboard' })">
        <span>🏠</span><span>Tổng quan & Tiến độ</span>
        <span class="nav-pill">${ALL_QUESTIONS.length} câu</span>
      </button>
      <button class="nav-item ${route.view === 'mock-setup' || route.view === 'mock-exam' ? 'active' : ''}" onclick="navigate({ view: 'mock-setup' })">
        <span>⏱️</span><span>Thi thử Cuối kỳ Tổng hợp</span>
      </button>
      <button class="nav-item ${route.view === 'review-bank' ? 'active' : ''}" onclick="navigate({ view: 'review-bank', tab: 'mistakes' })">
        <span>🔖</span><span>Câu sai & Đánh dấu</span>
        <span class="nav-pill">${totalMistakes + totalBookmarks}</span>
      </button>
      <button class="nav-item ${route.view === 'formulas-all' ? 'active' : ''}" onclick="navigate({ view: 'formulas-all' })">
        <span>📖</span><span>Kho Công thức & 48 Bẫy</span>
      </button>

      <div class="nav-group-label">8 Chuyên đề PH1120 (Đúng mục file)</div>
    `;

    CHAPTERS.forEach(ch => {
      const isOpen = openAccordions.has(ch.id);
      const isChActive = route.view === 'chapter' && route.chId === ch.id;
      const chAll = getChapterQuestions(ch.id);
      const q11 = (ch.part1 && ch.part1.sec1_1 && ch.part1.sec1_1.questions || []).length;
      const q12 = (ch.part1 && ch.part1.sec1_2 && ch.part1.sec1_2.questions || []).length;
      const q13 = (ch.part1 && ch.part1.sec1_3 && ch.part1.sec1_3.questions || []).length;
      const q2 = getChapterQuestions(ch.id, 'p2').length;
      const q3 = (ch.part3 && ch.part3.questions || []).length;
      const q4 = (ch.part4 && ch.part4.questions || []).length;

      const subItem = (sec, label, count) => {
        const active = isChActive && route.section === sec ? 'active' : '';
        return `<button class="sub-nav-item ${active}" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: '${sec}' })">
          <span>${label}</span><span class="sub-nav-badge">${count}</span>
        </button>`;
      };

      html += `
        <div class="ch-acc ${isOpen ? 'open' : ''}">
          <button class="ch-acc-head ${isChActive ? 'active-ch' : ''}" onclick="toggleChapterAccordion('${ch.id}')">
            <span class="ch-num-dot">${ch.order}</span>
            <span class="ch-acc-title">
              <span style="display:block;font-size:0.68rem;color:var(--text-soft);font-weight:600">${esc(ch.chapterLabel)}</span>
              ${esc(ch.title)}
            </span>
            <span class="ch-acc-chevron">▶</span>
          </button>
          <div class="ch-acc-body">
            ${subItem('all', '📋 Tổng hợp cả Chuyên đề', chAll.length)}
            ${subItem('p1_1', 'I.1.1 Sơ đồ & Công thức', q11)}
            ${subItem('p1_2', 'I.1.2 Lý thuyết Tự luận', q12)}
            ${subItem('p1_3', 'I.1.3 6 Bẫy tư duy', q13)}
            ${subItem('p2', 'II. 6 Dạng bài tập & VD', q2)}
            ${subItem('p3', 'III. 16 Câu TN chuẩn CK', q3)}
            ${subItem('p4', 'IV. 4 Bài Tự luận chuẩn CK', q4)}
          </div>
        </div>
      `;
    });

    nav.innerHTML = html;
    updateGlobalProgressUI();
  }

  function setBreadcrumb(parts) {
    const bc = document.getElementById('breadcrumb');
    if (!bc) return;
    bc.innerHTML = parts.map((p, i) => (i === 0 ? esc(p) : `<span class="bc-sep">/</span>${esc(p)}`)).join('');
  }

  // Main Router
  function renderMain() {
    const main = document.getElementById('main-content');
    if (!main) return;

    if (route.view === 'dashboard') renderDashboard(main);
    else if (route.view === 'chapter') renderChapterView(main);
    else if (route.view === 'mock-setup') renderMockSetup(main);
    else if (route.view === 'mock-exam') renderMockExam(main);
    else if (route.view === 'review-bank') renderReviewBank(main);
    else if (route.view === 'formulas-all') renderAllFormulasView(main);
    else if (route.view === 'search') renderSearchResults(main, route.query || '');
    else renderDashboard(main);

    renderMath(main);
  }

  /* ========================================================================
     VIEW 1: DASHBOARD
     ======================================================================== */
  function renderDashboard(el) {
    setBreadcrumb(['Tổng quan khóa học PH1120']);
    const globalStats = computeStats(ALL_QUESTIONS);
    const totalP3 = CHAPTERS.reduce((s, c) => s + ((c.part3 && c.part3.questions) || []).length, 0);
    const totalEssays = CHAPTERS.reduce((s, c) => s + ((c.part4 && c.part4.essays) || []).length, 0);
    const totalTraps = CHAPTERS.reduce((s, c) => s + ((c.part1 && c.part1.sec1_3 && c.part1.sec1_3.traps) || []).length, 0);

    let html = `
      <section class="hero-banner">
        <div class="hero-kicker">Đại học Bách Khoa Hà Nội • Học phần PH1120</div>
        <h1>Hệ thống Ôn tập & Trắc nghiệm Vật lý Đại cương 2</h1>
        <p>Tích hợp trọn vẹn <strong>8 Chuyên đề PDF</strong> (từ Điện trường tĩnh đến Maxwell – Sóng điện từ), phân chia chuẩn từng Phần I – II – III – IV như trong tài liệu gốc: đầy đủ công thức, lý thuyết tự luận, ${totalTraps} bẫy tư duy, 48 dạng bài tập, ${totalP3} câu trắc nghiệm chuẩn thi CK và ${totalEssays} bài tự luận có lời giải chi tiết.</p>
        <div class="hero-actions">
          <button class="btn hero-btn-light" onclick="navigate({ view: 'mock-setup' })">⏱️ Bắt đầu Thi thử Cuối kỳ</button>
          <button class="btn hero-btn-ghost" onclick="navigate({ view: 'chapter', chId: 'ch1', section: 'p1_1' })">📘 Học từ Chương 1</button>
          <button class="btn hero-btn-ghost" onclick="navigate({ view: 'formulas-all' })">📖 Tra cứu Công thức & Bẫy</button>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Tổng ngân hàng câu hỏi</div>
          <div class="stat-value">${ALL_QUESTIONS.length}</div>
          <div class="stat-sub">Phủ 100% cả 4 Phần của 8 file</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Đã hoàn thành</div>
          <div class="stat-value">${globalStats.answered} <span style="font-size:0.9rem;color:var(--text-muted)">(${globalStats.pctDone}%)</span></div>
          <div class="stat-sub">Đúng ${globalStats.correct} • Sai ${globalStats.wrong}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Tỉ lệ chính xác</div>
          <div class="stat-value">${globalStats.answered ? globalStats.pctAcc + '%' : '—'}</div>
          <div class="stat-sub">Mục tiêu thi CK: ≥ 85%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Cấu trúc trọn bộ</div>
          <div class="stat-value">8 CĐ</div>
          <div class="stat-sub">${totalP3} TN gốc • ${totalEssays} Tự luận • ${totalTraps} Bẫy</div>
        </div>
      </section>

      <div class="section-heading">
        <h2>📚 8 Chuyên đề theo đúng cấu trúc tài liệu VLDC2-2</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-outline btn-sm" onclick="exportProgress()">⬇️ Xuất tiến độ</button>
          <button class="btn btn-outline btn-sm" onclick="resetAllProgress()">🗑️ Xóa tiến độ</button>
        </div>
      </div>

      <section class="chapters-grid">
    `;

    CHAPTERS.forEach(ch => {
      const chQs = getChapterQuestions(ch.id);
      const st = computeStats(chQs);
      html += `
        <article class="chapter-card">
          <div class="chapter-card-top">
            <div>
              <span class="ch-tag">${esc(ch.chapterLabel)}</span>
              <h3>${esc(ch.title)}</h3>
              <div class="chapter-card-sub">${esc(ch.subtitle)}</div>
            </div>
            <div style="text-align:right;flex-shrink:0">
              <strong style="font-size:0.95rem;color:var(--primary)">${st.pctDone}%</strong>
              <div style="font-size:0.74rem;color:var(--text-soft)">${st.answered}/${st.total} câu</div>
            </div>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width:${st.pctDone}%"></div>
          </div>
          <div class="ch-quick-links">
            <button class="ch-quick-btn" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: 'p1_1' })">I.1 Công thức</button>
            <button class="ch-quick-btn" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: 'p1_2' })">I.2 Lý thuyết</button>
            <button class="ch-quick-btn" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: 'p1_3' })">I.3 6 Bẫy</button>
            <button class="ch-quick-btn" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: 'p2' })">II. 6 Dạng BT</button>
            <button class="ch-quick-btn" style="background:var(--crimson-soft);color:var(--crimson);border-color:var(--crimson-border)" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: 'p3' })">III. 16 Câu CK</button>
            <button class="ch-quick-btn" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: 'p4' })">IV. 4 Tự luận</button>
          </div>
        </article>
      `;
    });

    html += `</section>`;

    if (store.mockHistory.length > 0) {
      html += `
        <div class="section-heading"><h2>🏆 Lịch sử Thi thử Cuối kỳ gần đây</h2></div>
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Thời gian</th><th>Phạm vi đề</th><th>Kết quả</th><th>Điểm (thang 10)</th></tr></thead>
              <tbody>
                ${store.mockHistory.slice(0, 8).map(h => `
                  <tr>
                    <td>${esc(h.date)}</td>
                    <td>${esc(h.label)}</td>
                    <td>${h.correct}/${h.total} câu đúng</td>
                    <td><strong>${h.score10}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    el.innerHTML = html;
  }

  /* ========================================================================
     VIEW 2: CHAPTER SECTION VIEW (Exact PDF Structure!)
     ======================================================================== */
  function renderChapterView(el) {
    const ch = CHAPTER_MAP[route.chId];
    if (!ch) return renderDashboard(el);

    const sec = route.section || 'all';
    const sectionTitles = {
      all: 'Tổng hợp toàn Chuyên đề',
      p1_1: 'Phần I – Mục 1.1: Sơ đồ & Bảng công thức cốt lõi',
      p1_2: 'Phần I – Mục 1.2: Trọng tâm Lý thuyết Tự luận',
      p1_3: 'Phần I – Mục 1.3: Cảnh báo 6 Bẫy tư duy kinh điển',
      p2: 'Phần II: Hệ thống 6 Dạng bài tập trọng tâm & Ví dụ mẫu',
      p3: 'Phần III: Trắc nghiệm tổng hợp chuẩn form thi CK (16 Câu gốc)',
      p4: 'Phần IV: Bài tập Tự luận chuẩn form thi CK (04 Bài)'
    };

    setBreadcrumb([`${ch.chapterLabel}: ${ch.title}`, sectionTitles[sec] || sec]);

    let html = `
      <div class="page-header-card">
        <span class="ch-tag">${esc(ch.chapterLabel)} • ${esc(ch.sourceFile)}</span>
        <h1>${esc(ch.title)} — ${esc(sectionTitles[sec] || '')}</h1>
        <div class="meta-line">${esc(ch.subtitle)}</div>
        ${ch.constants ? `<div class="constants-strip">${fmtText(ch.constants)}</div>` : ''}
      </div>

      <div class="tabs-bar">
        ${[
          ['all', '📋 Tất cả'],
          ['p1_1', 'I.1.1 Công thức'],
          ['p1_2', 'I.1.2 Lý thuyết'],
          ['p1_3', 'I.1.3 6 Bẫy'],
          ['p2', 'II. 6 Dạng BT'],
          ['p3', 'III. 16 Câu CK'],
          ['p4', 'IV. 4 Tự luận']
        ].map(([k, lbl]) => `
          <button class="tab-btn ${sec === k ? 'active' : ''}" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: '${k}' })">${lbl}</button>
        `).join('')}
      </div>
    `;

    if (sec === 'p1_1') {
      html += renderStudyQuizTabs(getChapterQuestions(ch.id, 'p1_1').length);
      if (quizRuntime.subTab !== 'quiz') html += renderSec1_1Study(ch);
      if (quizRuntime.subTab !== 'study') html += renderQuizBlock(getChapterQuestions(ch.id, 'p1_1'), { title: 'Trắc nghiệm Mục 1.1 – Công thức cốt lõi', defaultExamMin: 12 });
    } else if (sec === 'p1_2') {
      html += renderStudyQuizTabs(getChapterQuestions(ch.id, 'p1_2').length);
      if (quizRuntime.subTab !== 'quiz') html += renderSec1_2Study(ch);
      if (quizRuntime.subTab !== 'study') html += renderQuizBlock(getChapterQuestions(ch.id, 'p1_2'), { title: 'Trắc nghiệm Mục 1.2 – Lý thuyết Tự luận', defaultExamMin: 10 });
    } else if (sec === 'p1_3') {
      html += renderStudyQuizTabs(getChapterQuestions(ch.id, 'p1_3').length);
      if (quizRuntime.subTab !== 'quiz') html += renderSec1_3Study(ch);
      if (quizRuntime.subTab !== 'study') html += renderQuizBlock(getChapterQuestions(ch.id, 'p1_3'), { title: 'Trắc nghiệm Mục 1.3 – Phá 6 Bẫy tư duy kinh điển', defaultExamMin: 10 });
    } else if (sec === 'p2') {
      html += renderPart2Section(ch);
    } else if (sec === 'p3') {
      html += renderQuizBlock(getChapterQuestions(ch.id, 'p3'), {
        title: 'Phần III – 16 Câu Trắc nghiệm chuẩn form thi Cuối kỳ',
        defaultExamMin: 25,
        isPart3Original: true
      });
    } else if (sec === 'p4') {
      html += renderPart4Section(ch);
    } else {
      // ALL questions of chapter
      html += renderQuizBlock(getChapterQuestions(ch.id, 'all'), {
        title: `Tổng hợp toàn bộ câu hỏi trắc nghiệm ${ch.chapterLabel}`,
        defaultExamMin: 60
      });
    }

    el.innerHTML = html;
  }

  function renderStudyQuizTabs(qCount) {
    return `
      <div class="filter-pills">
        <button class="pill-btn ${quizRuntime.subTab === 'both' ? 'active' : ''}" onclick="setSubTab('both')">⚡ Vừa xem kiến thức vừa làm bài</button>
        <button class="pill-btn ${quizRuntime.subTab === 'quiz' ? 'active' : ''}" onclick="setSubTab('quiz')">✍️ Chỉ làm Trắc nghiệm (${qCount} câu)</button>
        <button class="pill-btn ${quizRuntime.subTab === 'study' ? 'active' : ''}" onclick="setSubTab('study')">📚 Chỉ xem Kiến thức trong file</button>
      </div>
    `;
  }

  window.setSubTab = function (t) {
    quizRuntime.subTab = t;
    renderMain();
  };

  window.setP4Tab = function (t) {
    quizRuntime.p4Tab = t;
    renderMain();
  };

  window.setDangFilter = function (df) {
    quizRuntime.dangFilter = df;
    quizRuntime.shuffledIds = null;
    renderMain();
  };

  // Render Phần I – 1.1 Study Content
  function renderSec1_1Study(ch) {
    const s = ch.part1 && ch.part1.sec1_1;
    if (!s) return '';
    let html = '';

    if (ch.overview) {
      html += `<div class="card"><div class="card-title">🧭 Tổng quan chuyên đề</div><div>${fmtText(ch.overview)}</div></div>`;
    }

    if (s.mindmap) {
      html += `
        <div class="card">
          <div class="card-title">🗺️ Sơ đồ hệ thống kiến thức (Hình ${ch.order}.1)</div>
          <div class="mindmap-root">
            <strong>${fmtText(s.mindmap.rootTitle)}</strong>
            ${s.mindmap.rootSub ? `<span>${fmtText(s.mindmap.rootSub)}</span>` : ''}
          </div>
          <div class="mindmap-branches">
            ${(s.mindmap.branches || []).map(b => `
              <div class="mindmap-branch">
                <h4>${fmtText(b.title)}</h4>
                <ul>${(b.bullets || []).map(bl => `<li>${fmtText(bl)}</li>`).join('')}</ul>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    (s.formulaGroups || []).forEach(g => {
      html += `
        <div class="card">
          <div class="card-title">⚙️ ${fmtText(g.groupTitle)}</div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:48px">TT</th>
                  <th style="width:22%">Đại lượng / Định luật</th>
                  <th style="width:40%">Biểu thức chuẩn (SI)</th>
                  <th>Điều kiện áp dụng & Lưu ý thi CK</th>
                </tr>
              </thead>
              <tbody>
                ${(g.rows || []).map(r => `
                  <tr>
                    <td><strong>${esc(r.num)}</strong></td>
                    <td><strong>${fmtText(r.name)}</strong></td>
                    <td>${fmtText(r.formula)}</td>
                    <td>${fmtText(r.note)}</td>
                  </tr>
                  ${(r.figures && r.figures.length) ? `
                  <tr class="formula-fig-row">
                    <td colspan="4">
                      <div class="formula-fig-grid">
                        ${r.figures.map(fig => `
                          <div class="formula-fig-item" onclick="openLightbox('${escJsArg(fig.src)}', '${escJsArg(fig.title)}')">
                            <img src="${esc(fig.src)}" alt="${esc(fig.title)}" loading="lazy" />
                            <div class="formula-fig-cap">${fmtText(fig.title)}</div>
                          </div>
                        `).join('')}
                      </div>
                    </td>
                  </tr>
                  ` : ''}
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    });

    return html;
  }

  // Render Phần I – 1.2 Study Content
  function renderSec1_2Study(ch) {
    const s = ch.part1 && ch.part1.sec1_2;
    if (!s) return '';
    let html = '';

    if (s.intro) {
      html += `<div class="card"><div>${fmtText(s.intro)}</div></div>`;
    }

    (s.topics || []).forEach(tp => {
      html += `
        <div class="topic-box">
          <div class="topic-box-header">⚖️ ${fmtText(tp.label)}${tp.title ? ' – ' + fmtText(tp.title) : ''}</div>
          <div class="topic-box-body">
            ${(tp.points || []).map(pt => `
              <div class="topic-point">
                ${pt.heading ? `<strong>${fmtText(pt.heading)}:</strong> ` : ''}${fmtText(pt.content)}
              </div>
            `).join('')}
            ${tp.figure ? `
              <div class="theory-fig-box" onclick="openLightbox('${escJsArg(tp.figure)}', '${escJsArg(tp.label + ' ' + (tp.title || ''))}')">
                <img src="${esc(tp.figure)}" alt="Hình minh họa lý thuyết" loading="lazy" />
                <div class="fig-hint">Nhấn vào hình để phóng to</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    });

    if (s.summaryTable && s.summaryTable.headers && s.summaryTable.rows && s.summaryTable.rows.length) {
      html += `
        <div class="card">
          <div class="card-title">📊 ${fmtText(s.summaryTable.caption || 'Bảng tổng hợp trọng tâm')}</div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>${s.summaryTable.headers.map(h => `<th>${fmtText(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${s.summaryTable.rows.map(row => `
                  <tr>${row.map(cell => `<td>${fmtText(cell)}</td>`).join('')}</tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    return html;
  }

  // Render Phần I – 1.3 Study Content
  function renderSec1_3Study(ch) {
    const s = ch.part1 && ch.part1.sec1_3;
    if (!s) return '';
    return `
      <div class="card">
        <div class="card-title" style="color:var(--crimson)">⚠️ 6 Bẫy lý thuyết sinh viên PH1120 hay mất điểm nhất</div>
        <div class="trap-grid">
          ${(s.traps || []).map(tr => `
            <div class="trap-card">
              <div class="trap-card-head">
                <span class="trap-num">BẪY #${esc(tr.num)}</span>
                <span class="trap-title">${fmtText(tr.title)}</span>
              </div>
              ${tr.source ? `<div class="trap-source">Nguồn: ${fmtText(tr.source)}</div>` : ''}
              <div class="trap-detail">${fmtText(tr.detail)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Render Phần II (6 Dạng bài tập)
  function renderPart2Section(ch) {
    const types = (ch.part2 && ch.part2.types) || [];
    const activeDang = quizRuntime.dangFilter || 'all';
    const filteredTypes = activeDang === 'all' ? types : types.filter(t => t.id === activeDang);

    let html = `
      <div class="filter-pills">
        <button class="pill-btn ${activeDang === 'all' ? 'active' : ''}" onclick="setDangFilter('all')">Tất cả 6 Dạng (${getChapterQuestions(ch.id, 'p2').length} câu)</button>
        ${types.map(dt => `
          <button class="pill-btn ${activeDang === dt.id ? 'active' : ''}" onclick="setDangFilter('${dt.id}')">Dạng ${dt.num} (${(dt.questions || []).length})</button>
        `).join('')}
      </div>
    `;

    const qs = activeDang === 'all' ? getChapterQuestions(ch.id, 'p2') : getChapterQuestions(ch.id, activeDang);
    html += renderStudyQuizTabs(qs.length);

    if (quizRuntime.subTab !== 'quiz') {
      filteredTypes.forEach(dt => {
        html += `
          <div class="method-card">
            <h3>📌 Dạng ${dt.num}: ${fmtText(dt.title.replace(/^Dạng\s*\d+\s*[:–-]?\s*/i, ''))}</h3>
            <ul>
              ${(dt.methods || []).map(m => `<li>${fmtText(m)}</li>`).join('')}
            </ul>
          </div>
        `;
      });
    }

    if (quizRuntime.subTab !== 'study') {
      const label = activeDang === 'all'
        ? 'Trắc nghiệm Phần II – Toàn bộ 6 Dạng (Ví dụ & Luyện tập)'
        : `Trắc nghiệm Phần II – Dạng ${filteredTypes[0] ? filteredTypes[0].num : ''}`;
      html += renderQuizBlock(qs, { title: label, defaultExamMin: Math.max(12, qs.length * 2) });
    }

    return html;
  }

  // Render Phần IV (4 Bài tự luận + Trắc nghiệm kiểm tra nhanh)
  function renderPart4Section(ch) {
    const p4 = ch.part4 || {};
    const qs = getChapterQuestions(ch.id, 'p4');
    const essays = p4.essays || [];

    let html = `
      <div class="filter-pills">
        <button class="pill-btn ${quizRuntime.p4Tab === 'quiz' ? 'active' : ''}" onclick="setP4Tab('quiz')">✍️ Trắc nghiệm kiểm tra nhanh (${qs.length} câu — ý a & ý b)</button>
        <button class="pill-btn ${quizRuntime.p4Tab === 'essays' ? 'active' : ''}" onclick="setP4Tab('essays')">📝 4 Bài Tự luận gốc & Đáp án chuẩn 2,0 điểm</button>
      </div>
    `;

    if (quizRuntime.p4Tab === 'quiz') {
      html += renderQuizBlock(qs, { title: 'Trắc nghiệm kiểm tra kiến thức & đáp số Phần IV (4 Bài Tự luận)', defaultExamMin: 15 });
    } else {
      html += `
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-bottom:14px">
          <button class="btn btn-outline btn-sm" onclick="toggleAllEssays(true)">👁️ Hiện tất cả lời giải</button>
          <button class="btn btn-outline btn-sm" onclick="toggleAllEssays(false)">🙈 Ẩn tất cả lời giải</button>
        </div>
      `;
      essays.forEach(es => {
        const idA = `sol_${ch.id}_b${es.num}_a`;
        const idB = `sol_${ch.id}_b${es.num}_b`;
        html += `
          <div class="essay-card">
            <div class="essay-head">📝 ${fmtText(es.title)}</div>
            <div class="essay-part">
              <span class="essay-part-label">Ý a) 1,0 điểm – Lý thuyết</span>
              <div>${fmtText(es.partA_prompt)}</div>
              <div style="margin-top:10px">
                <button class="btn btn-outline btn-sm" onclick="toggleSolBox('${idA}', this)">👁️ Xem đáp án chuẩn ý a)</button>
              </div>
              <div id="${idA}" class="essay-solution hidden">
                <strong>Đáp án chuẩn thang 1,0 điểm (Ý a):</strong><br>${fmtText(es.partA_solution)}
              </div>
            </div>
            <div class="essay-part">
              <span class="essay-part-label">Ý b) 1,0 điểm – Bài tập</span>
              <div class="q-body" style="margin-bottom:8px">
                <div class="q-stem">${fmtText(es.partB_prompt)}</div>
                ${es.partB_figure ? `
                  <div class="q-fig-box" onclick="openLightbox('${escJsArg(es.partB_figure)}', '${escJsArg(es.title)}')">
                    <img src="${esc(es.partB_figure)}" alt="Hình bài tự luận" loading="lazy" />
                    <div class="fig-hint">Nhấn để phóng to</div>
                  </div>
                ` : ''}
              </div>
              <div>
                <button class="btn btn-outline btn-sm" onclick="toggleSolBox('${idB}', this)">👁️ Xem lời giải chi tiết ý b)</button>
              </div>
              <div id="${idB}" class="essay-solution hidden">
                <strong>Lời giải chi tiết & Đáp số chuẩn (Ý b):</strong><br>${fmtText(es.partB_solution)}
              </div>
            </div>
          </div>
        `;
      });
    }
    return html;
  }

  window.toggleSolBox = function (id, btn) {
    const el = document.getElementById(id);
    if (!el) return;
    const nowHidden = el.classList.toggle('hidden');
    if (btn) btn.textContent = nowHidden ? '👁️ Xem lời giải chi tiết' : '🙈 Ẩn lời giải';
  };

  window.toggleAllEssays = function (show) {
    document.querySelectorAll('.essay-solution').forEach(el => {
      el.classList.toggle('hidden', !show);
    });
  };

  /* ========================================================================
     REUSABLE INTERACTIVE QUIZ ENGINE (Practice Mode & Exam Mode)
     ======================================================================== */
  function getFilteredQuestions(baseList) {
    let list = baseList.slice();

    // Apply shuffled order if active
    if (quizRuntime.shuffledIds) {
      const idxMap = {};
      quizRuntime.shuffledIds.forEach((id, i) => { idxMap[id] = i; });
      list.sort((a, b) => (idxMap[a.id] ?? 99999) - (idxMap[b.id] ?? 99999));
    }

    if (quizRuntime.levelFilter !== 'all') {
      list = list.filter(q => (q.level || '').toUpperCase().includes(quizRuntime.levelFilter));
    }
    if (quizRuntime.mode === 'practice' && quizRuntime.statusFilter !== 'all') {
      list = list.filter(q => {
        const rec = store.answers[q.id];
        if (quizRuntime.statusFilter === 'unanswered') return !rec;
        if (quizRuntime.statusFilter === 'wrong') return rec && !rec.correct;
        if (quizRuntime.statusFilter === 'bookmarked') return !!store.bookmarks[q.id];
        return true;
      });
    }
    if (quizRuntime.mode === 'exam' && quizRuntime.examSubmitted && quizRuntime.examShowOnlyWrong) {
      list = list.filter(q => quizRuntime.examAnswers[q.id] !== q.answer);
    }
    return list;
  }

  function renderQuizBlock(baseQuestions, opts) {
    opts = opts || {};
    const questions = getFilteredQuestions(baseQuestions);
    const isExam = quizRuntime.mode === 'exam';
    const baseStats = computeStats(baseQuestions);

    // Toolbar
    let html = `
      <div class="quiz-toolbar">
        <div class="quiz-toolbar-group">
          <div class="mode-switch">
            <button class="${!isExam ? 'active' : ''}" onclick="switchQuizMode('practice', ${opts.defaultExamMin || 20})">⚡ Luyện tập (Hiện giải ngay)</button>
            <button class="${isExam ? 'active' : ''}" onclick="switchQuizMode('exam', ${opts.defaultExamMin || 20})">⏱️ Chế độ Thi thử (${opts.defaultExamMin || 20}p)</button>
          </div>
          ${!isExam ? `
            <select class="btn-chip" onchange="setLevelFilter(this.value)" title="Lọc theo mức độ">
              <option value="all" ${quizRuntime.levelFilter === 'all' ? 'selected' : ''}>Mức độ: Tất cả</option>
              <option value="M1" ${quizRuntime.levelFilter === 'M1' ? 'selected' : ''}>M1 (Nhận biết)</option>
              <option value="M2" ${quizRuntime.levelFilter === 'M2' ? 'selected' : ''}>M2 (Thông hiểu)</option>
              <option value="M3" ${quizRuntime.levelFilter === 'M3' ? 'selected' : ''}>M3 (Vận dụng)</option>
              <option value="M4" ${quizRuntime.levelFilter === 'M4' ? 'selected' : ''}>M4 (Vận dụng cao)</option>
            </select>
            <select class="btn-chip" onchange="setStatusFilter(this.value)" title="Lọc theo trạng thái">
              <option value="all" ${quizRuntime.statusFilter === 'all' ? 'selected' : ''}>Trạng thái: Tất cả (${baseQuestions.length})</option>
              <option value="unanswered" ${quizRuntime.statusFilter === 'unanswered' ? 'selected' : ''}>Chưa làm (${baseStats.total - baseStats.answered})</option>
              <option value="wrong" ${quizRuntime.statusFilter === 'wrong' ? 'selected' : ''}>Đã làm sai (${baseStats.wrong})</option>
              <option value="bookmarked" ${quizRuntime.statusFilter === 'bookmarked' ? 'selected' : ''}>Đã đánh dấu</option>
            </select>
          ` : ''}
        </div>
        <div class="quiz-toolbar-group">
          ${isExam && !quizRuntime.examSubmitted ? `
            <span id="exam-timer" class="timer-pill ${quizRuntime.examTimerSec < 180 ? 'urgent' : ''}">⏱ ${formatTimer(quizRuntime.examTimerSec)}</span>
            <button class="btn btn-crimson btn-sm" onclick="submitCurrentExam()">✅ Nộp bài & Chấm điểm</button>
          ` : ''}
          ${isExam && quizRuntime.examSubmitted ? `
            <button class="btn btn-outline btn-sm" onclick="toggleExamOnlyWrong()">${quizRuntime.examShowOnlyWrong ? '📋 Hiện tất cả câu' : '❌ Chỉ xem câu sai'}</button>
            <button class="btn btn-primary btn-sm" onclick="switchQuizMode('exam', ${opts.defaultExamMin || 20})">🔄 Làm lại đề</button>
          ` : ''}
          ${!isExam ? `
            <button class="btn btn-outline btn-sm" onclick="shuffleCurrentQuiz()">🔀 Trộn câu</button>
            ${baseStats.wrong > 0 ? `<button class="btn btn-outline btn-sm" style="color:var(--crimson);border-color:var(--crimson-border)" onclick="retryWrongAnswers()">🔁 Làm lại câu sai (${baseStats.wrong})</button>` : ''}
            <button class="btn btn-outline btn-sm" onclick="resetSectionAnswers()">🔄 Làm lại mục này</button>
          ` : ''}
        </div>
      </div>
    `;

    // Store active base list reference for actions
    window._ACTIVE_BASE_QUESTIONS = baseQuestions;
    window._ACTIVE_QUIZ_TITLE = opts.title || 'Bài kiểm tra';

    // Exam Result Banner
    if (isExam && quizRuntime.examSubmitted) {
      let c = 0;
      baseQuestions.forEach(q => {
        if (quizRuntime.examAnswers[q.id] === q.answer) c++;
      });
      const score10 = baseQuestions.length ? ((c / baseQuestions.length) * 10).toFixed(2).replace('.', ',') : '0,00';
      const gradeLabel = c / (baseQuestions.length || 1) >= 0.85 ? 'Xuất sắc (A / A+)' :
                         c / (baseQuestions.length || 1) >= 0.70 ? 'Khá – Giỏi (B / B+)' :
                         c / (baseQuestions.length || 1) >= 0.50 ? 'Đạt yêu cầu (C / D+)' : 'Cần ôn kỹ lại lý thuyết & bẫy!';
      html += `
        <div class="result-banner">
          <div>
            <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700">KẾT QUẢ CHẤM ĐIỂM TỰ ĐỘNG</div>
            <div class="result-score-big">${score10} / 10</div>
            <div style="margin-top:4px;font-weight:600;color:var(--text)">Đúng ${c}/${baseQuestions.length} câu — ${gradeLabel}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-outline" onclick="toggleExamOnlyWrong()">${quizRuntime.examShowOnlyWrong ? 'Hiện toàn bộ bài' : `Xem ${baseQuestions.length - c} câu sai / chưa làm`}</button>
            <button class="btn btn-primary" onclick="switchQuizMode('exam', ${opts.defaultExamMin || 20})">🔄 Thi lại</button>
          </div>
        </div>
      `;
    }

    // Question Palette (Answer Sheet)
    if (questions.length > 0) {
      const answeredCount = isExam
        ? baseQuestions.filter(q => quizRuntime.examAnswers[q.id] !== undefined).length
        : baseStats.answered;
      html += `
        <div class="palette-card">
          <div class="palette-head">
            <span>${esc(opts.title || 'Bảng câu hỏi')}</span>
            <span>Đã chọn: ${answeredCount}/${baseQuestions.length}${!isExam ? ` • Đúng ${baseStats.correct}/${baseStats.answered}` : ''}</span>
          </div>
          <div class="palette-grid">
            ${questions.map((q, idx) => {
              let cls = '';
              if (isExam) {
                const picked = quizRuntime.examAnswers[q.id];
                if (quizRuntime.examSubmitted) {
                  cls = picked === q.answer ? 'correct' : 'wrong';
                } else if (picked !== undefined) {
                  cls = 'answered';
                }
                if (quizRuntime.examFlags[q.id]) cls += ' flagged';
              } else {
                const rec = store.answers[q.id];
                if (rec) cls = rec.correct ? 'correct' : 'wrong';
                if (store.bookmarks[q.id]) cls += ' flagged';
              }
              return `<button class="pal-btn ${cls}" onclick="scrollToQ('qcard_${q.id}')">${idx + 1}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (questions.length === 0) {
      html += `<div class="card empty-state">Không có câu hỏi nào khớp với bộ lọc hiện tại.</div>`;
      return html;
    }

    // Render questions (grouped with Passages when applicable)
    let lastPassageKey = null;
    questions.forEach((q, idx) => {
      const pKey = q._passage ? `${q._chId}_${q.passageId}` : null;
      if (pKey && pKey !== lastPassageKey) {
        lastPassageKey = pKey;
        const p = q._passage;
        html += `
          <div class="passage-box">
            <div class="passage-title">📌 ${fmtText(p.title)}</div>
            <div class="passage-body">
              <div class="passage-text">${fmtText(p.text)}</div>
              ${p.figure ? `
                <div class="q-fig-box" onclick="openLightbox('${escJsArg(p.figure)}', '${escJsArg(p.title)}')">
                  <img src="${esc(p.figure)}" alt="Hình dữ kiện chung" loading="lazy" />
                  <div class="fig-hint">Nhấn để phóng to</div>
                </div>
              ` : ''}
            </div>
          </div>
        `;
      } else if (!pKey) {
        lastPassageKey = null;
      }

      html += renderQuestionCard(q, idx + 1, isExam);
    });

    if (isExam && !quizRuntime.examSubmitted) {
      html += `
        <div style="text-align:center;margin:24px 0">
          <button class="btn btn-crimson" style="padding:12px 28px;font-size:1rem" onclick="submitCurrentExam()">✅ Nộp bài & Chấm điểm ngay</button>
        </div>
      `;
    }

    return html;
  }

  function renderQuestionCard(q, displayNum, isExam) {
    const rec = isExam ? null : store.answers[q.id];
    const picked = isExam ? quizRuntime.examAnswers[q.id] : (rec ? rec.selected : undefined);
    const revealed = isExam ? quizRuntime.examSubmitted : (rec !== undefined);
    const isCorrect = revealed && picked === q.answer;
    const isWrong = revealed && picked !== undefined && picked !== q.answer;
    const isBookmarked = !!store.bookmarks[q.id];
    const isFlagged = !!quizRuntime.examFlags[q.id];

    const longOpts = (q.options || []).some(o => String(o).length > 68);
    const lvl = (q.level || 'M2').split('–')[0].trim();

    let cardClass = 'q-card';
    if (isCorrect) cardClass += ' is-correct';
    else if (revealed && !isCorrect) cardClass += ' is-wrong';

    return `
      <article id="qcard_${q.id}" class="${cardClass}">
        <div class="q-header">
          <div class="q-meta">
            <span class="q-num-badge">Câu ${displayNum}</span>
            ${q.level ? `<span class="level-badge level-${esc(lvl)}">${esc(q.level)}</span>` : ''}
            <span class="q-source">${esc(q._chLabel)} • ${esc(q._sectionLabel)}${q.source ? ' • ' + esc(q.source) : ''}</span>
          </div>
          <div style="display:flex;gap:6px">
            ${isExam && !quizRuntime.examSubmitted ? `
              <button class="bookmark-btn ${isFlagged ? 'saved' : ''}" onclick="toggleExamFlag('${q.id}')">${isFlagged ? '🚩 Đã cắm cờ' : '🏳️ Cắm cờ'}</button>
            ` : ''}
            <button class="bookmark-btn ${isBookmarked ? 'saved' : ''}" onclick="toggleBookmark('${q.id}')">${isBookmarked ? '★ Đã lưu' : '☆ Lưu câu'}</button>
          </div>
        </div>

        <div class="q-body">
          <div class="q-stem">${fmtText(q.question)}</div>
          ${q.figure ? `
            <div class="q-fig-box" onclick="openLightbox('${esc(q.figure)}', 'Hình minh họa Câu ${displayNum}')">
              <img src="${esc(q.figure)}" alt="Hình minh họa" loading="lazy" />
              <div class="fig-hint">Nhấn để phóng to</div>
            </div>
          ` : ''}
        </div>

        <div class="options-grid ${longOpts ? 'single-col' : ''}">
          ${(q.options || []).map((opt, oi) => {
            let ocls = 'opt-btn';
            if (revealed) {
              if (oi === q.answer) ocls += ' correct';
              else if (oi === picked) ocls += ' wrong';
            } else if (oi === picked) {
              ocls += ' selected';
            }
            const disabled = revealed ? 'disabled' : '';
            return `
              <button class="${ocls}" ${disabled} onclick="selectOption('${q.id}', ${oi})">
                <span class="opt-letter">${LETTERS[oi]}</span>
                <span class="opt-text">${fmtText(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${revealed ? `
          <div class="explain-box ${isCorrect ? '' : 'wrong-exp'}">
            <div class="explain-head">
              ${isCorrect
                ? `✅ Chính xác! Đáp án đúng là ${LETTERS[q.answer]}.`
                : (picked === undefined
                    ? `⚠️ Bạn chưa chọn đáp án. Đáp án đúng là ${LETTERS[q.answer]}.`
                    : `❌ Chưa chính xác (bạn chọn ${LETTERS[picked]}). Đáp án đúng là ${LETTERS[q.answer]}.`)}
            </div>
            <div>${fmtText(q.explanation)}</div>
          </div>
        ` : ''}
      </article>
    `;
  }

  // Quiz Interaction Handlers
  window.scrollToQ = function (elId) {
    const el = document.getElementById(elId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.selectOption = function (qId, optIdx) {
    const q = QUESTION_MAP[qId];
    if (!q) return;

    if (quizRuntime.mode === 'exam') {
      if (quizRuntime.examSubmitted) return;
      quizRuntime.examAnswers[qId] = optIdx;
      renderMain();
    } else {
      // Lock already-answered questions until Reset or Retry Wrong Answers
      if (store.answers[qId] !== undefined) return;
      store.answers[qId] = { selected: optIdx, correct: optIdx === q.answer };
      saveStore();
      // Re-render only smoothly (or full main to update palette & explanation)
      const scrollY = window.scrollY;
      renderMain();
      window.scrollTo({ top: scrollY, behavior: 'instant' });
    }
  };

  window.toggleBookmark = function (qId) {
    if (store.bookmarks[qId]) delete store.bookmarks[qId];
    else store.bookmarks[qId] = true;
    saveStore();
    const scrollY = window.scrollY;
    renderMain();
    window.scrollTo({ top: scrollY, behavior: 'instant' });
  };

  window.toggleExamFlag = function (qId) {
    if (quizRuntime.examFlags[qId]) delete quizRuntime.examFlags[qId];
    else quizRuntime.examFlags[qId] = true;
    const scrollY = window.scrollY;
    renderMain();
    window.scrollTo({ top: scrollY, behavior: 'instant' });
  };

  window.switchQuizMode = function (mode, minutes) {
    clearExamTimer();
    quizRuntime.mode = mode;
    quizRuntime.examAnswers = {};
    quizRuntime.examFlags = {};
    quizRuntime.examSubmitted = false;
    quizRuntime.examShowOnlyWrong = false;
    if (mode === 'exam') {
      quizRuntime.examTimerSec = (minutes || 20) * 60;
      quizRuntime.examTimerId = setInterval(() => {
        quizRuntime.examTimerSec--;
        const tEl = document.getElementById('exam-timer');
        if (tEl) {
          tEl.textContent = '⏱ ' + formatTimer(quizRuntime.examTimerSec);
          tEl.classList.toggle('urgent', quizRuntime.examTimerSec < 180);
        }
        if (quizRuntime.examTimerSec <= 0) {
          submitCurrentExam();
        }
      }, 1000);
    }
    renderMain();
  };

  window.submitCurrentExam = function () {
    clearExamTimer();
    quizRuntime.examSubmitted = true;
    const list = window._ACTIVE_BASE_QUESTIONS || [];
    let correct = 0;
    list.forEach(q => {
      const picked = quizRuntime.examAnswers[q.id];
      if (picked !== undefined) {
        const isOk = picked === q.answer;
        if (isOk) correct++;
        store.answers[q.id] = { selected: picked, correct: isOk };
      }
    });
    if (list.length > 0) {
      const now = new Date();
      const dateStr = `${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
      store.mockHistory.unshift({
        date: dateStr,
        label: window._ACTIVE_QUIZ_TITLE || 'Bài thi thử',
        correct,
        total: list.length,
        score10: ((correct / list.length) * 10).toFixed(2).replace('.', ',')
      });
      store.mockHistory = store.mockHistory.slice(0, 20);
    }
    saveStore();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.toggleExamOnlyWrong = function () {
    quizRuntime.examShowOnlyWrong = !quizRuntime.examShowOnlyWrong;
    renderMain();
  };

  window.setLevelFilter = function (val) {
    quizRuntime.levelFilter = val;
    renderMain();
  };

  window.setStatusFilter = function (val) {
    quizRuntime.statusFilter = val;
    renderMain();
  };

  window.shuffleCurrentQuiz = function () {
    const list = (window._ACTIVE_BASE_QUESTIONS || []).slice();
    // Keep passage groups together when shuffling
    const units = [];
    const seenPassages = new Set();
    list.forEach(q => {
      if (q.passageId) {
        const pk = `${q._chId}_${q.passageId}`;
        if (!seenPassages.has(pk)) {
          seenPassages.add(pk);
          units.push(list.filter(x => x._chId === q._chId && x.passageId === q.passageId));
        }
      } else {
        units.push([q]);
      }
    });
    for (let i = units.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [units[i], units[j]] = [units[j], units[i]];
    }
    quizRuntime.shuffledIds = units.flat().map(q => q.id);
    renderMain();
  };

  window.retryWrongAnswers = function () {
    const list = window._ACTIVE_BASE_QUESTIONS || [];
    const wrongList = list.filter(q => store.answers[q.id] && !store.answers[q.id].correct);
    if (!wrongList.length) return;
    if (!confirm(`Mở khóa ${wrongList.length} câu đã làm sai trong mục này để chọn lại? (Các câu làm đúng vẫn được giữ nguyên)`)) return;
    wrongList.forEach(q => { delete store.answers[q.id]; });
    saveStore();
    renderMain();
  };

  window.resetSectionAnswers = function () {
    const list = window._ACTIVE_BASE_QUESTIONS || [];
    if (!confirm(`Xóa kết quả đã làm của ${list.length} câu trong mục này để làm lại?`)) return;
    list.forEach(q => { delete store.answers[q.id]; });
    saveStore();
    renderMain();
  };

  /* ========================================================================
     VIEW 3: MOCK EXAM SETUP & RUNNER
     ======================================================================== */
  function renderMockSetup(el) {
    setBreadcrumb(['Thi thử Cuối kỳ Tổng hợp PH1120']);
    el.innerHTML = `
      <div class="page-header-card">
        <span class="ch-tag">Mô phỏng Đề thi Cuối kỳ ĐHBK Hà Nội</span>
        <h1>⏱️ Tạo đề Thi thử Tổng hợp PH1120</h1>
        <div class="meta-line">Tự chọn các Chuyên đề, phần kiến thức (Lý thuyết, 6 Bẫy, 6 Dạng bài tập, 16 Câu TN chuẩn thi CK, Tự luận), số lượng câu và thời gian làm bài.</div>
      </div>

      <div class="card">
        <div class="card-title">1. Chọn các Chuyên đề muốn kiểm tra</div>
        <div style="margin-bottom:10px;display:flex;gap:8px">
          <button class="btn btn-outline btn-sm" onclick="toggleMockChecks('.mock-ch', true)">Chọn tất cả 8 Chuyên đề</button>
          <button class="btn btn-outline btn-sm" onclick="toggleMockChecks('.mock-ch', false)">Bỏ chọn tất cả</button>
        </div>
        <div class="mock-grid">
          ${CHAPTERS.map(ch => `
            <label class="check-tile">
              <input type="checkbox" class="mock-ch" value="${ch.id}" checked />
              <span><strong>${esc(ch.chapterLabel)}:</strong> ${esc(ch.title)}</span>
            </label>
          `).join('')}
        </div>

        <div class="card-title" style="margin-top:20px">2. Chọn nhóm nội dung (theo cấu trúc file PDF)</div>
        <div class="mock-grid">
          <label class="check-tile"><input type="checkbox" class="mock-sec" value="p1_1" checked /><span>Phần I.1.1 – Công thức cốt lõi</span></label>
          <label class="check-tile"><input type="checkbox" class="mock-sec" value="p1_2" checked /><span>Phần I.1.2 – Lý thuyết Tự luận</span></label>
          <label class="check-tile"><input type="checkbox" class="mock-sec" value="p1_3" checked /><span>Phần I.1.3 – 6 Bẫy tư duy</span></label>
          <label class="check-tile"><input type="checkbox" class="mock-sec" value="p2" checked /><span>Phần II – 6 Dạng BT & Ví dụ</span></label>
          <label class="check-tile"><input type="checkbox" class="mock-sec" value="p3" checked /><span>Phần III – 16 Câu TN chuẩn CK</span></label>
          <label class="check-tile"><input type="checkbox" class="mock-sec" value="p4" checked /><span>Phần IV – Kiểm tra Tự luận</span></label>
        </div>

        <div class="card-title" style="margin-top:20px">3. Cấu hình đề thi</div>
        <div class="form-row">
          <div class="form-group">
            <label for="mock-count">Số câu hỏi</label>
            <select id="mock-count">
              <option value="16">16 câu (Chuẩn 1 chuyên đề)</option>
              <option value="25">25 câu (Ôn nhanh)</option>
              <option value="40" selected>40 câu (Chuẩn Thi thử Cuối kỳ)</option>
              <option value="60">60 câu (Tổng ôn sâu)</option>
              <option value="999">Tất cả câu phù hợp</option>
            </select>
          </div>
          <div class="form-group">
            <label for="mock-time">Thời gian làm bài</label>
            <select id="mock-time">
              <option value="20">20 phút</option>
              <option value="30">30 phút</option>
              <option value="45">45 phút</option>
              <option value="60" selected>60 phút (Chuẩn CK)</option>
              <option value="90">90 phút</option>
            </select>
          </div>
          <div class="form-group">
            <label for="mock-priority">Ưu tiên nguồn câu</label>
            <select id="mock-priority">
              <option value="random">Ngẫu nhiên đều</option>
              <option value="unanswered">Ưu tiên câu chưa làm / làm sai</option>
            </select>
          </div>
        </div>

        <button class="btn btn-crimson" style="padding:11px 24px;font-size:0.96rem" onclick="startCustomMockExam()">🚀 Bắt đầu làm bài Thi thử</button>
      </div>
    `;
  }

  window.toggleMockChecks = function (sel, val) {
    document.querySelectorAll(sel).forEach(cb => { cb.checked = val; });
  };

  window.startCustomMockExam = function () {
    const chIds = Array.from(document.querySelectorAll('.mock-ch:checked')).map(cb => cb.value);
    const secs = Array.from(document.querySelectorAll('.mock-sec:checked')).map(cb => cb.value);
    if (!chIds.length || !secs.length) {
      alert('Vui lòng chọn ít nhất 1 Chuyên đề và 1 nhóm nội dung!');
      return;
    }
    const count = parseInt(document.getElementById('mock-count').value, 10) || 40;
    const mins = parseInt(document.getElementById('mock-time').value, 10) || 60;
    const prio = document.getElementById('mock-priority').value;

    let pool = ALL_QUESTIONS.filter(q => {
      if (!chIds.includes(q._chId)) return false;
      if (secs.includes('p2') && q._sectionKey.startsWith('p2_')) return true;
      return secs.includes(q._sectionKey);
    });

    // Shuffle pool
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    if (prio === 'unanswered') {
      pool.sort((a, b) => {
        const score = q => {
          const r = store.answers[q.id];
          if (!r) return 0;
          if (!r.correct) return 1;
          return 2;
        };
        return score(a) - score(b);
      });
    }

    const picked = pool.slice(0, Math.min(count, pool.length));
    if (!picked.length) {
      alert('Không tìm thấy câu hỏi nào khớp cấu hình!');
      return;
    }

    quizRuntime.mockQuestions = picked;
    quizRuntime.mockMeta = {
      title: `Thi thử Tổng hợp (${chIds.length} CĐ • ${picked.length} câu)`,
      mins
    };
    route = { view: 'mock-exam' };
    switchQuizMode('exam', mins);
    renderSidebar();
  };

  function renderMockExam(el) {
    const meta = quizRuntime.mockMeta || { title: 'Đề Thi thử Tổng hợp', mins: 60 };
    setBreadcrumb(['Thi thử Cuối kỳ', meta.title]);
    el.innerHTML = `
      <div class="page-header-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div>
          <span class="ch-tag">PH1120 • Đề Thi thử Tổng hợp</span>
          <h1>${esc(meta.title)}</h1>
        </div>
        <button class="btn btn-outline btn-sm" onclick="navigate({ view: 'mock-setup' })">⚙️ Tạo đề khác</button>
      </div>
      ${renderQuizBlock(quizRuntime.mockQuestions, { title: meta.title, defaultExamMin: meta.mins })}
    `;
  }

  /* ========================================================================
     VIEW 4: MISTAKES & BOOKMARKS BANK
     ======================================================================== */
  function renderReviewBank(el) {
    const tab = route.tab || 'mistakes';
    setBreadcrumb(['Ngân hàng Ôn tập', tab === 'mistakes' ? 'Câu đã làm sai' : 'Câu đã đánh dấu']);

    const mistakes = ALL_QUESTIONS.filter(q => store.answers[q.id] && !store.answers[q.id].correct);
    const bookmarks = ALL_QUESTIONS.filter(q => store.bookmarks[q.id]);
    const list = tab === 'mistakes' ? mistakes : bookmarks;

    el.innerHTML = `
      <div class="page-header-card">
        <span class="ch-tag">Sổ tay ôn lỗi sai & câu khó</span>
        <h1>🔖 Ngân hàng Câu sai & Đánh dấu</h1>
        <div class="meta-line">Tập trung xử lý dứt điểm những câu hay nhầm dấu, dính bẫy tư duy hoặc công thức khó nhớ trước ngày thi.</div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${tab === 'mistakes' ? 'active' : ''}" onclick="navigate({ view: 'review-bank', tab: 'mistakes' })">❌ Câu làm sai (${mistakes.length})</button>
        <button class="tab-btn ${tab === 'bookmarks' ? 'active' : ''}" onclick="navigate({ view: 'review-bank', tab: 'bookmarks' })">★ Câu đã đánh dấu (${bookmarks.length})</button>
      </div>

      ${list.length
        ? renderQuizBlock(list, { title: tab === 'mistakes' ? `Ôn lại ${mistakes.length} câu đã làm sai` : `Ôn lại ${bookmarks.length} câu đã đánh dấu`, defaultExamMin: Math.max(10, list.length * 2) })
        : `<div class="card empty-state">
            ${tab === 'mistakes'
              ? '🎉 Tuyệt vời! Hiện tại bạn không có câu nào làm sai.'
              : '☆ Bạn chưa đánh dấu câu hỏi nào. Nhấn nút "☆ Lưu câu" ở góc phải mỗi câu hỏi để lưu lại ôn sau.'}
          </div>`
      }
    `;
  }

  /* ========================================================================
     VIEW 5: ALL FORMULAS & 48 TRAPS COMPENDIUM
     ======================================================================== */
  function renderAllFormulasView(el) {
    const mode = route.compTab || 'formulas';
    setBreadcrumb(['Kho tra cứu toàn khóa PH1120']);

    let html = `
      <div class="page-header-card">
        <span class="ch-tag">Tổng hợp toàn bộ 8 Chuyên đề PH1120</span>
        <h1>📖 Kho Tra cứu Công thức cốt lõi & 48 Bẫy tư duy kinh điển</h1>
        <div class="meta-line">Đầy đủ bảng công thức SI và 48 bẫy lý thuyết hay mất điểm nhất trong đề thi Cuối kỳ ĐHBK Hà Nội.</div>
      </div>
      <div class="tabs-bar">
        <button class="tab-btn ${mode === 'formulas' ? 'active' : ''}" onclick="navigate({ view: 'formulas-all', compTab: 'formulas' })">⚙️ Bảng công thức 8 Chuyên đề</button>
        <button class="tab-btn ${mode === 'traps' ? 'active' : ''}" onclick="navigate({ view: 'formulas-all', compTab: 'traps' })">⚠️ Trọn bộ 48 Bẫy tư duy</button>
      </div>
    `;

    CHAPTERS.forEach(ch => {
      html += `
        <div class="section-heading">
          <h2>${esc(ch.chapterLabel)}: ${esc(ch.title)}</h2>
          <button class="btn btn-outline btn-sm" onclick="navigate({ view: 'chapter', chId: '${ch.id}', section: '${mode === 'formulas' ? 'p1_1' : 'p1_3'}' })">Làm trắc nghiệm mục này →</button>
        </div>
      `;
      if (mode === 'formulas') html += renderSec1_1Study(ch);
      else html += renderSec1_3Study(ch);
    });

    el.innerHTML = html;
  }

  /* ========================================================================
     VIEW 6: GLOBAL SEARCH
     ======================================================================== */
  function renderSearchResults(el, rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    setBreadcrumb(['Tìm kiếm', rawQuery]);
    if (!q) return renderDashboard(el);

    const matchedFormulas = [];
    const matchedTraps = [];
    CHAPTERS.forEach(ch => {
      ((ch.part1 && ch.part1.sec1_1 && ch.part1.sec1_1.formulaGroups) || []).forEach(g => {
        (g.rows || []).forEach(r => {
          const blob = `${r.name} ${r.formula} ${r.note}`.toLowerCase();
          if (blob.includes(q)) matchedFormulas.push({ ch, r });
        });
      });
      ((ch.part1 && ch.part1.sec1_3 && ch.part1.sec1_3.traps) || []).forEach(tr => {
        const blob = `${tr.title} ${tr.detail} ${tr.source || ''}`.toLowerCase();
        if (blob.includes(q)) matchedTraps.push({ ch, tr });
      });
    });

    const matchedQs = ALL_QUESTIONS.filter(item => {
      const blob = `${item.question} ${(item.options || []).join(' ')} ${item.explanation} ${item.source || ''} ${item._chTitle}`.toLowerCase();
      return blob.includes(q);
    });

    let html = `
      <div class="page-header-card">
        <h1>🔍 Kết quả tìm kiếm cho "${esc(rawQuery)}"</h1>
        <div class="meta-line">Tìm thấy ${matchedFormulas.length} công thức, ${matchedTraps.length} bẫy tư duy và ${matchedQs.length} câu hỏi trắc nghiệm.</div>
      </div>
    `;

    if (matchedFormulas.length) {
      html += `
        <div class="card">
          <div class="card-title">⚙️ Công thức khớp (${matchedFormulas.length})</div>
          <div class="table-wrap"><table class="data-table">
            <thead><tr><th>Chuyên đề</th><th>Đại lượng</th><th>Biểu thức</th><th>Lưu ý</th></tr></thead>
            <tbody>
              ${matchedFormulas.slice(0, 20).map(({ ch, r }) => `
                <tr>
                  <td><button class="ch-quick-btn" onclick="navigate({ view:'chapter', chId:'${ch.id}', section:'p1_1' })">${esc(ch.chapterLabel)}</button></td>
                  <td><strong>${fmtText(r.name)}</strong></td>
                  <td>${fmtText(r.formula)}</td>
                  <td>${fmtText(r.note)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table></div>
        </div>
      `;
    }

    if (matchedTraps.length) {
      html += `
        <div class="card">
          <div class="card-title" style="color:var(--crimson)">⚠️ Bẫy tư duy khớp (${matchedTraps.length})</div>
          <div class="trap-grid">
            ${matchedTraps.slice(0, 12).map(({ ch, tr }) => `
              <div class="trap-card">
                <div class="trap-card-head">
                  <span class="trap-num">${esc(ch.chapterLabel)} • #${tr.num}</span>
                  <span class="trap-title">${fmtText(tr.title)}</span>
                </div>
                <div class="trap-detail">${fmtText(tr.detail)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (matchedQs.length) {
      html += renderQuizBlock(matchedQs.slice(0, 50), { title: `Câu hỏi trắc nghiệm khớp (${matchedQs.length}${matchedQs.length > 50 ? ', hiển thị 50 câu đầu' : ''})`, defaultExamMin: 30 });
    }

    if (!matchedFormulas.length && !matchedTraps.length && !matchedQs.length) {
      html += `<div class="card empty-state">Không tìm thấy nội dung nào khớp với "${esc(rawQuery)}". Hãy thử từ khóa ngắn hơn (VD: Gauss, Lorentz, Faraday, Poynting, tụ điện, từ trễ...).</div>`;
    }

    el.innerHTML = html;
  }

  // Export / Reset Progress
  window.exportProgress = function () {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ph1120_progress_backup.json';
    a.click();
  };

  window.resetAllProgress = function () {
    if (!confirm('Bạn có chắc muốn xóa toàn bộ tiến độ làm bài, lịch sử thi thử và câu đánh dấu?')) return;
    store = { theme: store.theme, answers: {}, bookmarks: {}, mockHistory: [] };
    saveStore();
    renderSidebar();
    renderMain();
  };

  // Boot
  function init() {
    applyTheme();
    applySidebarState();
    indexAllData();
    renderSidebar();
    renderMain();

    const searchInput = document.getElementById('global-search');
    if (searchInput) {
      let timer = null;
      searchInput.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const val = searchInput.value.trim();
          if (val.length >= 2) {
            route = { view: 'search', query: val };
            renderMain();
          } else if (route.view === 'search') {
            navigate({ view: 'dashboard' });
          }
        }, 250);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeConstantsModal();
      } else if (e.key === 'Tab' && !e.ctrlKey && !e.altKey && !e.metaKey) {
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
          e.preventDefault();
          toggleSidebar();
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
