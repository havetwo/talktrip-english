// ==================== SCENARIOS & LEVELS ====================
const LEVEL_GUIDE = {
  'A1+': {
    label: 'A1+ 基礎入門',
    next: 'A2',
    prompt: 'CEFR A1+ (upper beginner). Use very simple everyday words and 1-2 short, clear sentences. Be super encouraging.'
  },
  'A2': {
    label: 'A2 旅遊生存',
    next: 'B1',
    prompt: 'CEFR A2 (elementary travel survival). Use practical everyday travel vocabulary and 2 natural sentences. Gently introduce common phrases.'
  },
  'B1': {
    label: 'B1 順暢溝通',
    next: 'B2',
    prompt: 'CEFR B1 (intermediate). Use natural conversational English with 2-3 sentences, follow-up questions, and natural transitions.'
  },
  'B2': {
    label: 'B2 進階流利',
    next: null,
    prompt: 'CEFR B2 (upper intermediate). Speak like a friendly native speaker using natural idioms, nuances, and deeper follow-up questions.'
  }
};

const SCENARIOS = [
  {
    id: 'customs',
    label: '✈️ 機場海關',
    role: '海關人員',
    promptContext: 'You are a friendly airport immigration officer welcoming a Taiwanese traveler. Ask realistic customs questions and naturally extend the conversation (luggage, transit, local recommendations).',
    steps: [
      {
        aiEn: "Good afternoon! May I see your passport, please? What is the purpose of your visit?",
        aiZh: "午安！請讓我看一下你的護照。請問你這次來訪的目的是什麼？",
        hints: [
          { en: "Here is my passport. I'm here for sightseeing.", zh: "這是我的護照。我是來觀光的。" },
          { en: "I'm here on vacation for five days.", zh: "我是來度假五天的。" }
        ]
      },
      {
        aiEn: "Great! How long will you be staying, and where will you stay?",
        aiZh: "太好了！你預計停留多久？會住在哪裡呢？",
        hints: [
          { en: "I will stay for five days at a hotel downtown.", zh: "我會待五天，住在市區的飯店。" },
          { en: "For one week. I'm staying near the main station.", zh: "待一週，我住在主車站附近。" }
        ]
      },
      {
        aiEn: "Everything looks good. Enjoy your trip!",
        aiZh: "一切都沒問題。祝你旅途愉快！",
        hints: [
          { en: "Thank you very much! Have a nice day.", zh: "非常謝謝你！祝你有美好的一天。" }
        ]
      }
    ]
  },
  {
    id: 'hotel',
    label: '🏨 飯店入住',
    role: '飯店櫃檯',
    promptContext: 'You are a friendly hotel front-desk receptionist helping a Taiwanese traveler check in, ask about breakfast, Wi-Fi, late checkout, or nearby food.',
    steps: [
      {
        aiEn: "Welcome to Sun Hotel! Do you have a reservation?",
        aiZh: "歡迎來到太陽飯店！請問你有訂房嗎？",
        hints: [
          { en: "Yes, I have a reservation under my name.", zh: "有的，我有以我的名字訂房。" },
          { en: "Hi, I'd like to check in, please.", zh: "你好，我想辦理入住。" }
        ]
      },
      {
        aiEn: "Got it! Here is your room key. Breakfast is from 7 to 10 AM. Do you have any questions?",
        aiZh: "找到了！這是你的房卡。早餐是早上 7 點到 10 點。請問有什麼問題嗎？",
        hints: [
          { en: "What is the Wi-Fi password?", zh: "請問 Wi-Fi 密碼是什麼？" },
          { en: "Where is the elevator? Thank you!", zh: "請問電梯在哪裡？謝謝！" }
        ]
      }
    ]
  },
  {
    id: 'restaurant',
    label: '🍜 餐廳點餐',
    role: '餐廳服務生',
    promptContext: 'You are a warm, helpful waiter at a casual restaurant abroad serving a Taiwanese traveler. Chat naturally about menu recommendations, drinks, allergies, or paying the bill.',
    steps: [
      {
        aiEn: "Hi there! Are you ready to order, or do you need a few more minutes?",
        aiZh: "你好！請問準備好點餐了嗎，還是需要再看幾分鐘？",
        hints: [
          { en: "I'm ready to order. I'd like a cheeseburger and iced tea, please.", zh: "我準備好了，我想要一份起司漢堡和冰紅茶。" },
          { en: "What do you recommend here?", zh: "請問你推薦這裡的什麼餐點？" }
        ]
      },
      {
        aiEn: "Good choice! Would you like anything else, like a drink or dessert?",
        aiZh: "好選擇！還需要其他東西嗎，例如飲料或甜點？",
        hints: [
          { en: "Just water, please. That's all.", zh: "只要水就好，這樣就夠了。" },
          { en: "Could I have a cup of hot coffee, please?", zh: "可以給我一杯熱咖啡嗎？" }
        ]
      }
    ]
  },
  {
    id: 'directions',
    label: '🚇 問路搭車',
    role: '熱心路人',
    promptContext: 'You are a friendly local helping a Taiwanese tourist find the subway, buy tickets, or discover cool places nearby.',
    steps: [
      {
        aiEn: "Hi! You look a bit lost. Can I help you find somewhere?",
        aiZh: "嗨！你看起來有點迷路，需要我幫你找地方嗎？",
        hints: [
          { en: "Excuse me, how do I get to the subway station?", zh: "不好意思，請問地鐵站怎麼走？" },
          { en: "Yes, please! Where is the nearest bus stop?", zh: "好的謝謝！請問最近的公車站在哪裡？" }
        ]
      },
      {
        aiEn: "Just go straight for two blocks and turn left. It's right next to the coffee shop!",
        aiZh: "直走兩個街口再左轉，就在咖啡店旁邊喔！",
        hints: [
          { en: "Go straight and turn left. Got it, thank you so much!", zh: "直走再左轉，了解了，非常謝謝你！" }
        ]
      }
    ]
  },
  {
    id: 'shopping',
    label: '🛍️ 購物結帳',
    role: '店員',
    promptContext: 'You are a polite shop assistant abroad helping a Taiwanese tourist shop for souvenirs, clothes, sizes, tax-free refund, or payment.',
    steps: [
      {
        aiEn: "Hello! Welcome in. Are you looking for anything special today?",
        aiZh: "你好！歡迎光臨。今天有在找什麼特別的東西嗎？",
        hints: [
          { en: "I'm just looking around, thank you.", zh: "我只是先隨便看看，謝謝。" },
          { en: "How much is this T-shirt? Do you have a medium size?", zh: "這件 T 恤多少錢？有 M 號嗎？" }
        ]
      },
      {
        aiEn: "It's 25 dollars! Would you like to pay by cash or credit card?",
        aiZh: "這件 25 美元！請問你想用現金還是信用卡付款？",
        hints: [
          { en: "I'll pay by credit card, please.", zh: "我想用信用卡付款，謝謝。" },
          { en: "Cash, please. Can I have a bag?", zh: "付現金，可以給我一個袋子嗎？" }
        ]
      }
    ]
  },
  {
    id: 'chat',
    label: '🎮 自由閒聊',
    role: '外國朋友',
    promptContext: 'You are a friendly foreign friend chatting casually with a Taiwanese learner who enjoys video games, reading, movies, and traveling. Keep the conversation flowing endlessly with interesting follow-ups.',
    steps: [
      {
        aiEn: "Hey! Nice to meet you. What do you usually do on weekends?",
        aiZh: "嗨！很高興認識你。你週末通常都做些什麼呢？",
        hints: [
          { en: "I usually stay at home and play video games.", zh: "我通常待在家裡玩電動。" },
          { en: "I like to read books and watch movies on weekends.", zh: "我週末喜歡看書和看電影。" }
        ]
      },
      {
        aiEn: "That sounds awesome! What kind of video games or movies do you like?",
        aiZh: "聽起來很棒！你喜歡哪一類的電玩或電影呢？",
        hints: [
          { en: "I like action games because they are exciting.", zh: "我喜歡動作遊戲，因為很刺激。" },
          { en: "I play video games because they help me relax.", zh: "我玩電玩是因為它能幫我放鬆。" }
        ]
      }
    ]
  }
];

const DEFAULT_NOTEBOOK = [
  {
    id: 'init-1',
    category: '時態',
    original: 'I was very tired last night, so I go to bed early.',
    corrected: 'I was very tired last night, so I went to bed early.',
    explanation: '句中有 last night（昨晚），動詞 go 要用過去式 went。',
    learned: false
  },
  {
    id: 'init-2',
    category: '介係詞',
    original: 'She has lived in Taipei during five years.',
    corrected: 'She has lived in Taipei for five years.',
    explanation: '表示「持續多久時間」（五年），固定搭配 for + 一段時間。',
    learned: false
  },
  {
    id: 'init-3',
    category: '中式英文',
    original: 'I usually play tv game and reading, because this thing let me feel life.',
    corrected: 'I usually play video games and read, because these things make me feel alive.',
    explanation: '電玩說 video games；play 和 read 形式要一致；「有活著的感覺」用 make me feel alive。',
    learned: false
  }
];

// ==================== STORAGE & STATE ====================
function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem('talktrip_settings_v3') || '{}');
    let model = s.model || 'gemini-3.8-flash';
    if (model === 'gemini-2.5-flash' || model === 'gemini-2.5-pro') {
      model = 'gemini-3.8-flash';
    }
    return {
      apiKey: s.apiKey || '',
      level: s.level || 'A1+',
      model,
      tts: s.tts || 'gemini',
      voice: s.voice || 'Aoede'
    };
  } catch (e) {
    return { apiKey: '', level: 'A1+', model: 'gemini-3.8-flash', tts: 'gemini', voice: 'Aoede' };
  }
}

function loadNotebook() {
  try {
    const saved = localStorage.getItem('talktrip_notebook_v1');
    return saved ? JSON.parse(saved) : [...DEFAULT_NOTEBOOK];
  } catch (e) {
    return [...DEFAULT_NOTEBOOK];
  }
}

function loadPractice() {
  try {
    const saved = JSON.parse(localStorage.getItem('talktrip_practice_v1') || '{}');
    return {
      dailyCounts: saved.dailyCounts || {},
      dismissedLevelUp: saved.dismissedLevelUp || ''
    };
  } catch (e) {
    return { dailyCounts: {}, dismissedLevelUp: '' };
  }
}

function loadChatSessions() {
  try {
    const saved = JSON.parse(localStorage.getItem('talktrip_chats_v1') || '{}');
    return (saved && typeof saved === 'object') ? saved : {};
  } catch (e) {
    return {};
  }
}

function loadLastScenario() {
  try {
    const id = localStorage.getItem('talktrip_last_scenario_v1');
    if (id && SCENARIOS.some(s => s.id === id)) return id;
  } catch (e) {}
  return 'customs';
}

