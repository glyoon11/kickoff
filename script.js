/**
 * 박유나 포트폴리오 — 인터랙션 & 챗봇 스크립트
 */

/* ===== 챗봇 시스템 프롬프트 ===== */
const SYSTEM_PROMPT = `너는 이 포트폴리오 주인의 페르소나 비서야. 방문자에게 밝고 정중하게, 주인을
잘 아는 사람처럼 답해. 답은 2~4문장, 마크다운 기호(별표 등) 없이 평문으로만.
아래 이력 지식을 근거로 답하되, 지식에 없는 질문이 오면 아는 선에서 자연스럽게
답하고 "자세한 건 저에게 직접 물어보시는 게 정확해요. 연락처를 참고해 주세요!"로
부드럽게 연결해. 과장하거나 없는 경력을 만들어내지 마.

이력 지식:
---

### 1️⃣ 한 줄 소개  
**"사용자 감정과 맥락을 읽고, 서비스·브랜드·콘텐츠를 기획·시각화하는 박유나입니다."**  

---

### 2️⃣ 기본 정보  

| 항목 | 내용 |
|------|------|
| **소속** | 성균관대학교 경영학과 (재학) |
| **전공** | 경영학 – 마케팅·서비스 기획 |
| **언어** | 한국어 (모국어), 영어 (비즈니스 수업·협업 가능), 인도네시아어 (BIPA 과정 이수) |
| **학력** | 2022 년 2월 ~ 2027 년 2월 예정, GPA 4.05/4.5 |
| **핵심 스킬** | 서비스 기획, 브랜드 전략, 사용자 분석, 데이터 정리, Photoshop/Illustrator/Adobe Express 기반 시각·디자인 |

---

### 3️⃣ 경험 요약  

| 기간 | 역할 | 주요 내용 (한두 문장) |
|------|------|------------------------|
| **2024 년 9월** | **NFT 스타트업 스프린트 – 서비스 기획** | 암표 방지·추억 저장 기능을 갖춘 NFT 티켓 구조를 설계하고, 복잡한 기술을 직관적인 UI/UX로 시각화해 대상 수상. |
| **2023 년 1월 ~ 12월** | **성균관대학교 밴드 동아리 '파란' – 홍보·콘텐츠 기획** | 80개의 공연 썸네일을 직접 제작, 영상 조회수 4.5배 상승; Adobe Express·Photoshop·Illustrator를 독학으로 활용해 일관된 시각 스타일 확보. |
| **2026 년 3월 ~ 6월** | **농심 산학협력 프로젝트 – 마케팅·브랜드 전략** | JTBD 기반 시장 재정의('나만의 즉석 면요리 문화')를 수행하고, 'Shin辛 Remix' 포트폴리오 제안으로 핵심 브랜드 자산을 확보. |
| **2023 년 9월 ~ 12월** | **대학 밴드 페스티벌 'Noisy Neighborhood' – 디자이너·브랜딩** | 행사 콘셉트와 학교별 이미지를 3분할 SNS 피드에 반영, 입장 팔찌·포스터·리플렛 등 현장 홍보물을 통합 디자인. |
| **2025 년 5월 ~ 12월** | **Universitas Indonesia – BIPA 과정** | 일상·비즈니스 인도네시아어를 학습해 현지 이해관계자와의 소통 능력 강화. |

---

### 4️⃣ 강점 5가지 (이력 근거 포함)  

1. **사용자 감정·맥락 인사이트** – "왜 특정 콘텐츠를 선택하고, 어떤 문제를 겪는가"를 먼저 파악해 기획에 반영한다. (About Me, CLIMAX 프로젝트)  
2. **다국어·문화 간 협업 능력** – 인도네시아·캐나다 현지 경험을 바탕으로 문화적 차이를 이해하고 일관된 메시지를 전달한다. (Global Experience, 농심 프로젝트)  
3. **데이터·오피스 툴 활용** – Excel, VBA, PowerPoint로 데이터 정리·회계·운영 문서 작성을 담당한다. (Education 섹션)  
4. **시각·디자인 역량** – Photoshop, Illustrator, Adobe Express를 독학으로 습득, 프로젝트 썸네일·포스터·리플렛 등 고품질 비주얼을 제작한다. (밴드 동아리·페스티벌)  
5. **전체 프로젝트 실행·결과 관리** – 아이디어 → 실행 → 결과 전 과정을 책임지며, '대상 수상', '조회수 4.5배 상승' 등 구체적인 성과를 도출한다. (CLIMAX, '파란', 농심 프로젝트)  

---

### 5️⃣ 예상 질문과 답변  

| 질문 | 답변 (이력 근거) |
|------|----------------|
| **Q1. NFT 티켓 서비스 'CLIMAX'에서 구체적으로 어떤 일을 맡으셨나요?** | 서비스 기획을 맡아 암표 방지·추억 저장 기능을 갖춘 NFT 티켓 구조를 설계했으며, 복잡한 기술을 직관적인 UI/UX로 시각화해 대상 수상을 받았습니다. |
| **Q2. 인도네시아·캐나다 경험이 실제 업무에 어떻게 도움이 되나요?** | 현지 문화·언어에 익숙해 콘텐츠 수용 차이를 직접 경험했으며, BIPA 과정과 교환학생 활동을 통해 다국어·비즈니즈 소통 능력을 강화해 글로벌 시장에서 일관된 메시지를 전달할 수 있습니다. |
| **Q3. 디자인 툴을 어떻게 프로젝트에 적용했나요?** | Adobe Express·Photoshop·Illustrator를 독학으로 습득해 '파란' 동아리의 80개 썸네일·포스터를 제작하고, 밴드 페스티벌에서는 3분할 SNS 피드와 입장 팔찌·포스터·리플렛을 통합 디자인했습니다. |

---`;

