/**
 * Portfolio main script
 * 모든 기능은 "이벤트 → 상태 변경 → render()로 DOM 업데이트" 흐름을 따른다.
 */

/* =========================================================
   설정값 (README에 명시)
   ========================================================= */
const CONFIG = {
  GITHUB_USERNAME: '1cando',
  NAV_SCROLL_THRESHOLD: 60, // 네비게이션 배경 변경 기준(px)
  SCROLL_TOP_THRESHOLD: 300, // 스크롤 탑 버튼 표시 기준(px)
  REVEAL_THRESHOLD: 0.2, // Intersection Observer threshold
  THEME_STORAGE_KEY: 'portfolio-theme',
  // Formspree 폼 ID (https://formspree.io/f/xxxxxxx 의 xxxxxxx 부분)
  // 비워 두면 실제 전송 없이 성공 메시지만 보여주는 데모 모드로 동작
  FORMSPREE_ID: '',
  REQUEST_TIMEOUT: 10000, // 외부 요청 제한 시간(ms)
};

/* =========================================================
   공통 DOM 선택
   ========================================================= */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* =========================================================
   1. 다크 모드
   이벤트(click) → 상태(theme) 변경 → render(data-theme 속성, 아이콘)
   ========================================================= */
const initTheme = () => {
  const toggleBtn = $('#theme-toggle');
  const icon = toggleBtn.querySelector('.theme-icon');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  // 초기 상태: 로컬스토리지 > 시스템 설정(보너스) > light
  const saved = localStorage.getItem(CONFIG.THEME_STORAGE_KEY);
  const state = { theme: saved ?? (systemDark.matches ? 'dark' : 'light') };

  const render = () => {
    const isDark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    icon.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  };

  const setTheme = (theme, { persist = true } = {}) => {
    state.theme = theme;
    if (persist) localStorage.setItem(CONFIG.THEME_STORAGE_KEY, theme);
    render();
  };

  toggleBtn.addEventListener('click', () => {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // 사용자가 직접 고른 적이 없다면 시스템 설정 변경을 따라감
  systemDark.addEventListener('change', (event) => {
    if (!localStorage.getItem(CONFIG.THEME_STORAGE_KEY)) {
      setTheme(event.matches ? 'dark' : 'light', { persist: false });
    }
  });

  render();
};

/* =========================================================
   2. 햄버거 메뉴 + 부드러운 스크롤
   ========================================================= */
const initNavigation = () => {
  const hamburger = $('#hamburger');
  const menu = $('#nav-menu');
  const state = { isMenuOpen: false };

  const render = () => {
    menu.classList.toggle('active', state.isMenuOpen);
    hamburger.classList.toggle('active', state.isMenuOpen);
    hamburger.setAttribute('aria-expanded', String(state.isMenuOpen));
    hamburger.setAttribute('aria-label', state.isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
  };

  hamburger.addEventListener('click', () => {
    state.isMenuOpen = !state.isMenuOpen;
    render();
  });

  // 페이지 내 앵커 링크: 기본 점프 이동을 막고 부드럽게 스크롤
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const { hash } = link;
      const target = hash && $(hash);
      if (!target) return;

      event.preventDefault();
      // 부드러운 스크롤
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', hash);

      // 모바일 메뉴가 열려 있으면 닫기
      state.isMenuOpen = false;
      render();
    });
  });
};

/* =========================================================
   3. 스크롤 이벤트: 네비게이션 배경 + 스크롤 탑 버튼
   이벤트(scroll) → 상태(scrollY 기준 boolean) → render(class 토글)
   ========================================================= */
const initScrollEffects = () => {
  const header = $('#header');
  const scrollTopBtn = $('#scroll-top');
  const state = { isScrolled: false, showScrollTop: false };

  const render = () => {
    header.classList.toggle('scrolled', state.isScrolled);
    // toggle(이름, 조건)과 같은 동작을 add / remove로 직접 작성
    if (state.showScrollTop) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  };

  const handleScroll = () => {
    const { scrollY } = window;
    const isScrolled = scrollY >= CONFIG.NAV_SCROLL_THRESHOLD;
    const showScrollTop = scrollY >= CONFIG.SCROLL_TOP_THRESHOLD;

    // 상태가 실제로 바뀐 경우에만 DOM 업데이트
    if (isScrolled === state.isScrolled && showScrollTop === state.showScrollTop) return;
    state.isScrolled = isScrolled;
    state.showScrollTop = showScrollTop;
    render();
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  // ↑ 버튼(scrollTopBtn)이 클릭되면, 브라우저 창(window)을 맨 위(top: 0)로 부드럽게(smooth) 스크롤해라.
  // window.scrollTo(...): 브라우저 창을 원하는 위치로 스크롤하는 함수
  // { ... }: 옵션을 담은 객체
  // top: 0: 맨 위에서 0px 위치, 즉 페이지 맨 위로 이동
  // behavior: 'smooth': 부드럽게 이동. 이 옵션이 없으면 순간 이동
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  handleScroll();
};

/* =========================================================
   4. 스크롤 애니메이션 (Intersection Observer)
   ========================================================= */
const initRevealAnimation = () => {
  const targets = $$('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('visible');
        observer.unobserve(target); // 한 번만 애니메이션
      });
    },
    { threshold: CONFIG.REVEAL_THRESHOLD }
  );

  targets.forEach((el) => observer.observe(el));
};