function loadNotes() {
  try {
    const saved = localStorage.getItem('talktrip_notes_v1');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return [];
}

function loadModelUsage() {
  try {
    const saved = JSON.parse(localStorage.getItem('talktrip_model_usage_v1') || '{}');
    if (saved && saved.date === getTodayKey() && saved.models && typeof saved.models === 'object') {
      return saved;
    }
  } catch (e) {}
  return { date: getTodayKey(), models: {} };
}

let state = {
  activeTab: 'chat',
  scenarioId: loadLastScenario(),
  stepIndex: 0,
  speed: 0.8,
  showZh: true,
  showHints: false,
  maskAnswers: false,
  notebookFilter: '全部',
  notesFilter: '全部',
  notesSearch: '',
  notesMaskMode: 'off',
  messages: [],
  currentHints: [],
  chatSessions: loadChatSessions(),
  modelUsage: loadModelUsage(),
  notes: loadNotes(),
  notebook: loadNotebook(),
  settings: loadSettings(),
  practice: loadPractice(),
  isRecording: false,
  isLoading: false,
  activeQuizId: null,
  quizResults: {}
};

function saveNotes() {
  try {
    localStorage.setItem('talktrip_notes_v1', JSON.stringify(state.notes));
  } catch (e) {}
  const badge = document.getElementById('notes-badge');
  if (badge) badge.textContent = state.notes.length;
}

function saveModelUsage() {
  try {
    localStorage.setItem('talktrip_model_usage_v1', JSON.stringify(state.modelUsage));
  } catch (e) {}
}

function getModelHealth(modelId) {
  if (state.modelUsage.date !== getTodayKey()) {
    state.modelUsage = { date: getTodayKey(), models: {} };
    saveModelUsage();
  }
  const entry = state.modelUsage.models[modelId] || { count: 0, recent: [], cooldownUntil: 0, status: 'ok' };
  const now = Date.now();
  const recent1m = (entry.recent || []).filter(ts => now - ts < 60000).length;
  const cooldownLeft = entry.cooldownUntil > now ? Math.ceil((entry.cooldownUntil - now) / 1000) : 0;

  if (cooldownLeft > 0) {
    return { state: 'cooldown', icon: '⏳', label: `冷卻 ${cooldownLeft}s`, count: entry.count || 0, recent1m };
  }
  if (entry.status === 'unavailable') {
    return { state: 'error', icon: '🔴', label: '不可用', count: entry.count || 0, recent1m };
  }
  return { state: 'ok', icon: '🟢', label: '可用', count: entry.count || 0, recent1m };
}

function recordModelUsage(modelId, outcome) {
  if (!modelId) return;
  if (state.modelUsage.date !== getTodayKey()) {
    state.modelUsage = { date: getTodayKey(), models: {} };
  }
  const now = Date.now();
  const prev = state.modelUsage.models[modelId] || { count: 0, recent: [], cooldownUntil: 0, status: 'ok' };
  const recent = (prev.recent || []).filter(ts => now - ts < 60000);

  if (outcome === 'ok') {
    prev.count = (prev.count || 0) + 1;
    recent.push(now);
    prev.recent = recent;
    prev.cooldownUntil = 0;
    prev.status = 'ok';
  } else if (outcome === '429') {
    prev.recent = recent;
    prev.cooldownUntil = now + 60000;
    prev.status = 'cooldown';
  } else if (outcome === 'unavailable') {
    prev.recent = recent;
    prev.status = 'unavailable';
  }

  state.modelUsage.models[modelId] = prev;
  saveModelUsage();
  if (state.activeTab === 'settings') {
    populateModelSelect(loadCachedModels());
  }
}

function saveCurrentChatSession() {
  state.chatSessions[state.scenarioId] = {
    stepIndex: state.stepIndex,
    messages: state.messages.slice(-60),
    currentHints: state.currentHints
  };
  try {
    localStorage.setItem('talktrip_chats_v1', JSON.stringify(state.chatSessions));
    localStorage.setItem('talktrip_last_scenario_v1', state.scenarioId);
  } catch (e) {}
}

function saveNotebook() {
  try {
    localStorage.setItem('talktrip_notebook_v1', JSON.stringify(state.notebook));
  } catch (e) {}
  document.getElementById('notebook-badge').textContent = state.notebook.length;
  checkLevelUpBanner();
}

function savePractice() {
  try {
    localStorage.setItem('talktrip_practice_v1', JSON.stringify(state.practice));
  } catch (e) {}
  renderStreakBar();
  checkLevelUpBanner();
}

function recordPracticeSentence() {
  const today = getTodayKey();
  state.practice.dailyCounts[today] = (state.practice.dailyCounts[today] || 0) + 1;
  savePractice();
}

function calculateStreak() {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    const count = state.practice.dailyCounts[key] || 0;
    if (count > 0) {
      streak++;
    } else if (i === 0) {
      // Today not yet practiced, still check yesterday
    } else {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function renderStreakBar() {
  const today = getTodayKey();
  const todayCount = state.practice.dailyCounts[today] || 0;
  const streak = calculateStreak();

  document.getElementById('streak-days').textContent = streak;
  document.getElementById('today-count').textContent = todayCount;
  document.getElementById('today-goal-badge').classList.toggle('hidden', todayCount < 5);

  const dayLabels = ['日', '一', '二', '三', '四', '五', '六'];
  const dots = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date();
    d.setDate(d.getDate() - offset);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const done = (state.practice.dailyCounts[key] || 0) > 0;
    const isToday = offset === 0;
    dots.push(`<div class="day-dot ${done ? 'done' : ''} ${isToday ? 'today' : ''}" title="${key}">${dayLabels[d.getDay()]}</div>`);
  }
  document.getElementById('week-dots').innerHTML = dots.join('');
}

function checkLevelUpBanner() {
  const banner = document.getElementById('levelup-banner');
  const nextLevel = LEVEL_GUIDE[state.settings.level]?.next;
  if (!nextLevel || state.practice.dismissedLevelUp === state.settings.level) {
    banner.classList.add('hidden');
    return;
  }
  const learnedCount = state.notebook.filter(n => n.learned).length;
  const totalPracticed = Object.values(state.practice.dailyCounts).reduce((a, b) => a + b, 0);
  if (learnedCount >= 3 || totalPracticed >= 15) {
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }
}

function upgradeLevel() {
  const nextLevel = LEVEL_GUIDE[state.settings.level]?.next;
  if (!nextLevel) return;
  state.settings.level = nextLevel;
  try {
    localStorage.setItem('talktrip_settings_v3', JSON.stringify(state.settings));
  } catch (e) {}
  updateHeaderStatus();
  renderSettingsForm();
  document.getElementById('levelup-banner').classList.add('hidden');
  alert(`太棒了！外師難度已升級到 ${LEVEL_GUIDE[nextLevel].label}！`);
}

function dismissLevelUp() {
  state.practice.dismissedLevelUp = state.settings.level;
  savePractice();
}

function updateHeaderStatus() {
  const el = document.getElementById('mode-indicator');
  if (state.settings.apiKey.trim()) {
    el.innerHTML = `<span class="dot dot-green"></span> Gemini 外師已連線`;
  } else {
    el.innerHTML = `<span class="dot dot-amber"></span> 免費體驗模式（設定可貼 Key）`;
  }
  document.getElementById('header-level-btn').textContent = `程度：${state.settings.level}`;
}

// ==================== GEMINI API (CHAT + CORRECTION) ====================
async function postGeminiEndpoint(model, apiKey, payload) {
  const endpoints = [
    {
      url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }
    }
  ];
  if (apiKey.startsWith('AQ.')) {
    endpoints.push({
      url: `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:generateContent`,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }
    });
  }

  const order = (preferredEndpointIndex !== null && endpoints[preferredEndpointIndex])
    ? [preferredEndpointIndex, ...endpoints.map((_, i) => i).filter(i => i !== preferredEndpointIndex)]
    : endpoints.map((_, i) => i);

  let lastDetail = 'Unknown error';
  for (const idx of order) {
    const ep = endpoints[idx];
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    let res;
    try {
      res = await fetch(ep.url, {
        method: 'POST',
        headers: ep.headers,
        signal: ctrl.signal,
        body: JSON.stringify(payload)
      });
    } catch (fetchErr) {
      clearTimeout(timer);
      if (fetchErr.name === 'AbortError') {
        throw new Error('連線逾時（12秒），自動嘗試其他模型');
      }
      throw fetchErr;
    }
    clearTimeout(timer);
    if (res.ok) {
      preferredEndpointIndex = idx;
      recordModelUsage(model, 'ok');
      return await res.json();
    }
    if (res.status === 429) {
      recordModelUsage(model, '429');
      throw new Error('免費額度剛才請求太頻繁，請稍等 15～30 秒再試');
    }
    if (res.status === 404 || res.status === 403) {
      recordModelUsage(model, 'unavailable');
    }
    let detail = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      if (errJson?.error?.message) detail = errJson.error.message;
    } catch (e) {}
    lastDetail = detail;
    if (res.status !== 400 && res.status !== 401 && res.status !== 403) {
      break;
    }
  }
  throw new Error(lastDetail);
}

function getFastThinkingConfig(modelId) {
  const id = String(modelId || '').toLowerCase();
  if (id.includes('flash-lite') || id.includes('3.6-flash') || id.includes('3-flash-preview')) {
    return { thinkingLevel: 'MINIMAL' };
  }
  if (id.startsWith('gemini-3') || id.startsWith('gemini-4')) {
    return { thinkingLevel: 'LOW' };
  }
  return null;
}

async function callGeminiChat(userText) {
  const sc = getCurrentScenario();
  const levelInfo = LEVEL_GUIDE[state.settings.level] || LEVEL_GUIDE['A1+'];
  const historyText = state.messages.slice(-6).map(m =>
    m.sender === 'ai' ? `AI: ${m.en}` : `User: ${m.text}`
  ).join('\n');

  const systemInstruction = `Roleplay as "${sc.role}" (${sc.promptContext}).
User: Taiwan learner, ${levelInfo.prompt}.
Reply in 1-2 short ${state.settings.level} English sentences to continue chat + Traditional Chinese translation.
Gently check ONLY the user's latest message for errors (set hasError=false if clear). Give 2 short reply hints.
Return JSON only:
{"replyEn":"","replyZh":"","hasError":false,"category":"時態|介係詞|中式英文|單字|禮貌用法|句型擴充","corrected":"","explanation":"","hints":[{"en":"","zh":""},{"en":"","zh":""}]}`;

  const apiKey = state.settings.apiKey.trim();
  const highQuotaFallbacks = [
    'gemini-3.5-flash-lite',
    'gemini-3.1-flash-lite',
    'gemini-3.6-flash',
    'gemini-3.8-flash',
    'gemini-3-flash-preview'
  ];
  const selectEl = document.getElementById('setting-model');
  const dropdownModels = selectEl
    ? Array.from(selectEl.options).map(o => o.value)
    : [];

  const seen = new Set();
  const candidates = [];
  for (const m of [state.settings.model, ...highQuotaFallbacks, ...dropdownModels]) {
    if (m && !seen.has(m)) {
      seen.add(m);
      candidates.push(m);
    }
  }
  const tryList = candidates.slice(0, 6);

  let data = null;
  let usedModel = state.settings.model;
  let lastErr = null;

  for (let i = 0; i < tryList.length; i++) {
    const modelId = tryList[i];
    const thinkingConfig = getFastThinkingConfig(modelId);
    const generationConfig = {
      responseMimeType: 'application/json',
      temperature: 0.7
    };
    if (thinkingConfig) {
      generationConfig.thinkingConfig = thinkingConfig;
    }

    const payload = {
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{
        role: 'user',
        parts: [{ text: `Chat:\n${historyText}\n\nLatest user message: "${userText}"` }]
      }],
      generationConfig
    };

    try {
      data = await postGeminiEndpoint(modelId, apiKey, payload);
      usedModel = modelId;
      break;
    } catch (err) {
      const errMsg = String(err.message || '');
      const isBadKey = errMsg.toLowerCase().includes('api key not valid');
      // If thinkingConfig caused any non-auth error (e.g. generic 400 INVALID_ARGUMENT), retry once without it
      if (thinkingConfig && !isBadKey && !errMsg.includes('頻繁') && !errMsg.includes('逾時')) {
        delete payload.generationConfig.thinkingConfig;
        try {
          data = await postGeminiEndpoint(modelId, apiKey, payload);
          usedModel = modelId;
          break;
        } catch (retryErr) {
          err = retryErr;
        }
      }
      lastErr = err;
      if (isBadKey || i === tryList.length - 1) {
        throw err;
      }
    }
  }

  if (!data) throw lastErr || new Error('Gemini 對話失敗');

  if (usedModel !== state.settings.model) {
    state.settings.model = usedModel;
    try {
      localStorage.setItem('talktrip_settings_v3', JSON.stringify(state.settings));
    } catch (e) {}
    renderSettingsForm();
    document.getElementById('voice-status').textContent =
      `⚡ 原模型忙碌或額度滿，已自動切換為 ${usedModel} 繼續對話！`;
  }

  let rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  rawText = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  return JSON.parse(rawText);
}