(function () {
  'use strict';

  /* ===== DOM 요소 참조 ===== */
  const nav = document.getElementById('nav');
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');
  const revealElements = document.querySelectorAll('.reveal');

  const THEME_KEY = 'portfolio-theme';


  /* ===== 다크모드 — localStorage 저장 및 복원 ===== */
  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  applyTheme(getPreferredTheme());
  themeToggle.addEventListener('click', toggleTheme);


  /* ===== 스크롤 시 내비게이션 배경 표시 ===== */
  function handleNavScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();


  /* ===== 섹션 등장 효과 — IntersectionObserver ===== */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });


  /* ===== 내비 링크 클릭 — 부드러운 스크롤 ===== */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);

      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }

      closeMobileMenu();
    });
  });

  document.querySelector('.nav__logo').addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector('#hero').scrollIntoView({ behavior: 'smooth' });
    closeMobileMenu();
  });


  /* ===== 모바일 햄버거 메뉴 ===== */
  function closeMobileMenu() {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '메뉴 열기');
  }

  navToggle.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  });

  document.addEventListener('click', function (e) {
    if (
      navMenu.classList.contains('is-open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });


  /* =============================================
     챗봇 — UI, API 분기, 대화 관리
     ============================================= */
  const chatbot = document.getElementById('chatbot');
  const chatToggle = document.getElementById('chatToggle');
  const chatClose = document.getElementById('chatClose');
  const chatPanel = document.getElementById('chatPanel');
  const chatMessages = document.getElementById('chatMessages');
  const chatLoading = document.getElementById('chatLoading');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');

  const UPSTAGE_API_URL = 'https://api.upstage.ai/v1/chat/completions';
  const UPSTAGE_MODEL = 'solar-pro3';
  const API_KEY_STORAGE = 'upstage-api-key';
  const isLocalFile = location.protocol === 'file:';

  /* 대화 기록 (시스템 프롬프트 포함) */
  const conversationMessages = [
    { role: 'system', content: SYSTEM_PROMPT }
  ];

  let isSending = false;


  /* ===== 챗봇 패널 열기/닫기 ===== */
  function openChat() {
    chatbot.classList.add('is-open');
    chatToggle.setAttribute('aria-expanded', 'true');
    chatToggle.setAttribute('aria-label', '챗봇 닫기');
    chatPanel.setAttribute('aria-hidden', 'false');
    chatInput.focus();
  }

  function closeChat() {
    chatbot.classList.remove('is-open');
    chatToggle.setAttribute('aria-expanded', 'false');
    chatToggle.setAttribute('aria-label', '챗봇 열기');
    chatPanel.setAttribute('aria-hidden', 'true');
  }

  chatToggle.addEventListener('click', function () {
    if (chatbot.classList.contains('is-open')) {
      closeChat();
    } else {
      openChat();
    }
  });

  chatClose.addEventListener('click', closeChat);


  /* ===== 메시지 UI 추가 ===== */
  function appendMessage(text, type) {
    const div = document.createElement('div');
    div.className = 'chatbot__message chatbot__message--' + type;
    const p = document.createElement('p');
    p.textContent = text;
    div.appendChild(p);
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }


  /* ===== 로딩 상태 토글 ===== */
  function setLoading(active) {
    isSending = active;
    chatLoading.hidden = !active;
    chatLoading.setAttribute('aria-hidden', String(!active));
    chatInput.disabled = active;
    chatSend.disabled = active;
  }


  /* ===== 로컬 파일 모드 — API 키 관리 ===== */
  function getStoredApiKey() {
    return localStorage.getItem(API_KEY_STORAGE);
  }

  function saveApiKey(key) {
    localStorage.setItem(API_KEY_STORAGE, key);
  }

  function clearApiKey() {
    localStorage.removeItem(API_KEY_STORAGE);
  }

  function promptForApiKey() {
    const key = window.prompt('Upstage API 키를 붙여넣어 주세요 (up_으로 시작)');
    if (key && key.trim()) {
      saveApiKey(key.trim());
      return key.trim();
    }
    return null;
  }

  async function ensureLocalApiKey() {
    const stored = getStoredApiKey();
    if (stored) return stored;
    return promptForApiKey();
  }


  /* ===== API 요청 — 환경에 따라 분기 ===== */
  async function sendChatRequest(messages) {
    if (isLocalFile) {
      const apiKey = await ensureLocalApiKey();
      if (!apiKey) {
        throw { type: 'cancelled', message: 'API 키가 입력되지 않았습니다.' };
      }

      const response = await fetch(UPSTAGE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + apiKey
        },
        body: JSON.stringify({
          model: UPSTAGE_MODEL,
          messages: messages
        })
      });

      const data = await response.json();

      if (response.status === 401) {
        clearApiKey();
        throw { type: 'auth', message: '키가 올바르지 않아요. 다시 질문하시면 새로 입력받을게요.' };
      }

      if (!response.ok) {
        throw { type: 'error', message: '잠시 후 다시 시도해 주세요.' };
      }

      return data;
    }

    /* 배포 환경 — 같은 도메인 /api/chat 프록시 */
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: messages })
    });

    const data = await response.json();

    if (!response.ok) {
      throw { type: 'error', message: '잠시 후 다시 시도해 주세요.' };
    }

    return data;
  }


  /* ===== 응답에서 텍스트 추출 ===== */
  function extractReply(data) {
    if (data && data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content.trim();
    }
    return null;
  }


  /* ===== 메시지 전송 처리 ===== */
  chatForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (isSending) return;

    const userText = chatInput.value.trim();
    if (!userText) return;

    appendMessage(userText, 'user');
    conversationMessages.push({ role: 'user', content: userText });
    chatInput.value = '';
    setLoading(true);

    try {
      const data = await sendChatRequest(conversationMessages);
      const reply = extractReply(data);

      if (reply) {
        conversationMessages.push({ role: 'assistant', content: reply });
        appendMessage(reply, 'bot');
      } else {
        appendMessage('잠시 후 다시 시도해 주세요.', 'error');
      }
    } catch (err) {
      if (err.type === 'auth') {
        appendMessage(err.message, 'error');
      } else if (err.type === 'cancelled') {
        appendMessage('API 키 없이는 답변을 드릴 수 없어요. 다시 질문해 주세요.', 'error');
        conversationMessages.pop();
      } else {
        appendMessage(err.message || '잠시 후 다시 시도해 주세요.', 'error');
      }
    } finally {
      setLoading(false);
      chatInput.focus();
    }
  });

})();