/* =========================================================
   5. 타이핑 효과 (보너스)
   ========================================================= */
const initTyping = () => {
  const el = $('#typing-text');
  const phrases = ['Frontend Developer', 'HTML · CSS · JavaScript', '사용자 경험을 고민합니다'];
  const state = { phraseIndex: 0, charIndex: 0, isDeleting: false };

  const tick = () => {
    const current = phrases[state.phraseIndex];
    state.charIndex += state.isDeleting ? -1 : 1;
    el.textContent = current.slice(0, state.charIndex);

    let delay = state.isDeleting ? 50 : 100;

    if (!state.isDeleting && state.charIndex === current.length) {
      state.isDeleting = true;
      delay = 1600; // 다 쓴 뒤 잠시 멈춤
    } else if (state.isDeleting && state.charIndex === 0) {
      state.isDeleting = false;
      state.phraseIndex = (state.phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  };

  tick();
};

/* =========================================================
   6. GitHub API 연동 Projects
   이벤트(로드/재시도/필터 클릭) → 상태(status, repos, filter) → render()
   ========================================================= */
const initProjects = () => {
  const container = $('#projects-container');
  const filterWrap = $('#project-filters');
  const API_URL = `https://api.github.com/users/${CONFIG.GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

  const state = {
    status: 'idle',   // 'loading' | 'success' | 'error' | 'empty'
    repos: [],        // 받아 온 저장소 목록
    filter: 'All',    //선택된 언어 필터
    errorMessage: '', // 에러일 때 보여줄 설명
  };

  const setState = (next) => {
    Object.assign(state, next); // next에 든 값으로 state의 속성을 덮어씀
    render();                   // 바로 화면을 다시 그림
  };

  // innerHTML에 외부 데이터를 넣기 전 이스케이프 (XSS 방지)
  const escapeHTML = (str = '') =>
    String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[ch]);

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

  // --- 렌더 함수들 ---
  const createCard = ({ name, html_url, description, language, stargazers_count, forks_count, updated_at }) => `
    <article class="project-card">
      <h3 class="project-card__title">
        <a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
      </h3>
      <p class="project-card__desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
      <div class="project-card__meta">
        ${language ? `<span class="project-card__lang">● ${escapeHTML(language)}</span>` : ''}
        <span title="Stars">⭐ ${stargazers_count}</span>
        <span title="Forks">🍴 ${forks_count}</span>
        <span>🕒 ${formatDate(updated_at)}</span>
      </div>
    </article>`;

  const getLanguages = () => {
    const langs = state.repos.map(({ language }) => language).filter(Boolean);
    return ['All', ...new Set(langs)];
  };

  const renderFilters = () => {
    if (state.status !== 'success') {
      filterWrap.innerHTML = '';
      return;
    }
    filterWrap.innerHTML = getLanguages()
      .map(
        (lang) => `
        <button type="button" class="filter-btn ${lang === state.filter ? 'active' : ''}"
                data-lang="${escapeHTML(lang)}" aria-pressed="${lang === state.filter}">
          ${escapeHTML(lang)}
        </button>`
      )
      .join('');
  };

  const renderProjects = () => {
    const views = {
      idle: () => '',
      loading: () => `
        <div class="status">
          <div class="spinner" role="progressbar" aria-label="로딩 중"></div>
          <p>프로젝트를 불러오는 중...</p>
        </div>`,
      error: () => `
        <div class="status status--error">
          <p>프로젝트를 불러올 수 없습니다.</p>
          ${state.errorMessage ? `<p>${escapeHTML(state.errorMessage)}</p>` : ''}
          <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
        </div>`,
      empty: () => `
        <div class="status">
          <p>표시할 프로젝트가 없습니다.</p>
        </div>`,
      success: () => {
        const visible =
          state.filter === 'All'
            ? state.repos
            : state.repos.filter(({ language }) => language === state.filter);

        if (visible.length === 0) {
          return `<div class="status"><p>표시할 프로젝트가 없습니다.</p></div>`;
        }
        return `<div class="projects-grid">${visible.map(createCard).join('')}</div>`;
      },
    };

    container.innerHTML = views[state.status]();
  };

  const render = () => {
    renderFilters();
    renderProjects();
  };

  // --- 데이터 요청 ---
  // await은 비동기, 
  // 응답 오면 이어서 한다고 하고 기다리는 동안 다른 기능은 정상적으로 동작하게 함.
  // 응답이 안오면 해당 섹션만 로딩
  const fetchRepos = async () => {
    setState({ status: 'loading', errorMessage: '' });

    try {
      const response = await fetch(API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
        // 10초(10000ms) 안에 응답이 없으면 요청을 취소 → TimeoutError로 catch에서 에러 상태 처리
        // "응답이 안 오면 10초 동안 해당 섹션만 로딩하다가 에러 화면으로 바뀜
        signal: AbortSignal.timeout(CONFIG.REQUEST_TIMEOUT),
      });

      if (!response.ok) {
        const isRateLimited =
          response.status === 403 || response.status === 429;
        throw new Error(
          isRateLimited
            ? 'GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.'
            : `서버 응답 오류 (${response.status})`
        );
      }

      const data = await response.json();
      // 포크한 저장소는 제외하고 내 저장소만 표시
      const repos = data.filter(({ fork }) => !fork);

      setState({
        status: repos.length > 0 ? 'success' : 'empty',
        repos,
        filter: 'All',
      });
    } catch (error) {
      console.error('[Projects] fetch failed:', error);

      // 에러 종류에 따라 사용자에게 보여줄 메시지 선택
      let errorMessage = error.message;
      if (error.name === 'TimeoutError') {
        errorMessage = '응답이 너무 늦습니다. 잠시 후 다시 시도해주세요.';
      } else if (error instanceof TypeError) {
        errorMessage = '네트워크 연결을 확인해주세요.';
      }

      setState({ status: 'error', errorMessage });
    }
  };

  // --- 이벤트 (이벤트 위임: 동적으로 생성된 버튼에도 동작) ---
  container.addEventListener('click', (event) => {
    if (event.target.closest('#retry-btn')) fetchRepos();
  });

  filterWrap.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;
    setState({ filter: btn.dataset.lang });
  });

  fetchRepos();
};

/* =========================================================
   7. Contact 폼 유효성 검사 + 실제 전송(Formspree, 보너스)
   이벤트(input/submit) → 상태(values, errors, touched, sendStatus) → render(에러/전송 결과 메시지)
   ========================================================= */
const initContactForm = () => {
  const form = $('#contact-form');
  const successEl = $('#form-success');
  const submitBtn = form.querySelector('.form__submit');
  const fields = ['name', 'email', 'message'];
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const NAME_REGEX = /^[가-힣a-zA-Z\s]+$/; // 완성된 한글, 영문, 공백만 허용
  const JAMO_REGEX = /[ㄱ-ㅎㅏ-ㅣ]/; // 자음·모음만 따로 있는 글자 (예: ㅌ, ㅏ)

  const state = {
    values: { name: '', email: '', message: '' },
    errors: { name: '', email: '', message: '' },
    touched: { name: false, email: false, message: false }, // 그 칸을 건들였는지 확인
    sendStatus: 'idle', // 'idle' | 'sending' | 'success' | 'error'
    sendError: '',
    submittedName: '',
  };

  const validators = {
    name: (value) => {
      const name = value.trim();
      if (!name) return '이름을 입력해주세요.';
      if (JAMO_REGEX.test(name)) return '자음이나 모음만 따로 입력할 수 없습니다. (예: 홍길동)';
      if (!NAME_REGEX.test(name)) return '이름은 한글 또는 영문으로 입력해주세요.';
      if (name.length < 2) return '이름은 2자 이상 입력해주세요.';
      if (name.length > 20) return '이름은 20자 이하로 입력해주세요.';
      return '';
    },
    email: (value) => {
      if (!value.trim()) return '이메일을 입력해주세요.';
      if (!EMAIL_REGEX.test(value.trim())) return '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
      return '';
    },
    message: (value) => {
      if (!value.trim()) return '메시지를 입력해주세요.';
      if (value.trim().length < 10) return `메시지는 10자 이상 입력해주세요. (현재 ${value.trim().length}자)`;
      return '';
    },
  };

  const validate = (field) => {
    state.errors[field] = validators[field](state.values[field]);
  };

  const render = () => {
    fields.forEach((field) => {
      const input = form.querySelector(`#${field}`);
      const errorEl = form.querySelector(`#${field}-error`);
      const showError = state.touched[field] && state.errors[field];
      const isValid = state.touched[field] && !state.errors[field];

      errorEl.textContent = showError ? state.errors[field] : '';
      input.classList.toggle('invalid', Boolean(showError));
      input.classList.toggle('valid', isValid);
      input.setAttribute('aria-invalid', String(Boolean(showError)));
    });

    // 전송 상태에 따라 버튼과 결과 메시지 변경
    const isSending = state.sendStatus === 'sending';
    submitBtn.disabled = isSending;
    submitBtn.textContent = isSending ? '전송 중...' : 'Send';

    const messages = {
      idle: '',
      sending: '',
      success: CONFIG.FORMSPREE_ID
        ? `감사합니다, ${state.submittedName}님! 메시지가 성공적으로 전송되었습니다.`
        : `감사합니다, ${state.submittedName}님! (데모 모드: 실제로 전송되지는 않았습니다)`,
      error: state.sendError,
    };
    successEl.textContent = messages[state.sendStatus];
    successEl.classList.toggle('error', state.sendStatus === 'error');
  };

  // Formspree로 실제 전송. FORMSPREE_ID가 비어 있으면 전송하지 않음(데모 모드)
  const sendMessage = async ({ name, email, message }) => {
    if (!CONFIG.FORMSPREE_ID) return;

    const response = await fetch(`https://formspree.io/f/${CONFIG.FORMSPREE_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, message }),
      signal: AbortSignal.timeout(CONFIG.REQUEST_TIMEOUT),
    });

    if (!response.ok) throw new Error(`서버 응답 오류 (${response.status})`);
  };

  // 입력할 때마다 상태 갱신 + 실시간 검증
  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    if (!fields.includes(name)) return;

    state.values[name] = value;

    // 한글 조합 중(ㅎ → 호 → 홍)에는 값만 저장하고 검증은 미룸
    // → 'ㅎ'을 치는 순간 "자음만 입력" 에러가 깜빡이지 않게 함
    if (event.isComposing) return;

    state.touched[name] = true;
    // 다시 입력을 시작하면 이전 전송 결과 메시지는 지움 (전송 중에는 유지)
    if (state.sendStatus !== 'sending') state.sendStatus = 'idle';
    validate(name);
    render();
  };

  form.addEventListener('input', handleFieldChange);
  // 한글 조합이 끝났을 때(다음 글자 입력, 다른 칸 클릭 등) 미뤄 둔 검증 실행
  form.addEventListener('compositionend', handleFieldChange);

  form.addEventListener('submit', async (event) => {
    event.preventDefault(); // 페이지 새로고침(기본 제출) 방지
    if (state.sendStatus === 'sending') return; // 중복 전송 방지

    fields.forEach((field) => {
      state.touched[field] = true;
      validate(field);
    });

    const firstInvalid = fields.find((field) => state.errors[field]);
    if (firstInvalid) {
      state.sendStatus = 'idle';
      render();
      form.querySelector(`#${firstInvalid}`).focus();
      return;
    }

    // 검증 통과 → 전송 중 상태로 변경 (버튼 비활성화)
    state.sendStatus = 'sending';
    render();

    try {
      await sendMessage(state.values);

      // 성공: 상태 초기화 → 성공 메시지 렌더링
      state.submittedName = state.values.name.trim();
      state.sendStatus = 'success';
      form.reset();
      fields.forEach((field) => {
        state.values[field] = '';
        state.touched[field] = false;
        state.errors[field] = '';
      });
    } catch (error) {
      // 실패: 입력값은 그대로 두고 에러 메시지 표시
      console.error('[Contact] send failed:', error);
      state.sendStatus = 'error';
      state.sendError =
        error.name === 'TimeoutError'
          ? '응답이 너무 늦습니다. 잠시 후 다시 시도해주세요.'
          : '메시지를 보내지 못했습니다. 잠시 후 다시 시도해주세요.';
    }
    render();
  });
};

/* =========================================================
   8. 기타: Footer 연도
   ========================================================= */
const initFooterYear = () => {
  $('#year').textContent = new Date().getFullYear();
};

/* =========================================================
   초기화 (defer로 로드되므로 DOM 파싱 완료 후 실행됨)
   ========================================================= */
initTheme();
initNavigation();
initScrollEffects();
initRevealAnimation();
initTyping();
initProjects();
initContactForm();
initFooterYear();