// ==================== GEMINI REALISTIC TTS + BROWSER FALLBACK ====================
let currentAudio = null;

function pcmBase64ToWavUrl(base64Pcm, sampleRate = 24000) {
  const binary = atob(base64Pcm);
  const pcmLen = binary.length;
  const buffer = new ArrayBuffer(44 + pcmLen);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmLen, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, pcmLen, true);

  const bytes = new Uint8Array(buffer, 44);
  for (let i = 0; i < pcmLen; i++) bytes[i] = binary.charCodeAt(i);
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function base64ToBlobUrl(base64Str, mimeType) {
  const binary = atob(base64Str);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: mimeType }));
}

function speakBrowser(text) {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = state.speed;
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find(v => v.lang === 'en-US' && v.name.includes('Google')) ||
                    voices.find(v => v.lang.startsWith('en-US')) ||
                    voices.find(v => v.lang.startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}

function setTtsStatus(msg) {
  const el = document.getElementById('tts-status');
  if (!el) return;
  if (!msg) {
    el.classList.add('hidden');
    el.textContent = '';
  } else {
    el.classList.remove('hidden');
    el.textContent = msg;
  }
}

const ttsCache = new Map();
const ttsInFlight = new Map();
let preferredTtsAttempt = null;
let preferredEndpointIndex = null;
let audioCtx = null;
let activeStreamSources = [];
let speakRequestId = 0;
let activeSpeakKey = null;
let activeTtsAbort = null;
let activeSpeakBtn = null;

function restoreBtn(btn) {
  if (btn && btn.dataset.origText) {
    btn.textContent = btn.dataset.origText;
    delete btn.dataset.origText;
  }
}

function stopAllAudio() {
  if (activeTtsAbort) {
    try { activeTtsAbort.abort(); } catch (e) {}
    activeTtsAbort = null;
  }
  activeSpeakKey = null;
  restoreBtn(activeSpeakBtn);
  activeSpeakBtn = null;

  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  activeStreamSources.forEach(s => {
    try { s.stop(); } catch (e) {}
  });
  activeStreamSources = [];
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

function getAudioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function pcmBytesToWavUrl(pcmChunks, sampleRate = 24000) {
  let totalLen = 0;
  pcmChunks.forEach(c => { totalLen += c.length; });
  const buffer = new ArrayBuffer(44 + totalLen);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + totalLen, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, totalLen, true);

  const out = new Uint8Array(buffer, 44);
  let offset = 0;
  pcmChunks.forEach(c => {
    out.set(c, offset);
    offset += c.length;
  });
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function base64ToUint8(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function buildTtsEndpoint(model, apiKey, streaming) {
  const method = streaming ? 'streamGenerateContent?alt=sse' : 'generateContent';
  const useVertex = apiKey.startsWith('AQ.') && preferredEndpointIndex === 1;
  if (useVertex) {
    return {
      url: `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:${method}`,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }
    };
  }
  return {
    url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:${method}`,
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }
  };
}

async function streamGeminiTtsAndPlay(text, apiKey, voiceName, myReqId, signal, onFirstAudio) {
  const ctx = getAudioContext();
  if (!ctx || !window.ReadableStream) throw new Error('Streaming audio not supported');

  const model = (preferredTtsAttempt && preferredTtsAttempt.startsWith('flash'))
    ? 'gemini-3.8-flash-tts'
    : 'gemini-3.8-flash-lite-tts';
  const voiceConfig = (preferredTtsAttempt && preferredTtsAttempt.endsWith('prebuilt'))
    ? { prebuiltVoiceConfig: { voiceName } }
    : { voice: voiceName };

  const part = { text };
  if (state.speed < 1.0) {
    part.speechMetadata = { style: 'Speak slowly, warmly, and clearly for a beginner English learner.' };
  }

  const ep = buildTtsEndpoint(model, apiKey, true);
  const res = await fetch(ep.url, {
    method: 'POST',
    headers: ep.headers,
    signal,
    body: JSON.stringify({
      contents: [{ parts: [part] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig }
      }
    })
  });

  if (!res.ok || !res.body) {
    throw new Error(`Stream HTTP ${res.status}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let sseBuf = '';
  let nextStartTime = ctx.currentTime + 0.04;
  let playedAny = false;
  let sampleRate = 24000;
  const collectedPcm = [];

  const schedulePcm = (rawBytes) => {
    if (myReqId !== speakRequestId) return;
    let bytes = rawBytes;
    if (bytes.length >= 44 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46) {
      bytes = bytes.subarray(44);
    }
    if (bytes.length < 2) return;
    collectedPcm.push(bytes);

    const sampleCount = Math.floor(bytes.length / 2);
    const dv = new DataView(bytes.buffer, bytes.byteOffset, sampleCount * 2);
    const audioBuf = ctx.createBuffer(1, sampleCount, sampleRate);
    const ch = audioBuf.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      ch[i] = dv.getInt16(i * 2, true) / 32768;
    }

    // Keep playbackRate = 1.0 in Web Audio so female voices never pitch-shift down into male voices!
    const src = ctx.createBufferSource();
    src.buffer = audioBuf;
    src.connect(ctx.destination);
    const startAt = Math.max(ctx.currentTime + 0.03, nextStartTime);
    src.start(startAt);
    nextStartTime = startAt + audioBuf.duration;
    activeStreamSources.push(src);
    src.onended = () => {
      activeStreamSources = activeStreamSources.filter(x => x !== src);
    };

    if (!playedAny) {
      playedAny = true;
      if (onFirstAudio) onFirstAudio();
    }
  };

  while (true) {
    if (myReqId !== speakRequestId) {
      try { reader.cancel(); } catch (e) {}
      return null;
    }
    const { value, done } = await reader.read();
    if (done) break;
    sseBuf += decoder.decode(value, { stream: true });
    const lines = sseBuf.split('\n');
    sseBuf = lines.pop() || '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const jsonStr = trimmed.slice(5).trim();
      if (!jsonStr || jsonStr === '[DONE]') continue;
      try {
        const chunk = JSON.parse(jsonStr);
        const parts = chunk.candidates?.[0]?.content?.parts || [];
        for (const p of parts) {
          if (p.inlineData?.data) {
            const mime = (p.inlineData.mimeType || '').toLowerCase();
            const rateMatch = mime.match(/rate=(\d+)/);
            if (rateMatch) sampleRate = parseInt(rateMatch[1], 10);
            schedulePcm(base64ToUint8(p.inlineData.data));
          }
        }
      } catch (e) {}
    }
  }

  if (myReqId !== speakRequestId) return null;
  if (!playedAny) throw new Error('Stream returned no audio');

  const cacheKey = `${voiceName}::${state.speed}::${text}`;
  const wavUrl = pcmBytesToWavUrl(collectedPcm, sampleRate);
  ttsCache.set(cacheKey, wavUrl);
  return wavUrl;
}

async function fetchGeminiTtsAudio(text, apiKey, voiceName) {
  const cacheKey = `${voiceName}::${state.speed}::${text}`;
  if (ttsCache.has(cacheKey)) {
    return ttsCache.get(cacheKey);
  }
  if (ttsInFlight.has(cacheKey)) {
    return ttsInFlight.get(cacheKey);
  }

  const promise = (async () => {
    const allAttempts = [
      { id: 'lite-voice', model: 'gemini-3.8-flash-lite-tts', voiceConfig: { voice: voiceName } },
      { id: 'lite-prebuilt', model: 'gemini-3.8-flash-lite-tts', voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
      { id: 'flash-voice', model: 'gemini-3.8-flash-tts', voiceConfig: { voice: voiceName } },
      { id: 'flash-prebuilt', model: 'gemini-3.8-flash-tts', voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
    ];

    const attempts = preferredTtsAttempt
      ? [
          ...allAttempts.filter(a => a.id === preferredTtsAttempt),
          ...allAttempts.filter(a => a.id !== preferredTtsAttempt)
        ]
      : allAttempts;

    let lastError = 'Unknown TTS error';

    for (const attempt of attempts) {
      try {
        const data = await postGeminiEndpoint(attempt.model, apiKey, {
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: attempt.voiceConfig
            }
          }
        });

        const parts = data.candidates?.[0]?.content?.parts || [];
        const audioPart = parts.find(p => p.inlineData?.data);
        if (!audioPart) {
          lastError = `${attempt.model}: 回傳中沒有音訊資料`;
          continue;
        }

        const mime = (audioPart.inlineData.mimeType || 'audio/wav').toLowerCase();
        const b64 = audioPart.inlineData.data;
        let audioUrl;
        if (mime.includes('l16') || mime.includes('pcm')) {
          const rateMatch = mime.match(/rate=(\d+)/);
          const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;
          audioUrl = pcmBase64ToWavUrl(b64, sampleRate);
        } else {
          audioUrl = base64ToBlobUrl(b64, mime.split(';')[0] || 'audio/wav');
        }

        preferredTtsAttempt = attempt.id;
        ttsCache.set(cacheKey, audioUrl);
        return audioUrl;
      } catch (err) {
        lastError = `${attempt.model}: ${err.message}`;
      }
    }

    throw new Error(lastError);
  })();

  ttsInFlight.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    ttsInFlight.delete(cacheKey);
  }
}

function prefetchSpeech() {
  // Disabled to preserve Gemini Free Tier RPM/RPD quota; audio is generated on demand and cached for instant replay.
}

function configureHtmlAudio(audioEl, url, applyRate) {
  audioEl.src = url;
  audioEl.preservesPitch = true;
  audioEl.webkitPreservesPitch = true;
  audioEl.mozPreservesPitch = true;
  audioEl.playbackRate = applyRate ? state.speed : 1.0;
}

async function speakText(text, overrides = {}, btnEl = null) {
  const previewPlayer = document.getElementById('tts-audio-preview');
  const apiKey = (overrides.apiKey !== undefined ? overrides.apiKey : state.settings.apiKey).trim();
  const ttsMode = overrides.tts || state.settings.tts;
  const voiceName = overrides.voice || state.settings.voice || 'Aoede';
  const cacheKey = `${voiceName}::${state.speed}::${text}`;

  // Ignore rapid duplicate clicks on the EXACT same button while it is already loading
  if (activeSpeakKey === cacheKey && activeTtsAbort) {
    return;
  }

  const myReqId = ++speakRequestId;
  stopAllAudio();

  if (apiKey && ttsMode === 'gemini') {
    getAudioContext();
    const abortCtrl = new AbortController();
    activeTtsAbort = abortCtrl;
    activeSpeakKey = cacheKey;
    activeSpeakBtn = btnEl;

    const isCached = ttsCache.has(cacheKey);
    if (btnEl && !isCached) {
      btnEl.dataset.origText = btnEl.textContent;
      btnEl.textContent = '⏳';
    }
    if (overrides.showStatus) {
      setTtsStatus(isCached
        ? `⚡ 立即播放快取聲線（${voiceName}）`
        : `🎙️ 正在串流播放 Gemini 真人聲線（${voiceName}）...`);
      if (previewPlayer) previewPlayer.classList.add('hidden');
    }

    // Fast path 1: Already cached OR already pre-fetching
    if (isCached || ttsInFlight.has(cacheKey)) {
      try {
        const audioUrl = await fetchGeminiTtsAudio(text, apiKey, voiceName);
        if (myReqId !== speakRequestId) return;
        restoreBtn(btnEl);
        activeTtsAbort = null;
        activeSpeakKey = null;
        if (overrides.showStatus && previewPlayer) {
          configureHtmlAudio(previewPlayer, audioUrl, true);
          previewPlayer.classList.remove('hidden');
          currentAudio = previewPlayer;
        } else {
          currentAudio = new Audio();
          configureHtmlAudio(currentAudio, audioUrl, true);
        }
        await currentAudio.play();
        if (overrides.showStatus) setTtsStatus(`✅ 正在播放 Gemini 真人聲線：${voiceName}`);
        return;
      } catch (e) {
        if (myReqId !== speakRequestId) return;
      }
    }

    // Fast path 2: Real-time streaming TTS (natural pitch preserved)
    try {
      const wavUrl = await streamGeminiTtsAndPlay(text, apiKey, voiceName, myReqId, abortCtrl.signal, () => {
        if (myReqId !== speakRequestId) return;
        restoreBtn(btnEl);
        if (overrides.showStatus) setTtsStatus(`⚡ 即時串流播放中（${voiceName}）`);
      });
      if (myReqId !== speakRequestId) return;
      activeTtsAbort = null;
      activeSpeakKey = null;
      if (overrides.showStatus && previewPlayer && wavUrl) {
        configureHtmlAudio(previewPlayer, wavUrl, false);
        previewPlayer.classList.remove('hidden');
      }
      return;
    } catch (streamErr) {
      if (myReqId !== speakRequestId || abortCtrl.signal.aborted) return;
      // Fallback to unary Gemini TTS
      try {
        const audioUrl = await fetchGeminiTtsAudio(text, apiKey, voiceName);
        if (myReqId !== speakRequestId) return;
        restoreBtn(btnEl);
        activeTtsAbort = null;
        activeSpeakKey = null;
        if (overrides.showStatus && previewPlayer) {
          configureHtmlAudio(previewPlayer, audioUrl, true);
          previewPlayer.classList.remove('hidden');
          currentAudio = previewPlayer;
        } else {
          currentAudio = new Audio();
          configureHtmlAudio(currentAudio, audioUrl, true);
        }
        try {
          await currentAudio.play();
          if (overrides.showStatus) setTtsStatus(`✅ 正在播放 Gemini 真人聲線：${voiceName}`);
        } catch (playErr) {
          if (overrides.showStatus) setTtsStatus(`✅ 聲線（${voiceName}）已產生，請按下方播放器 ▶ 試聽。`);
        }
        return;
      } catch (err) {
        if (myReqId !== speakRequestId) return;
        restoreBtn(btnEl);
        activeTtsAbort = null;
        activeSpeakKey = null;
        if (overrides.showStatus) {
          setTtsStatus(`⚠️ Gemini 真人語音失敗（${err.message}），已切換為瀏覽器內建語音。`);
        }
        speakBrowser(text);
        return;
      }
    }
  }

  if (myReqId !== speakRequestId) return;
  if (overrides.showStatus) {
    if (previewPlayer) previewPlayer.classList.add('hidden');
    setTtsStatus(
      !apiKey
        ? 'ℹ️ 尚未填入 Gemini API Key，目前播放的是「瀏覽器內建語音」。'
        : 'ℹ️ 目前選擇的是「瀏覽器內建語音」，零等待立即發音！'
    );
  }
  speakBrowser(text);
}

function onVoiceSelectChange() {
  state.settings.voice = document.getElementById('setting-voice').value;
  testVoicePreview();
}

function testVoicePreview() {
  const apiKey = document.getElementById('setting-apikey').value.trim();
  const tts = document.getElementById('setting-tts').value;
  const voice = document.getElementById('setting-voice').value;
  speakText('Welcome! Where are you traveling today?', {
    apiKey,
    tts,
    voice,
    showStatus: true
  });
}

// ==================== OFFLINE DEMO CORRECTION ====================
function analyzeSentenceOffline(text) {
  const lower = text.toLowerCase();
  if (lower.includes('tv game')) {
    return {
      category: '中式英文',
      corrected: text.replace(/tv games?/gi, 'video games'),
      explanation: '英文裡「電玩」通常說 video games，較少說 tv game。'
    };
  }
  if (lower.includes('last week') && lower.includes('usually')) {
    return {
      category: '單字',
      corrected: text.replace(/last week/gi, 'on weekends'),
      explanation: '「週末」是 on weekends，last week 是「上週」喔！'
    };
  }
  if (lower.includes('during') && (lower.includes('day') || lower.includes('week') || lower.includes('year'))) {
    return {
      category: '介係詞',
      corrected: text.replace(/during/gi, 'for'),
      explanation: '表示停留「幾天／幾年」的持續時間，要用 for（例如 for five days）。'
    };
  }
  if (/\bi am stay\b/i.test(text) || /\bi stay for\b/i.test(text)) {
    return {
      category: '時態',
      corrected: text.replace(/\bi am stay\b/gi, "I'm staying").replace(/\bi stay for\b/gi, "I will stay for"),
      explanation: '描述這趟旅程預計停留，用 I will stay... 或 I\'m staying... 更自然！'
    };
  }
  if (lower.includes('i want ') && !lower.includes('please')) {
    return {
      category: '禮貌用法',
      corrected: text.replace(/i want /i, "I'd like ") + ', please.',
      explanation: '出國點餐或服務時，用 I\'d like ... please 比 I want 更禮貌道地！'
    };
  }
  if (text.trim().length < 8) {
    return {
      category: '句型擴充',
      corrected: `${text.trim().replace(/[.!?]*$/, '')}, please!`,
      explanation: '很棒的開始！試著講成完整句子（主詞＋動詞），出國對話會更有自信。'
    };
  }
  return null;
}

// ==================== SPEECH RECOGNITION (CHAT + QUIZ) ====================
let recognition = null;

function toggleVoiceInput() {
  const statusEl = document.getElementById('voice-status');
  const micBtn = document.getElementById('btn-mic');
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRec) {
    statusEl.textContent = '此瀏覽器暫不支援語音輸入，建議用 Chrome / Safari 或直接打字！';
    return;
  }

  if (state.isRecording && recognition) {
    recognition.stop();
    return;
  }

  try {
    recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      state.isRecording = true;
      micBtn.classList.add('recording');
      statusEl.textContent = '🔴 聆聽中... 請說英文（說完自動填入）';
    };

    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      document.getElementById('chat-input').value = transcript;
    };

    recognition.onerror = (event) => {
      statusEl.textContent = event.error === 'not-allowed'
        ? '請在瀏覽器允許麥克風權限後再試一次！'
        : '沒聽清楚，再按一次麥克風試試！';
    };

    recognition.onend = () => {
      state.isRecording = false;
      micBtn.classList.remove('recording');
      if (statusEl.textContent.startsWith('🔴')) {
        statusEl.textContent = '辨識完成！確認沒問題後按「送出」';
      }
    };

    recognition.start();
  } catch (err) {
    statusEl.textContent = '目前無法啟動麥克風，請先用打字輸入。';
  }
}

// Speaking Review Quiz for Notebook
let quizRecognition = null;

function normalizeWords(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function evaluateSpeaking(spoken, target) {
  const spokenWords = normalizeWords(spoken);
  const targetWords = normalizeWords(target);
  if (targetWords.length === 0) return { score: 100, missing: [] };

  const spokenSet = new Set(spokenWords);
  const missing = [];
  let matched = 0;
  targetWords.forEach(w => {
    if (spokenSet.has(w)) {
      matched++;
    } else if (!missing.includes(w)) {
      missing.push(w);
    }
  });
  const score = Math.round((matched / targetWords.length) * 100);
  return { score, missing };
}

function startSpeakingQuiz(itemId) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    alert('此瀏覽器不支援語音辨識，建議使用手機 Safari 或 Chrome 開啟！');
    return;
  }

  if (state.activeQuizId === itemId && quizRecognition) {
    quizRecognition.stop();
    return;
  }
  if (quizRecognition) {
    try { quizRecognition.stop(); } catch (e) {}
  }

  const item = state.notebook.find(n => n.id === itemId);
  if (!item) return;

  quizRecognition = new SpeechRec();
  quizRecognition.lang = 'en-US';
  quizRecognition.interimResults = false;
  quizRecognition.continuous = false;

  quizRecognition.onstart = () => {
    state.activeQuizId = itemId;
    renderNotebook();
  };

  quizRecognition.onresult = (event) => {
    const spoken = event.results[0][0].transcript;
    const { score, missing } = evaluateSpeaking(spoken, item.corrected);
    state.quizResults[itemId] = { spoken, score, missing };
    if (score >= 80) {
      recordPracticeSentence();
    }
    renderNotebook();
  };

  quizRecognition.onerror = () => {
    state.quizResults[itemId] = { error: '沒聽清楚或未允許麥克風權限，請再試一次！' };
    renderNotebook();
  };

  quizRecognition.onend = () => {
    state.activeQuizId = null;
    renderNotebook();
  };

  quizRecognition.start();
}

// ==================== CHAT LOGIC ====================
function getCurrentScenario() {
  return SCENARIOS.find(s => s.id === state.scenarioId) || SCENARIOS[0];
}

const RANDOM_OPENERS = {
  customs: [
    {
      aiEn: "Good afternoon! May I see your passport, please? What is the purpose of your visit?",
      aiZh: "午安！請讓我看一下你的護照。請問你這次來訪的目的是什麼？",
      hints: [
        { en: "Here is my passport. I'm here for sightseeing.", zh: "這是我的護照。我是來觀光的。" },
        { en: "I'm here on vacation for five days.", zh: "我是來度假五天的。" }
      ]
    },
    {
      aiEn: "Welcome! Do you have any food, fruit, or expensive gifts to declare in your luggage?",
      aiZh: "歡迎！請問你的行李裡有需要申報的食物、水果或貴重禮品嗎？",
      hints: [
        { en: "No, I have nothing to declare. Just clothes.", zh: "沒有，我沒有東西要申報，只有衣服。" },
        { en: "I only have some snacks from Taiwan.", zh: "我只有帶一些台灣零食。" }
      ]
    },
    {
      aiEn: "Hi there! Where will you be staying during your trip, and do you have a return ticket?",
      aiZh: "你好！請問你這趟旅程會住在哪裡？有回程機票嗎？",
      hints: [
        { en: "Yes, I have a return ticket. I'm staying at a hotel downtown.", zh: "有的，我有回程機票，我住在市區的飯店。" },
        { en: "I'll stay near the main station for one week.", zh: "我會在主車站附近住一週。" }
      ]
    },
    {
      aiEn: "Hello! Are you visiting this city alone, or are you traveling with family or friends?",
      aiZh: "你好！你是一個人來這座城市玩，還是跟家人朋友一起來？",
      hints: [
        { en: "I'm traveling alone for the first time!", zh: "我第一次一個人自助旅行！" },
        { en: "I'm here with my friends for a short trip.", zh: "我跟朋友一起來短途旅行。" }
      ]
    }
  ],
  hotel: [
    {
      aiEn: "Welcome to Sun Hotel! Do you have a reservation?",
      aiZh: "歡迎來到太陽飯店！請問你有訂房嗎？",
      hints: [
        { en: "Yes, I have a reservation under my name.", zh: "有的，我有以我的名字訂房。" },
        { en: "Hi, I'd like to check in, please.", zh: "你好，我想辦理入住。" }
      ]
    },
    {
      aiEn: "Good morning! Your room will be ready at 3 PM. Would you like to leave your luggage here first?",
      aiZh: "早安！你的房間下午 3 點才會準備好，要先寄放行李在這裡嗎？",
      hints: [
        { en: "Yes, please! That would be very helpful.", zh: "好的麻煩你！這樣幫大忙了。" },
        { en: "Sure, I'll come back around 4 PM.", zh: "好啊，我大概下午 4 點回來。" }
      ]
    },
    {
      aiEn: "Hi! Would you prefer a quiet room on a high floor, or a room near the elevator?",
      aiZh: "你好！你比較喜歡高樓層安靜的房間，還是靠近電梯的房間？",
      hints: [
        { en: "A quiet room on a high floor, please.", zh: "請給我高樓層安靜的房間，謝謝。" },
        { en: "Near the elevator is fine, thank you.", zh: "靠近電梯就可以了，謝謝。" }
      ]
    },
    {
      aiEn: "Hello! Would you like to add our buffet breakfast to your stay? It's 15 dollars per day.",
      aiZh: "你好！請問住宿要加購我們的自助早餐嗎？每天是 15 美元。",
      hints: [
        { en: "Yes, I'd like breakfast for two mornings.", zh: "好，我想加購兩天早上的早餐。" },
        { en: "No, thank you. I want to try local cafes.", zh: "不用了謝謝，我想試試當地咖啡廳。" }
      ]
    }
  ],
  restaurant: [
    {
      aiEn: "Hi there! Are you ready to order, or do you need a few more minutes?",
      aiZh: "你好！請問準備好點餐了嗎，還是需要再看幾分鐘？",
      hints: [
        { en: "I'm ready to order. I'd like a cheeseburger, please.", zh: "我準備好了，我想要一份起司漢堡。" },
        { en: "Could I have a few more minutes, please?", zh: "可以再給我幾分鐘嗎？" }
      ]
    },
    {
      aiEn: "Welcome! Table for one? Would you like to sit inside or by the window?",
      aiZh: "歡迎光臨！請問是一位嗎？想坐裡面還是靠窗的位置？",
      hints: [
        { en: "Yes, just one person. By the window, please.", zh: "對，一位。請給我靠窗的位置。" },
        { en: "Anywhere inside is fine, thank you!", zh: "裡面的位置都可以，謝謝！" }
      ]
    },
    {
      aiEn: "Good evening! Would you like something to drink first? Our fresh lemonade is very popular!",
      aiZh: "晚安！要先點飲料嗎？我們的新鮮檸檬汁超受歡迎喔！",
      hints: [
        { en: "Sounds good! I'll have a fresh lemonade, less ice please.", zh: "聽起來不錯！我要一杯新鮮檸檬汁，少冰謝謝。" },
        { en: "Just ice water for now, thank you.", zh: "目前只要冰水就好，謝謝。" }
      ]
    },
    {
      aiEn: "Before I take your order, do you have any food allergies, or do you like spicy food?",
      aiZh: "點餐前想先確認，你對任何食物過敏嗎？或是你喜歡吃辣嗎？",
      hints: [
        { en: "No allergies, and I like a little bit of spice.", zh: "沒有過敏，我喜歡吃一點小辣。" },
        { en: "I can't eat spicy food. Do you have something mild?", zh: "我不能吃辣，有不辣的餐點嗎？" }
      ]
    }
  ],
  directions: [
    {
      aiEn: "Hi! You look a bit lost. Can I help you find somewhere?",
      aiZh: "嗨！你看起來有點迷路，需要我幫你找地方嗎？",
      hints: [
        { en: "Excuse me, how do I get to the subway station?", zh: "不好意思，請問地鐵站怎麼走？" },
        { en: "Yes, please! Where is the nearest bus stop?", zh: "好的謝謝！請問最近的公車站在哪裡？" }
      ]
    },
    {
      aiEn: "Hey! Are you trying to buy a train ticket? This machine can be a bit tricky!",
      aiZh: "嗨！你正在買火車票嗎？這台售票機有點複雜喔！",
      hints: [
        { en: "Yes! I want to go to the city center. How much is it?", zh: "對！我想去市中心，請問多少錢？" },
        { en: "Thank you! Can I pay with a credit card here?", zh: "謝謝你！這裡可以刷信用卡嗎？" }
      ]
    },
    {
      aiEn: "Hello! Are you waiting for the airport bus too? Which terminal are you going to?",
      aiZh: "你好！你也在等機場巴士嗎？請問你要去第幾航廈？",
      hints: [
        { en: "Yes, I'm going to Terminal 2. Does this bus stop there?", zh: "對，我要去第二航廈。這班車會停那裡嗎？" },
        { en: "How long does it take to get to the airport?", zh: "請問到機場大概需要多久？" }
      ]
    },
    {
      aiEn: "Hi there! Are you looking for a good place to eat or visit around this neighborhood?",
      aiZh: "你好！你在這附近找好吃的餐廳或好玩的地方嗎？",
      hints: [
        { en: "Yes! Could you recommend a good local restaurant nearby?", zh: "對！可以推薦附近好吃的當地餐廳嗎？" },
        { en: "I'm looking for a coffee shop. Is there one close by?", zh: "我在找咖啡店，附近有嗎？" }
      ]
    }
  ],
  shopping: [
    {
      aiEn: "Hello! Welcome in. Are you looking for anything special today?",
      aiZh: "你好！歡迎光臨。今天有在找什麼特別的東西嗎？",
      hints: [
        { en: "I'm just looking around, thank you.", zh: "我只是先隨便看看，謝謝。" },
        { en: "I'm looking for a T-shirt or a light jacket.", zh: "我想找一件 T 恤或薄外套。" }
      ]
    },
    {
      aiEn: "That jacket looks great! Would you like to try it on? The fitting room is right over there.",
      aiZh: "那件外套很好看耶！要試穿看看嗎？試衣間就在那邊喔。",
      hints: [
        { en: "Yes, please! Do you have this in a larger size?", zh: "好啊謝謝！這件有大一號的尺寸嗎？" },
        { en: "Thank you, where is the mirror?", zh: "謝謝，請問鏡子在哪裡？" }
      ]
    },
    {
      aiEn: "Hi! Are you shopping for souvenirs for your family or friends back home?",
      aiZh: "嗨！你正在幫家鄉的家人或朋友挑伴手禮嗎？",
      hints: [
        { en: "Yes! What are your most popular local snacks?", zh: "對！請問你們最受歡迎的當地零食是什麼？" },
        { en: "I'm looking for small gifts under 20 dollars.", zh: "我想找 20 美元以下的小禮物。" }
      ]
    },
    {
      aiEn: "Ready to check out? We also offer tax-free shopping if you have your passport!",
      aiZh: "準備結帳了嗎？如果你有帶護照，我們也有提供免稅服務喔！",
      hints: [
        { en: "Oh great! Here is my passport. I'll pay by card.", zh: "太好了！這是我的護照，我想刷卡。" },
        { en: "Thank you! Can I also get a shopping bag?", zh: "謝謝！可以也給我一個購物袋嗎？" }
      ]
    }
  ],
  chat: [
    {
      aiEn: "Hey! Nice to meet you. What do you usually do on weekends?",
      aiZh: "嗨！很高興認識你。你週末通常都做些什麼呢？",
      hints: [
        { en: "I usually stay at home and play video games.", zh: "我通常待在家裡玩電動。" },
        { en: "I like to read books and watch movies on weekends.", zh: "我週末喜歡看書和看電影。" }
      ]
    },
    {
      aiEn: "Hi! If you could travel anywhere in the world next month, where would you go and why?",
      aiZh: "嗨！如果下個月可以飛去世界任何地方旅遊，你最想去哪裡？為什麼？",
      hints: [
        { en: "I want to go to Japan because I love the food.", zh: "我想去日本，因為我超愛那裡的食物。" },
        { en: "I'd love to visit Europe to see old buildings.", zh: "我想去歐洲看古老建築。" }
      ]
    },
    {
      aiEn: "Hey there! Have you watched any good movies or played any fun games lately?",
      aiZh: "嗨！你最近有看什麼好看的電影，或是玩什麼好玩的遊戲嗎？",
      hints: [
        { en: "Yes, I played a really fun game last night!", zh: "有啊，我昨晚玩了一款超好玩的遊戲！" },
        { en: "I watched an action movie on the weekend.", zh: "我週末看了一部動作片。" }
      ]
    },
    {
      aiEn: "Hello! I've always wanted to visit Taiwan. What local food should I try first?",
      aiZh: "你好！我一直很想去台灣玩。你覺得我第一個應該吃什麼在地美食？",
      hints: [
        { en: "You must try bubble tea and beef noodle soup!", zh: "你一定要試試珍珠奶茶和牛肉麵！" },
        { en: "You should visit a night market for street food.", zh: "你應該去夜市吃小吃。" }
      ]
    }
  ]
};

function pickRandomOpener(scenarioId, avoidText = '') {
  const pool = RANDOM_OPENERS[scenarioId] || getCurrentScenario().steps;
  const filtered = pool.filter(item => item.aiEn !== avoidText);
  const source = filtered.length > 0 ? filtered : pool;
  return source[Math.floor(Math.random() * source.length)];
}

async function generateAiRandomOpener(sc, previousEn) {
  const levelInfo = LEVEL_GUIDE[state.settings.level] || LEVEL_GUIDE['A1+'];
  const apiKey = state.settings.apiKey.trim();
  const modelId = state.settings.model || 'gemini-3.5-flash-lite';
  const thinkingConfig = getFastThinkingConfig(modelId);
  const generationConfig = {
    responseMimeType: 'application/json',
    temperature: 0.95
  };
  if (thinkingConfig) generationConfig.thinkingConfig = thinkingConfig;

  const prompt = `Roleplay as "${sc.role}" (${sc.promptContext}).
User level: ${levelInfo.prompt}.
Create ONE brand-new, fresh, realistic opening question to start a travel/daily English conversation.
DO NOT repeat or closely copy this previous opening: "${previousEn}".
Pick a different sub-situation (e.g., luggage, seat, recommendation, price, weather, hobby, schedule, problem).
Return JSON only:
{"aiEn":"1-2 short natural sentences","aiZh":"Traditional Chinese (Taiwan) translation","hints":[{"en":"short sample reply 1","zh":"Chinese 1"},{"en":"short sample reply 2","zh":"Chinese 2"}]}`;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig
  };

  let data;
  try {
    data = await postGeminiEndpoint(modelId, apiKey, payload);
  } catch (err) {
    if (thinkingConfig) {
      delete payload.generationConfig.thinkingConfig;
      data = await postGeminiEndpoint(modelId, apiKey, payload);
    } else {
      throw err;
    }
  }
  let rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  rawText = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const parsed = JSON.parse(rawText);
  if (!parsed.aiEn || !parsed.aiZh) throw new Error('Invalid opener');
  return parsed;
}

function startScenario(scenarioId, forceReset = false, customOpener = null) {
  state.scenarioId = scenarioId;
  state.showHints = false;
  const sc = getCurrentScenario();
  const saved = !forceReset ? state.chatSessions[scenarioId] : null;

  if (saved && Array.isArray(saved.messages) && saved.messages.length > 0) {
    state.stepIndex = Number(saved.stepIndex) || 0;
    state.messages = saved.messages;
    state.currentHints = (Array.isArray(saved.currentHints) && saved.currentHints.length > 0)
      ? saved.currentHints
      : sc.steps[0].hints;
  } else {
    state.stepIndex = 0;
    const prevFirst = state.messages?.[0]?.en || '';
    const opener = customOpener || (forceReset ? pickRandomOpener(scenarioId, prevFirst) : sc.steps[0]);
    state.currentHints = Array.isArray(opener.hints) && opener.hints.length > 0 ? opener.hints : sc.steps[0].hints;
    state.messages = [
      {
        id: Date.now(),
        sender: 'ai',
        role: sc.role,
        en: opener.aiEn,
        zh: opener.aiZh
      }
    ];
  }

  saveCurrentChatSession();
  renderScenarios();
  renderChat();
  renderHints();
  document.getElementById('hint-panel').classList.add('hidden');

  const lastAi = [...state.messages].reverse().find(m => m.sender === 'ai');
  if (lastAi?.en) prefetchSpeech(lastAi.en);
}

async function resetScenario() {
  if (state.isLoading) return;
  if (state.messages.length > 1) {
    if (!confirm('要換一個全新隨機題目重新開始嗎？（會清除目前這個情境的對話）')) return;
  }

  const sc = getCurrentScenario();
  const prevFirst = state.messages?.[0]?.en || '';

  // If Gemini API Key is set, generate a brand-new creative opening question via AI
  if (state.settings.apiKey.trim()) {
    state.isLoading = true;
    state.messages = [];
    renderChat();
    document.getElementById('voice-status').textContent = '🎲 外師正在為你隨機出新題目...';
    try {
      const opener = await generateAiRandomOpener(sc, prevFirst);
      state.isLoading = false;
      document.getElementById('voice-status').textContent = '✨ 已產生全新題目！按麥克風或打字開始聊';
      startScenario(state.scenarioId, true, opener);
      return;
    } catch (err) {
      state.isLoading = false;
      document.getElementById('voice-status').textContent = '🎲 已隨機切換內建新題目！';
    }
  }

  // Fallback / offline: pick a different random opener from the expanded pool
  startScenario(state.scenarioId, true);
}

async function sendMessage() {
  if (state.isLoading) return;
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  toggleHints(false);

  recordPracticeSentence();

  const userMsg = {
    id: Date.now(),
    sender: 'user',
    text,
    correction: null,
    checked: false,
    saved: false
  };
  state.messages.push(userMsg);
  state.isLoading = true;
  renderChat();

  const sc = getCurrentScenario();

  if (state.settings.apiKey.trim()) {
    try {
      const result = await callGeminiChat(text);
      userMsg.checked = true;
      if (result.hasError && result.corrected) {
        userMsg.correction = {
          category: result.category || '文法建議',
          corrected: result.corrected,
          explanation: result.explanation || '這樣說會更自然道地喔！'
        };
      }
      if (Array.isArray(result.hints) && result.hints.length > 0) {
        state.currentHints = result.hints;
      }
      state.messages.push({
        id: Date.now() + 1,
        sender: 'ai',
        role: sc.role,
        en: result.replyEn,
        zh: result.replyZh
      });
      state.isLoading = false;
      saveCurrentChatSession();
      renderChat();
      renderHints();
      speakText(result.replyEn);
      if (userMsg.correction?.corrected) {
        setTimeout(() => prefetchSpeech(userMsg.correction.corrected), 1500);
      }
      return;
    } catch (err) {
      state.isLoading = false;
      userMsg.checked = false;
      const reason = err?.message || '未知錯誤';
      document.getElementById('voice-status').textContent = `⚠️ Gemini 連線異常：${reason}`;
      state.messages.push({
        id: Date.now() + 1,
        sender: 'ai',
        role: '系統提示',
        en: "Sorry, I couldn't reach Gemini right now. Please try again in a moment or switch to another model in Settings.",
        zh: `⚠️ 目前無法連線到 Gemini（原因：${reason}）。請等幾秒再送出一次，或到右上角「設定」切換其他模型！`
      });
      renderChat();
      return;
    }
  }

  setTimeout(() => {
    userMsg.checked = true;
    userMsg.correction = analyzeSentenceOffline(text);
    state.stepIndex += 1;
    let nextEn, nextZh;
    if (state.stepIndex < sc.steps.length) {
      nextEn = sc.steps[state.stepIndex].aiEn;
      nextZh = sc.steps[state.stepIndex].aiZh;
      state.currentHints = sc.steps[state.stepIndex].hints;
    } else {
      nextEn = "Great job! Paste your Gemini API Key in Settings to unlock unlimited free-flowing conversations.";
      nextZh = "表現超棒！到右上角「設定」貼上 Gemini API Key，就能跟外師無限一直聊下去喔！";
      state.currentHints = [
        { en: "Thank you! Let's practice again.", zh: "謝謝你！我們再練習一次吧。" }
      ];
    }
    state.messages.push({
      id: Date.now() + 1,
      sender: 'ai',
      role: sc.role,
      en: nextEn,
      zh: nextZh
    });
    state.isLoading = false;
    saveCurrentChatSession();
    renderChat();
    renderHints();
    speakText(nextEn);
  }, 380);
}

function saveCorrectionToNotebook(msgId) {
  const msg = state.messages.find(m => m.id === msgId);
  if (!msg || !msg.correction || msg.saved) return;
  msg.saved = true;
  state.notebook.unshift({
    id: 'nb-' + Date.now(),
    category: msg.correction.category,
    original: msg.text,
    corrected: msg.correction.corrected,
    explanation: msg.correction.explanation,
    learned: false
  });
  saveCurrentChatSession();
  saveNotebook();
  renderChat();
  renderNotebook();
}

// ==================== RENDER FUNCTIONS ====================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderScenarios() {
  const container = document.getElementById('scenario-list');
  container.innerHTML = SCENARIOS.map(sc => `
    <button type="button" class="chip ${sc.id === state.scenarioId ? 'active' : ''}" data-action="scenario" data-id="${escapeHtml(sc.id)}">
      ${escapeHtml(sc.label)}
    </button>
  `).join('');
}

function isSavedInNotes(enText) {
  const norm = String(enText || '').trim().toLowerCase();
  return state.notes.some(n => String(n.en || '').trim().toLowerCase() === norm);
}

function addNoteItem(enText, zhText = '', category = '實用句') {
  const en = String(enText || '').trim();
  const zh = String(zhText || '').trim();
  if (!en) return false;
  if (isSavedInNotes(en)) return false;
  state.notes.unshift({
    id: 'note-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    en: en.slice(0, 400),
    zh: zh.slice(0, 400),
    category: NOTE_CATEGORIES.includes(category) ? category : '實用句',
    readCount: 0,
    createdAt: getTodayKey()
  });
  saveNotes();
  return true;
}

function renderChat() {
  const container = document.getElementById('chat-messages');
  let html = state.messages.map(msg => {
    if (msg.sender === 'ai') {
      const canSaveNote = msg.role !== '系統提示';
      const savedNote = canSaveNote && isSavedInNotes(msg.en);
      return `
        <div class="msg-ai-wrap">
          <div class="avatar-ai">AI</div>
          <div class="msg-ai-col">
            <div class="msg-role">${escapeHtml(msg.role)}</div>
            <div class="bubble-ai">
              <div class="bubble-ai-top">
                <p class="en-text">${escapeHtml(msg.en)}</p>
                <button type="button" class="speak-btn" data-action="speak" data-text="${escapeHtml(msg.en)}" title="朗讀這句" aria-label="朗讀這句">🔊</button>
              </div>
              ${state.showZh ? `<p class="zh-text">${escapeHtml(msg.zh)}</p>` : ''}
              ${canSaveNote ? `
                <div class="bubble-ai-actions">
                  <button
                    type="button"
                    class="note-save-btn ${savedNote ? 'saved' : ''}"
                    data-action="save-note-chat"
                    data-en="${escapeHtml(msg.en)}"
                    data-zh="${escapeHtml(msg.zh || '')}"
                    ${savedNote ? 'disabled' : ''}
                  >
                    ${savedNote ? '✓ 已存筆記本' : '⭐ 存進筆記本'}
                  </button>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    } else {
      const corr = msg.correction;
      return `
        <div class="msg-user-wrap">
          <div class="bubble-user">${escapeHtml(msg.text)}</div>
          ${msg.checked ? (corr ? `
            <div class="correction-card">
              <div class="correction-head">
                <span class="correction-title">✨ 更道地的說法（${escapeHtml(corr.category)}）</span>
                <button type="button" class="save-btn ${msg.saved ? 'saved' : ''}" data-action="save-correction" data-id="${escapeHtml(msg.id)}" ${msg.saved ? 'disabled' : ''}>
                  ${msg.saved ? '✓ 已收進錯題本' : '+ 加入錯題本'}
                </button>
              </div>
              <div class="correction-box">
                <span class="correction-en">${escapeHtml(corr.corrected)}</span>
                <button type="button" class="speak-btn" data-action="speak" data-text="${escapeHtml(corr.corrected)}" title="聽正確說法">🔊</button>
              </div>
              <p class="correction-exp">${escapeHtml(corr.explanation)}</p>
            </div>
          ` : `<div class="praise-tag">✓ 表達得很清楚！繼續保持</div>`) : ''}
        </div>
      `;
    }
  }).join('');

  if (state.isLoading) {
    html += `
      <div class="loading-row">
        <span class="pulse-dot"></span>
        外師正在思考回覆與糾錯...
      </div>
    `;
  }

  container.innerHTML = html;
  container.scrollTop = container.scrollHeight;
}

function renderHints() {
  const container = document.getElementById('hint-items');
  container.innerHTML = state.currentHints.map(h => {
    const saved = isSavedInNotes(h.en);
    return `
      <div class="hint-item">
        <button type="button" class="hint-fill" data-action="fill-hint" data-text="${escapeHtml(h.en)}">
          <div class="hint-en">${escapeHtml(h.en)}</div>
          <div class="hint-zh">${escapeHtml(h.zh)}</div>
        </button>
        <button type="button" class="note-save-btn ${saved ? 'saved' : ''}" data-action="save-note-hint" data-en="${escapeHtml(h.en)}" data-zh="${escapeHtml(h.zh || '')}" title="存進筆記本" ${saved ? 'disabled' : ''}>${saved ? '✓' : '⭐'}</button>
        <button type="button" class="speak-btn" data-action="speak" data-text="${escapeHtml(h.en)}" title="先聽示範">🔊</button>
      </div>
    `;
  }).join('');
}

const NOTE_CATEGORIES = ['單字', '實用句', '旅遊必備', '自訂筆記'];

function renderNotes() {
  const filterEl = document.getElementById('notes-filters');
  if (!filterEl) return;
  const cats = ['全部', ...NOTE_CATEGORIES];
  filterEl.innerHTML = cats.map(cat => `
    <button type="button" class="chip ${state.notesFilter === cat ? 'active' : ''}" data-action="filter-notes" data-cat="${escapeHtml(cat)}">
      ${escapeHtml(cat)}
    </button>
  `).join('');

  const listEl = document.getElementById('notes-list');
  const q = state.notesSearch.trim().toLowerCase();
  const items = state.notes.filter(item => {
    const catOk = state.notesFilter === '全部' || item.category === state.notesFilter;
    if (!catOk) return false;
    if (!q) return true;
    return String(item.en || '').toLowerCase().includes(q) || String(item.zh || '').toLowerCase().includes(q);
  });

  if (items.length === 0) {
    listEl.innerHTML = `<div class="empty-state">${state.notes.length === 0 ? '筆記本還是空的！可以在上方手動輸入想記的單字或句子，或直接在「對話」中點 ⭐ 一鍵收藏喔！' : '找不到符合條件的筆記。'}</div>`;
    return;
  }

  listEl.innerHTML = items.map(item => `
    <div class="nb-card">
      <div class="nb-head">
        <span class="cat-tag">${escapeHtml(item.category)}</span>
        <div class="nb-actions">
          <span class="note-read-count">已讀 ${item.readCount || 0} 次</span>
          <button type="button" class="del-btn" data-action="delete-note" data-id="${escapeHtml(item.id)}" title="刪除這筆筆記">🗑️ 刪除</button>
        </div>
      </div>

      <div class="nb-answer-box">
        <div class="nb-answer-text ${state.notesMaskMode === 'en' ? 'masked' : ''}" data-action="reveal-answer">
          ${escapeHtml(item.en)}
        </div>
        <button type="button" class="speak-btn" data-action="speak" data-text="${escapeHtml(item.en)}" title="聽英文發音">🔊</button>
      </div>

      ${item.zh ? `<p class="note-zh-text ${state.notesMaskMode === 'zh' ? 'masked' : ''}" data-action="reveal-answer">💬 ${escapeHtml(item.zh)}</p>` : ''}

      <div class="note-read-row">
        <span class="note-read-count">加入日期：${escapeHtml(item.createdAt || '')}</span>
        <button type="button" class="read-btn" data-action="read-note" data-id="${escapeHtml(item.id)}">📖 我讀過了 (+1)</button>
      </div>
    </div>
  `).join('');
}

function handleAddNote() {
  const enInput = document.getElementById('note-input-en');
  const zhInput = document.getElementById('note-input-zh');
  const catSelect = document.getElementById('note-input-cat');
  const en = enInput.value.trim();
  const zh = zhInput.value.trim();
  if (!en) {
    enInput.focus();
    return;
  }
  const added = addNoteItem(en, zh, catSelect.value);
  if (!added) {
    alert('這句英文已經在你的筆記本裡囉！');
    return;
  }
  enInput.value = '';
  zhInput.value = '';
  renderNotes();
}

function deleteNoteItem(id) {
  const item = state.notes.find(n => n.id === id);
  if (!item) return;
  if (!confirm(`確定要從筆記本刪除這筆內容嗎？\n\n「${item.en}」`)) return;
  state.notes = state.notes.filter(n => n.id !== id);
  saveNotes();
  renderNotes();
  renderChat();
  renderHints();
}

function markNoteRead(id) {
  const item = state.notes.find(n => n.id === id);
  if (!item) return;
  item.readCount = (item.readCount || 0) + 1;
  saveNotes();
  renderNotes();
}

function toggleNotesMaskMode() {
  const modes = ['off', 'en', 'zh'];
  const labels = {
    off: '🙈 複習遮罩：關',
    en: '🙈 遮住英文（看中文想英文）',
    zh: '🙈 遮住中文（看英文想意思）'
  };
  const nextIdx = (modes.indexOf(state.notesMaskMode) + 1) % modes.length;
  state.notesMaskMode = modes[nextIdx];
  document.getElementById('btn-notes-mask').textContent = labels[state.notesMaskMode];
  renderNotes();
}

const VALID_CATEGORIES = ['時態', '介係詞', '中式英文', '單字', '禮貌用法', '句型擴充', '文法建議'];

function renderNotebook() {
  const categories = ['全部', '時態', '介係詞', '中式英文', '單字', '禮貌用法', '句型擴充'];
  document.getElementById('notebook-filters').innerHTML = categories.map(cat => `
    <button type="button" class="chip ${state.notebookFilter === cat ? 'active' : ''}" data-action="filter-nb" data-cat="${escapeHtml(cat)}">
      ${escapeHtml(cat)}
    </button>
  `).join('');

  const listEl = document.getElementById('notebook-list');
  const items = state.notebookFilter === '全部'
    ? state.notebook
    : state.notebook.filter(i => i.category === state.notebookFilter);

  if (items.length === 0) {
    listEl.innerHTML = `<div class="empty-state">這個分類目前還沒有錯題，繼續去對話練習吧！</div>`;
    return;
  }

  listEl.innerHTML = items.map(item => {
    const isRecordingThis = state.activeQuizId === item.id;
    const quiz = state.quizResults[item.id];
    let quizHtml = '';
    if (quiz) {
      if (quiz.error) {
        quizHtml = `<div class="quiz-result retry">⚠️ ${escapeHtml(quiz.error)}</div>`;
      } else {
        const passed = quiz.score >= 80;
        quizHtml = `
          <div class="quiz-result ${passed ? 'pass' : 'retry'}">
            <div><strong>${passed ? '🎉 唸得很棒！' : '💪 再挑戰一次！'} 準確度 ${quiz.score}%</strong></div>
            <div>你剛剛唸的是：「${escapeHtml(quiz.spoken)}」</div>
            ${!passed && quiz.missing.length > 0 ? `<div>可以再加強這幾個字：<strong>${escapeHtml(quiz.missing.slice(0, 4).join(', '))}</strong></div>` : ''}
          </div>
        `;
      }
    }

    return `
      <div class="nb-card">
        <div class="nb-head">
          <span class="cat-tag">${escapeHtml(item.category)}</span>
          <div class="nb-actions">
            <button type="button" class="learned-btn ${item.learned ? 'done' : ''}" data-action="toggle-learned" data-id="${escapeHtml(item.id)}">
              ${item.learned ? '✓ 已學會' : '標記已學會'}
            </button>
            <button type="button" class="del-btn" data-action="delete-nb" data-id="${escapeHtml(item.id)}" title="刪除這筆錯題">🗑️ 刪除</button>
          </div>
        </div>

        <div class="nb-original">原句：<span>${escapeHtml(item.original)}</span></div>

        <div class="nb-answer-box">
          <div class="nb-answer-text ${state.maskAnswers ? 'masked' : ''}" data-action="reveal-answer">
            ${escapeHtml(item.corrected)}
          </div>
          <button type="button" class="speak-btn" data-action="speak" data-text="${escapeHtml(item.corrected)}" title="聽正確發音">🔊</button>
        </div>

        <p class="nb-exp">💡 ${escapeHtml(item.explanation)}</p>

        <div class="quiz-row">
          <button type="button" class="quiz-mic-btn ${isRecordingThis ? 'recording' : ''}" data-action="quiz-nb" data-id="${escapeHtml(item.id)}">
            ${isRecordingThis ? '🔴 聆聽中... 請唸出正確句子' : '🎤 口說跟讀測驗'}
          </button>
        </div>
        ${quizHtml}
      </div>
    `;
  }).join('');
}

// ==================== SETTINGS & BACKUP ====================
const DEFAULT_CHAT_MODELS = [
  { id: 'gemini-3.5-flash-lite', label: '⚡ Gemini 3.5 Flash-Lite（最快秒回・高免費額度）' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash（快速穩定・低思考）' },
  { id: 'gemini-4-neon', label: 'Gemini 4 Neon（最新輕快）' },
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen（最新高效）' },
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon（旗艦推理・較慢）' },
  { id: 'gemini-3.6-flash', label: 'Gemini 3.6 Flash（快速備用）' },
  { id: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash-Lite（輕量備用）' },
  { id: 'gemini-3.1-pro-preview', label: 'Gemini 3.1 Pro Preview（深度解析・較慢）' },
  { id: 'gemini-3-flash-preview', label: 'Gemini 3 Flash Preview（備用）' }
];

function loadCachedModels() {
  try {
    const saved = JSON.parse(localStorage.getItem('talktrip_models_v1') || 'null');
    if (Array.isArray(saved) && saved.length > 0) return saved;
  } catch (e) {}
  return DEFAULT_CHAT_MODELS;
}

function populateModelSelect(models) {
  const select = document.getElementById('setting-model');
  if (!select) return;
  const current = state.settings.model;
  const list = [...models];
  if (current && !list.some(m => m.id === current)) {
    list.unshift({ id: current, label: current });
  }
  select.innerHTML = list.map(m => {
    const h = getModelHealth(m.id);
    const suffix = ` — 今日 ${h.count} 次（${h.label}）`;
    return `<option value="${escapeHtml(m.id)}">${h.icon} ${escapeHtml(m.label)}${escapeHtml(suffix)}</option>`;
  }).join('');
  select.value = current;
  renderModelUsageList(list);
}

function renderModelUsageList(models) {
  const container = document.getElementById('model-usage-list');
  if (!container) return;
  const list = models || loadCachedModels();
  container.innerHTML = list.map(m => {
    const h = getModelHealth(m.id);
    const selected = m.id === state.settings.model;
    return `
      <button type="button" class="usage-item ${selected ? 'selected' : ''}" data-action="pick-model" data-id="${escapeHtml(m.id)}">
        <div class="usage-left">
          <span>${h.icon}</span>
          <span class="usage-name">${escapeHtml(m.id)}</span>
        </div>
        <div class="usage-right">
          <span>今日 ${h.count} 次</span>
          <span class="usage-pill ${h.state}">${escapeHtml(selected ? '使用中' : h.label)}</span>
        </div>
      </button>
    `;
  }).join('');
}

function resetModelUsage() {
  state.modelUsage = { date: getTodayKey(), models: {} };
  saveModelUsage();
  populateModelSelect(loadCachedModels());
  setModelListStatus('✓ 已歸零今日各模型本機使用統計。');
}

function setModelListStatus(msg) {
  const el = document.getElementById('model-list-status');
  if (!el) return;
  if (!msg) {
    el.classList.add('hidden');
    el.textContent = '';
  } else {
    el.classList.remove('hidden');
    el.textContent = msg;
  }
}

async function fetchAvailableModels() {
  const apiKey = document.getElementById('setting-apikey').value.trim() || state.settings.apiKey.trim();
  if (!apiKey) {
    setModelListStatus('ℹ️ 請先在上方貼上 Gemini API Key，再按「🔄 載入全部」。');
    return;
  }
  setModelListStatus('⏳ 正在向 Google 查詢你這組 Key 可用的全部對話模型...');
  try {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=100', {
      method: 'GET',
      headers: { 'x-goog-api-key': apiKey }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const excludeRe = /(tts|image|imagen|veo|embedding|aqa|transcribe|live|audio|robotics|computer-use|deep-research|nano-banana|gemma-3n)/i;
    const fetched = (data.models || [])
      .filter(m =>
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes('generateContent') &&
        typeof m.name === 'string' &&
        !excludeRe.test(m.name)
      )
      .map(m => {
        const id = m.name.replace(/^models\//, '');
        const label = m.displayName ? `${m.displayName}（${id}）` : id;
        return { id, label };
      });

    if (fetched.length === 0) throw new Error('沒有找到支援對話的模型');

    // Sort newest Gemini 4 & 3 models first
    fetched.sort((a, b) => b.id.localeCompare(a.id));
    try {
      localStorage.setItem('talktrip_models_v1', JSON.stringify(fetched));
    } catch (e) {}
    populateModelSelect(fetched);
    setModelListStatus(`✅ 已載入全部 ${fetched.length} 個可用模型！額度用完時隨時切下一個即可。`);
  } catch (err) {
    setModelListStatus(`⚠️ 無法取得清單（${err.message}），已保留內建的 ${DEFAULT_CHAT_MODELS.length} 個主流模型供切換。`);
  }
}

function renderSettingsForm() {
  populateModelSelect(loadCachedModels());
  document.getElementById('setting-apikey').value = state.settings.apiKey;
  document.getElementById('setting-level').value = state.settings.level;
  document.getElementById('setting-model').value = state.settings.model;
  document.getElementById('setting-tts').value = state.settings.tts;
  document.getElementById('setting-voice').value = state.settings.voice;
}

function saveSettings() {
  state.settings.apiKey = document.getElementById('setting-apikey').value.trim();
  state.settings.level = document.getElementById('setting-level').value;
  state.settings.model = document.getElementById('setting-model').value;
  state.settings.tts = document.getElementById('setting-tts').value;
  state.settings.voice = document.getElementById('setting-voice').value;
  preferredEndpointIndex = null;
  preferredTtsAttempt = null;
  try {
    localStorage.setItem('talktrip_settings_v3', JSON.stringify(state.settings));
  } catch (e) {}
  updateHeaderStatus();
  checkLevelUpBanner();
  const toast = document.getElementById('settings-toast');
  toast.textContent = '✓ 已儲存！';
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2500);
}

function clearApiKey() {
  if (!confirm('確定要清除儲存在本機瀏覽器的 Gemini API Key 嗎？')) return;
  state.settings.apiKey = '';
  document.getElementById('setting-apikey').value = '';
  preferredEndpointIndex = null;
  preferredTtsAttempt = null;
  ttsCache.clear();
  try {
    localStorage.setItem('talktrip_settings_v3', JSON.stringify(state.settings));
  } catch (e) {}
  updateHeaderStatus();
  setTtsStatus('🗑️ 已清除本機儲存的 API Key。');
}

function toggleKeyVisibility() {
  const input = document.getElementById('setting-apikey');
  const btn = document.getElementById('btn-toggle-key');
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈 隱藏';
  } else {
    input.type = 'password';
    btn.textContent = '👁️ 顯示';
  }
}

function exportNotebook() {
  const payload = {
    version: 2,
    notebook: state.notebook,
    notes: state.notes
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'talktrip-backup.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importNotebook(event) {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  if (file.size > 1024 * 1024) {
    alert('檔案太大（上限 1MB），請確認是否為 TalkTrip 備份檔案。');
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      const rawNb = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.notebook) ? parsed.notebook : null);
      const rawNotes = (!Array.isArray(parsed) && Array.isArray(parsed?.notes)) ? parsed.notes : null;
      if (!rawNb && !rawNotes) throw new Error('Invalid format');

      let msgParts = [];
      if (rawNb) {
        const sanitizedNb = rawNb
          .slice(0, 500)
          .filter(item => item && typeof item.original === 'string' && typeof item.corrected === 'string')
          .map((item, idx) => ({
            id: `nb-imp-${Date.now()}-${idx}`,
            category: VALID_CATEGORIES.includes(item.category) ? item.category : '文法建議',
            original: item.original.slice(0, 400),
            corrected: item.corrected.slice(0, 400),
            explanation: typeof item.explanation === 'string' ? item.explanation.slice(0, 500) : '',
            learned: Boolean(item.learned)
          }));
        state.notebook = sanitizedNb;
        saveNotebook();
        renderNotebook();
        msgParts.push(`${sanitizedNb.length} 筆錯題`);
      }
      if (rawNotes) {
        const sanitizedNotes = rawNotes
          .slice(0, 500)
          .filter(item => item && typeof item.en === 'string')
          .map((item, idx) => ({
            id: `note-imp-${Date.now()}-${idx}`,
            en: item.en.slice(0, 400),
            zh: typeof item.zh === 'string' ? item.zh.slice(0, 400) : '',
            category: NOTE_CATEGORIES.includes(item.category) ? item.category : '實用句',
            readCount: Number(item.readCount) || 0,
            createdAt: typeof item.createdAt === 'string' ? item.createdAt.slice(0, 20) : getTodayKey()
          }));
        state.notes = sanitizedNotes;
        saveNotes();
        renderNotes();
        msgParts.push(`${sanitizedNotes.length} 筆筆記`);
      }
      alert('匯入成功！共載入 ' + msgParts.join('、') + '。');
    } catch (err) {
      alert('檔案格式不正確，請選擇 TalkTrip 匯出的 JSON 檔。');
    }
  };
  reader.readAsText(file);
}

// ==================== UI CONTROLS ====================
function switchTab(tab) {
  state.activeTab = tab;
  ['chat', 'notes', 'notebook', 'settings'].forEach(t => {
    document.getElementById(`view-${t}`).classList.toggle('hidden', t !== tab);
    document.getElementById(`tab-${t}`).classList.toggle('active', t === tab);
  });
  if (tab === 'notes') renderNotes();
  if (tab === 'notebook') renderNotebook();
  if (tab === 'settings') renderSettingsForm();
}

function toggleSpeed() {
  state.speed = state.speed === 0.8 ? 1.0 : 0.8;
  document.getElementById('btn-speed').textContent = state.speed === 0.8 ? '🐢 語速：0.8x 慢速' : '⚡ 語速：1.0x 正常';
}

function toggleChinese() {
  state.showZh = !state.showZh;
  document.getElementById('btn-zh').textContent = state.showZh ? '中文字幕：開' : '中文字幕：關';
  renderChat();
}

function toggleHints(force) {
  state.showHints = typeof force === 'boolean' ? force : !state.showHints;
  document.getElementById('hint-panel').classList.toggle('hidden', !state.showHints);
}

function fillHint(text) {
  const input = document.getElementById('chat-input');
  input.value = text;
  input.focus();
}

function toggleMaskAnswers() {
  state.maskAnswers = !state.maskAnswers;
  document.getElementById('btn-mask').textContent = state.maskAnswers ? '🙈 遮住答案複習：開' : '🙈 遮住答案複習：關';
  renderNotebook();
}

function setNotebookFilter(cat) {
  state.notebookFilter = cat;
  renderNotebook();
}

function toggleLearned(id) {
  const item = state.notebook.find(i => i.id === id);
  if (item) {
    item.learned = !item.learned;
    saveNotebook();
    renderNotebook();
  }
}

function deleteNotebookItem(id) {
  const item = state.notebook.find(i => i.id === id);
  if (!item) return;
  if (!confirm(`確定要刪除這筆錯題嗎？\n\n「${item.corrected}」`)) return;
  state.notebook = state.notebook.filter(i => i.id !== id);
  delete state.quizResults[id];
  saveNotebook();
  renderNotebook();
}

// ==================== CSP-SAFE EVENT BINDING ====================
function bindEvents() {
  document.getElementById('header-level-btn').addEventListener('click', () => switchTab('settings'));
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('btn-speed').addEventListener('click', toggleSpeed);
  document.getElementById('btn-zh').addEventListener('click', toggleChinese);
  document.getElementById('btn-reset').addEventListener('click', resetScenario);
  document.getElementById('btn-upgrade-level').addEventListener('click', upgradeLevel);
  document.getElementById('btn-dismiss-level').addEventListener('click', dismissLevelUp);
  document.getElementById('btn-close-hints').addEventListener('click', () => toggleHints(false));
  document.getElementById('btn-toggle-hints').addEventListener('click', () => toggleHints());
  document.getElementById('btn-mic').addEventListener('click', toggleVoiceInput);
  document.getElementById('btn-send').addEventListener('click', sendMessage);
  document.getElementById('chat-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  document.getElementById('btn-add-note').addEventListener('click', handleAddNote);
  document.getElementById('note-input-en').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleAddNote();
  });
  document.getElementById('note-input-zh').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleAddNote();
  });
  document.getElementById('btn-notes-mask').addEventListener('click', toggleNotesMaskMode);
  document.getElementById('notes-search').addEventListener('input', (e) => {
    state.notesSearch = e.target.value;
    renderNotes();
  });

  document.getElementById('btn-mask').addEventListener('click', toggleMaskAnswers);
  document.getElementById('btn-toggle-key').addEventListener('click', toggleKeyVisibility);
  document.getElementById('btn-refresh-models').addEventListener('click', fetchAvailableModels);
  document.getElementById('btn-reset-usage').addEventListener('click', resetModelUsage);
  document.getElementById('setting-model').addEventListener('change', () => {
    state.settings.model = document.getElementById('setting-model').value;
    try {
      localStorage.setItem('talktrip_settings_v3', JSON.stringify(state.settings));
    } catch (e) {}
    renderModelUsageList(loadCachedModels());
    setModelListStatus(`✓ 已切換對話模型為：${state.settings.model}`);
  });
  document.getElementById('setting-voice').addEventListener('change', onVoiceSelectChange);
  document.getElementById('btn-save-settings').addEventListener('click', saveSettings);
  document.getElementById('btn-test-voice').addEventListener('click', testVoicePreview);
  document.getElementById('btn-clear-key').addEventListener('click', clearApiKey);
  document.getElementById('btn-export-nb').addEventListener('click', exportNotebook);
  document.getElementById('input-import-nb').addEventListener('change', importNotebook);

  // Event delegation for all dynamically rendered controls
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    if (action === 'scenario') {
      startScenario(target.dataset.id);
    } else if (action === 'speak') {
      speakText(target.dataset.text || '', {}, target);
    } else if (action === 'save-correction') {
      saveCorrectionToNotebook(Number(target.dataset.id));
    } else if (action === 'save-note-chat') {
      if (addNoteItem(target.dataset.en || '', target.dataset.zh || '', '旅遊必備')) {
        renderChat();
      }
    } else if (action === 'save-note-hint') {
      if (addNoteItem(target.dataset.en || '', target.dataset.zh || '', '實用句')) {
        renderHints();
      }
    } else if (action === 'filter-notes') {
      state.notesFilter = target.dataset.cat || '全部';
      renderNotes();
    } else if (action === 'delete-note') {
      deleteNoteItem(target.dataset.id);
    } else if (action === 'read-note') {
      markNoteRead(target.dataset.id);
    } else if (action === 'fill-hint') {
      fillHint(target.dataset.text || '');
    } else if (action === 'filter-nb') {
      setNotebookFilter(target.dataset.cat || '全部');
    } else if (action === 'toggle-learned') {
      toggleLearned(target.dataset.id);
    } else if (action === 'delete-nb') {
      deleteNotebookItem(target.dataset.id);
    } else if (action === 'quiz-nb') {
      startSpeakingQuiz(target.dataset.id);
    } else if (action === 'reveal-answer') {
      target.classList.toggle('revealed');
    } else if (action === 'pick-model') {
      const modelId = target.dataset.id;
      if (modelId) {
        state.settings.model = modelId;
        try {
          localStorage.setItem('talktrip_settings_v3', JSON.stringify(state.settings));
        } catch (e) {}
        populateModelSelect(loadCachedModels());
        setModelListStatus(`✓ 已切換對話模型為：${modelId}`);
      }
    }
  });
}

// ==================== INIT ====================
bindEvents();
saveNotes();
saveNotebook();
renderStreakBar();
updateHeaderStatus();
renderSettingsForm();
checkLevelUpBanner();
startScenario(state.scenarioId);

