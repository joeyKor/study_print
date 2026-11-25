/**
 * Gemini AI Worksheet Generator & Helper Module
 * Provides:
 * 1. Gemini REST API caller (supports gemini-2.5-flash / gemini-2.0-flash with JSON responseMimeType)
 * 2. AI Worksheet types:
 *    - 'reading': AI 문해력 동화·독해 퀴즈 (Story passage + 4 comprehension questions + Answer Key)
 *    - 'math_story': AI 스토리텔링 서술형 수학 문장제 (6 custom story math problems + equation/answer boxes + Answer Key)
 *    - 'eng_theme': AI 테마별 맞춤 영단어장 (8 words + 4-line note OR 12-question vocab quiz)
 *    - 'dictation': AI 맞춤 받아쓰기 & 10칸 깍두기 문장
 * 3. Quick AI helpers for existing worksheets (Custom Text 10-box generator & English AI Theme generator)
 */

const DEFAULT_GEMINI_KEY_SEED = '';

function getGeminiApiKey() {
    try {
        const saved = localStorage.getItem('study_gemini_api_key');
        if (saved && saved.trim()) return saved.trim();
        const settingsRaw = localStorage.getItem('study_user_settings');
        if (settingsRaw) {
            const parsed = JSON.parse(settingsRaw);
            if (parsed.geminiApiKey && parsed.geminiApiKey.trim()) {
                return parsed.geminiApiKey.trim();
            }
        }
    } catch (e) {}
    return DEFAULT_GEMINI_KEY_SEED;
}

function saveGeminiApiKey(keyStr) {
    const clean = (keyStr || '').trim();
    try {
        localStorage.setItem('study_gemini_api_key', clean);
        const settingsRaw = localStorage.getItem('study_user_settings');
        const parsed = settingsRaw ? JSON.parse(settingsRaw) : {};
        parsed.geminiApiKey = clean;
        localStorage.setItem('study_user_settings', JSON.stringify(parsed));
    } catch (e) {}
}

// Seed the provided key if none exists yet
(function initGeminiKeySeed() {
    try {
        const current = localStorage.getItem('study_gemini_api_key');
        if (!current) {
            saveGeminiApiKey(DEFAULT_GEMINI_KEY_SEED);
        }
    } catch (e) {}
})();

/**
 * Calls Google Gemini API and parses JSON response
 */
async function callGeminiJSON(promptText, modelName = 'gemini-3.6-flash') {
    const apiKey = getGeminiApiKey();
    if (!apiKey) {
        throw new Error('Gemini API 키가 설정되지 않았습니다. 상단 [설정] 버튼을 눌러 API 키를 입력해 주세요.');
    }

    const modelsToTry = [modelName, 'gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.8-flash'];
    let lastError = null;

    for (let i = 0; i < modelsToTry.length; i++) {
        const m = modelsToTry[i];
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(apiKey)}`;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: promptText }] }],
                    generationConfig: {
                        responseMimeType: 'application/json',
                        temperature: 0.7
                    }
                })
            });

            const data = await response.json();

            if (!response.ok) {
                const errMsg = data?.error?.message || `HTTP 오류 (${response.status})`;
                // If model not found, overloaded (503), or rate-limited (429), try next fallback model
                if ((response.status === 404 || response.status === 503 || response.status === 429) && i < modelsToTry.length - 1) {
                    continue;
                }
                throw new Error(errMsg);
            }

            const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!rawText) {
                throw new Error('AI 응답이 비어 있습니다.');
            }

            // Clean markdown fences if any
            const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
            return JSON.parse(cleaned);
        } catch (err) {
            lastError = err;
            if (i === modelsToTry.length - 1) {
                throw lastError;
            }
        }
    }
    throw lastError || new Error('Gemini API 호출 실패');
}

/**
 * Test Gemini API Connection from Settings Modal
 */
async function testGeminiApiKeyConnection() {
    const input = document.getElementById('setting-gemini-api-key');
    const statusEl = document.getElementById('gemini-key-test-status');
    const keyVal = input ? input.value.trim() : getGeminiApiKey();

    if (!keyVal) {
        if (statusEl) {
            statusEl.style.color = '#dc2626';
            statusEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> API 키를 먼저 입력해 주세요.';
        }
        return;
    }

    saveGeminiApiKey(keyVal);
    if (statusEl) {
        statusEl.style.color = '#2563eb';
        statusEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gemini API 연결 확인 중...';
    }

    try {
        const res = await callGeminiJSON('{"status":"ok", "message":"연결 성공"} 형식의 JSON만 출력해줘.');
        if (statusEl && res) {
            statusEl.style.color = '#059669';
            statusEl.innerHTML = '<i class="fas fa-check-circle"></i> Gemini AI 연결 성공! 바로 AI 학습지를 생성할 수 있습니다.';
        }
    } catch (err) {
        if (statusEl) {
            statusEl.style.color = '#dc2626';
            let friendly = err.message || '연결 실패';
            if (!keyVal.startsWith('AIza')) {
                friendly += ' (참고: Google AI Studio 표준 키는 보통 AIzaSy...로 시작합니다. 키를 확인해 주세요.)';
            }
            statusEl.innerHTML = `<i class="fas fa-times-circle"></i> 오류: ${friendly}`;
        }
    }
}

// ==========================================================================
// Cached AI Worksheet Data (with realistic rich defaults before first click)
// ==========================================================================
let AI_WORKSHEET_CACHE = {
    reading: {
        title: "아기 공룡 티라노의 첫 나들이",
        passage: "숲속 마을에 호기심 많은 아기 공룡 티라노가 살고 있었어요. 어느 화창한 봄날, 티라노는 엄마와 함께 반짝이는 호숫가로 소풍을 갔습니다. 호숫가에서 목이 긴 브라키오사우루스 친구를 만나 달콤한 열매도 나누어 먹었어요. 티라노는 친구와 숨바꼭질을 하며 아주 즐거운 하루를 보냈답니다.",
        vocabulary: [
            { word: "호기심", meaning: "새롭고 신기한 것을 알고 싶어 하는 마음" },
            { word: "화창한", meaning: "날씨가 맑고 따뜻하며 바람이 부드러운" }
        ],
        questions: [
            { q: "아기 공룡 티라노는 엄마와 함께 어디로 소풍을 갔나요?", options: ["① 높은 산꼭대기", "② 반짝이는 호숫가", "③ 깊은 바닷속", "④ 어두운 동굴"], ans: "② 반짝이는 호숫가" },
            { q: "티라노가 호숫가에서 만난 목이 긴 공룡 친구의 이름은 무엇인가요?", options: ["① 트리케라톱스", "② 스테고사우루스", "③ 브라키오사우루스", "④ 프테라노돈"], ans: "③ 브라키오사우루스" },
            { q: "티라노와 친구는 호숫가에서 무엇을 나누어 먹었나요?", options: ["① 달콤한 열매", "② 시원한 얼음", "③ 고소한 빵", "④ 따뜻한 우유"], ans: "① 달콤한 열매" },
            { q: "[서술형] 티라노가 친구와 함께 한 놀이는 무엇인지 본문에서 찾아 써 보세요.", options: [], ans: "숨바꼭질" }
        ]
    },
    math_story: [
        { q: "지우는 포켓몬 스티커를 18장 가지고 있습니다. 오늘 친구에게 15장을 더 선물 받았다면, 지우가 가진 스티커는 모두 몇 장일까요?", eq: "18 + 15 = 33", ans: "33장" },
        { q: "나무 위에 귀여운 다람쥐 24마리가 도토리를 줍고 있었어요. 그중 9마리가 집으로 돌아갔다면, 나무에 남은 다람쥐는 몇 마리일까요?", eq: "24 - 9 = 15", ans: "15마리" },
        { q: "한 상자에 달콤한 딸기 마카롱이 6개씩 들어 있습니다. 4상자에 들어 있는 마카롱은 모두 몇 개일까요?", eq: "6 × 4 = 24", ans: "24개" },
        { q: "도서관 책꽂이에 공룡 책이 32권, 우주 과학 책이 19권 꽂혀 있습니다. 두 종류의 책은 모두 합쳐 몇 권일까요?", eq: "32 + 19 = 51", ans: "51권" },
        { q: "사탕 20개를 5명의 친구에게 똑같이 나누어 주려고 합니다. 한 명당 사탕을 몇 개씩 받을 수 있을까요?", eq: "20 ÷ 5 = 4", ans: "4개" },
        { q: "장난감 가게에서 45원짜리 블록에서 17원을 할인해 주었습니다. 블록을 사려면 얼마를 내야 할까요?", eq: "45 - 17 = 28", ans: "28원" }
    ],
    eng_theme: [
        { word: "astronaut", meaning: "우주비행사", sentence: "The astronaut flew to the moon." },
        { word: "planet", meaning: "행성", sentence: "Earth is a beautiful blue planet." },
        { word: "rocket", meaning: "로켓, 우주선", sentence: "The rocket launched into space." },
        { word: "galaxy", meaning: "은하계", sentence: "Many stars shine in our galaxy." },
        { word: "gravity", meaning: "중력", sentence: "There is low gravity on the moon." },
        { word: "telescope", meaning: "망원경", sentence: "We looked at Saturn through a telescope." },
        { word: "meteor", meaning: "유성, 별똥별", sentence: "I saw a bright meteor last night." },
        { word: "orbit", meaning: "궤도를 돌다", sentence: "The moon orbits around the Earth." }
    ],
    dictation: [
        "푸른 하늘에 하얀 구름이 둥실 떠갑니다.",
        "친구와 함께 도서관에서 재미있는 책을 읽어요.",
        "고운 말을 쓰면 우리 모두 마음이 따뜻해집니다."
    ]
};

/**
 * Main Entry for AI Worksheet Section
 */
function createAIWorksheetSection(subType = 'reading') {
    const container = document.createElement('div');
    container.className = 'ai-worksheet-container';

    const answerMode = document.getElementById('ai-answer-select')?.value || 'none';
    if (typeof applyAnswerDisplayClass === 'function') {
        applyAnswerDisplayClass(answerMode);
    }

    if (subType === 'reading') {
        container.appendChild(renderAIReadingWorksheet(AI_WORKSHEET_CACHE.reading));
    } else if (subType === 'math_story') {
        container.appendChild(renderAIMathStoryWorksheet(AI_WORKSHEET_CACHE.math_story));
    } else if (subType === 'eng_theme') {
        container.appendChild(renderAIEnglishThemeWorksheet(AI_WORKSHEET_CACHE.eng_theme));
    } else if (subType === 'dictation') {
        const guideStyle = document.getElementById('ai-guide-style')?.value || 'cross';
        const linesText = AI_WORKSHEET_CACHE.dictation.join('\n');
        if (typeof createCustomTextSection === 'function') {
            container.appendChild(createCustomTextSection('sentence', linesText, guideStyle));
        }
    }

    return container;
}

/**
 * Render 1: AI Reading Comprehension Worksheet
 */
function renderAIReadingWorksheet(data) {
    const wrap = document.createElement('div');
    wrap.className = 'ai-reading-wrap';

    const desc = document.createElement('div');
    desc.className = 'sheet-instruction';
    desc.innerHTML = '<i class="fas fa-book-reader"></i> 다음 이야기를 소리 내어 읽고, 아래 물음에 알맞은 답을 찾아보세요.';
    wrap.appendChild(desc);

    // Story Box
    const storyCard = document.createElement('div');
    storyCard.className = 'ai-story-card';

    const vocabHTML = (data.vocabulary || []).map(v =>
        `<span class="ai-vocab-Chip"><b>💡 ${v.word}</b>: ${v.meaning}</span>`
    ).join('');

    storyCard.innerHTML = `
        <div class="ai-story-title"><i class="fas fa-sparkles" style="color:#f59e0b;"></i> ${data.title || '오늘의 이야기'}</div>
        <div class="ai-story-passage">${data.passage || ''}</div>
        ${vocabHTML ? `<div class="ai-story-vocab-bar">${vocabHTML}</div>` : ''}
    `;
    wrap.appendChild(storyCard);

    // Questions List
    const qList = document.createElement('div');
    qList.className = 'ai-questions-list';
    const answersList = [];

    (data.questions || []).forEach((item, idx) => {
        const qNum = idx + 1;
        answersList.push({ num: qNum, ans: item.ans });

        const qCard = document.createElement('div');
        qCard.className = 'ai-question-card';

        const hasOptions = Array.isArray(item.options) && item.options.length > 0;
        let bodyHTML = '';
        if (hasOptions) {
            bodyHTML = `
                <div class="ai-q-options">
                    ${item.options.map(opt => `<span class="ai-q-opt">${opt}</span>`).join('')}
                </div>
            `;
        } else {
            bodyHTML = `
                <div class="ai-q-write-line">
                    <span>정답: </span>
                    <div class="ai-q-blank-line"><span class="inline-answer-val">${item.ans}</span></div>
                </div>
            `;
        }

        qCard.innerHTML = `
            <div class="ai-q-header">
                <span class="ai-q-num">${qNum}</span>
                <span class="ai-q-text">${item.q}</span>
                ${hasOptions ? `<span class="ai-q-ans-box">( <span class="inline-answer-val">${item.ans}</span> )</span>` : ''}
            </div>
            ${bodyHTML}
        `;
        qList.appendChild(qCard);
    });

    wrap.appendChild(qList);

    if (typeof createBottomAnswerStrip === 'function') {
        wrap.appendChild(createBottomAnswerStrip(answersList));
    }

    return wrap;
}

/**
 * Render 2: AI Storytelling Math Word Problems
 */
function renderAIMathStoryWorksheet(problems) {
    const wrap = document.createElement('div');
    wrap.className = 'ai-math-story-wrap';

    const desc = document.createElement('div');
    desc.className = 'sheet-instruction';
    desc.innerHTML = '<i class="fas fa-calculator"></i> 문제를 끝까지 잘 읽고, 알맞은 <b>풀이 식</b>과 <b>답</b>을 차례대로 구해 보세요.';
    wrap.appendChild(desc);

    const grid = document.createElement('div');
    grid.className = 'ai-math-story-grid';
    const answersList = [];

    (problems || []).slice(0, 6).forEach((item, idx) => {
        const qNum = idx + 1;
        answersList.push({ num: qNum, ans: `${item.ans} (${item.eq})` });

        const card = document.createElement('div');
        card.className = 'ai-math-story-card';
        card.innerHTML = `
            <div class="ai-ms-top">
                <span class="ai-q-num">${qNum}</span>
                <p class="ai-ms-question">${item.q}</p>
            </div>
            <div class="ai-ms-work-row">
                <div class="ai-ms-field is-eq">
                    <span class="ms-badge">식</span>
                    <div class="ms-line"><span class="inline-answer-val">${item.eq}</span></div>
                </div>
                <div class="ai-ms-field is-ans">
                    <span class="ms-badge ans-badge">답</span>
                    <div class="ms-line"><span class="inline-answer-val">${item.ans}</span></div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    wrap.appendChild(grid);

    if (typeof createBottomAnswerStrip === 'function') {
        wrap.appendChild(createBottomAnswerStrip(answersList));
    }

    return wrap;
}

/**
 * Render 3: AI Theme English Worksheet (supports 4-line note practice OR vocab test)
 */
function renderAIEnglishThemeWorksheet(wordsList) {
    const viewType = document.getElementById('ai-eng-view-type')?.value || 'practice';
    if (viewType === 'quiz_kor_to_eng' || viewType === 'quiz_eng_to_kor') {
        if (typeof createEnglishVocabQuiz === 'function') {
            return createEnglishVocabQuiz(wordsList, viewType);
        }
    } else if (viewType === 'quiz_scramble') {
        if (typeof createEnglishScrambleQuiz === 'function') {
            return createEnglishScrambleQuiz(wordsList);
        }
    }

    const container = document.createElement('div');
    container.className = 'english-container';

    (wordsList || []).slice(0, 8).forEach(item => {
        const card = document.createElement('div');
        card.className = 'english-card';
        card.innerHTML = `
            <div class="english-card-header">
                <span class="english-card-word">${item.word}</span>
                <span class="english-card-meaning">${item.meaning}</span>
            </div>
            <div class="english-card-body">
                <div class="english-card-sentence" style="font-size: 0.9em; color: #64748b; margin-bottom: 8px; font-style: italic;">
                    ${item.sentence || ''}
                </div>
                <div class="english-card-practice-row"></div>
            </div>
        `;
        container.appendChild(card);
    });

    return container;
}

/**
 * Trigger Gemini API generation for the active AI Worksheet
 */
async function generateAIWorksheetNow() {
    const subType = typeof currentSubCategory !== 'undefined' ? currentSubCategory : 'reading';
    const ageLevel = document.getElementById('ai-age-select')?.value || '초등 2학년 (9세)';
    const topicInput = document.getElementById('ai-topic-input')?.value?.trim() || '공룡과 우주 탐험';
    const btn = document.getElementById('btn-generate-ai-sheet');
    const statusBox = document.getElementById('ai-gen-status');

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> AI가 학습지 만드는 중...';
    }
    if (statusBox) {
        statusBox.style.display = 'block';
        statusBox.style.color = '#4f46e5';
        statusBox.innerText = '✨ Gemini AI가 맞춤 문제를 생성하고 있습니다 (약 2~4초)...';
    }

    try {
        if (subType === 'reading') {
            const prompt = `
대상 연령: ${ageLevel}
주제/소재: ${topicInput}

위 대상 연령의 아이가 흥미롭게 읽을 수 있는 교육적이고 따뜻한 짧은 이야기(4~6문장, 공백 포함 220~300자 내외)와 어려운 어휘 2개, 독해 문제 4개(객관식 4지선다 3문항 + 단답 서술형 1문항)를 JSON 형식으로 작성해 줘.
반드시 아래 JSON 스키마를 지켜줘:
{
  "title": "이야기 제목",
  "passage": "본문 내용...",
  "vocabulary": [
    {"word": "어휘1", "meaning": "초등학생 눈높이 뜻풀이"},
    {"word": "어휘2", "meaning": "초등학생 눈높이 뜻풀이"}
  ],
  "questions": [
    {"q": "문제1 질문", "options": ["① 보기1", "② 보기2", "③ 보기3", "④ 보기4"], "ans": "① 보기1"},
    {"q": "문제2 질문", "options": ["① 보기1", "② 보기2", "③ 보기3", "④ 보기4"], "ans": "② 보기2"},
    {"q": "문제3 질문", "options": ["① 보기1", "② 보기2", "③ 보기3", "④ 보기4"], "ans": "③ 보기3"},
    {"q": "[서술형] 문제4 질문", "options": [], "ans": "정답 단어"}
  ]
}`;
            const result = await callGeminiJSON(prompt);
            if (result && result.passage && Array.isArray(result.questions)) {
                AI_WORKSHEET_CACHE.reading = result;
            }
        } else if (subType === 'math_story') {
            const prompt = `
대상 연령 및 수준: ${ageLevel}
주제 및 등장인물/소재: ${topicInput}

위 소재와 연령 수준에 딱 맞는 재미있는 스토리텔링 서술형 수학 문장제 문제 6개를 JSON 배열로 만들어 줘.
각 문제는 2~3문장으로 이해하기 쉽게 작성하고, 풀이 식(eq)과 단위가 포함된 답(ans)을 포함해 줘.
반드시 아래 JSON 배열 스키마로만 응답해:
[
  {"q": "서술형 문제 1...", "eq": "12 + 8 = 20", "ans": "20개"},
  {"q": "서술형 문제 2...", "eq": "25 - 7 = 18", "ans": "18마리"}
]`;
            const result = await callGeminiJSON(prompt);
            if (Array.isArray(result) && result.length > 0) {
                AI_WORKSHEET_CACHE.math_story = result;
            }
        } else if (subType === 'eng_theme') {
            const prompt = `
대상 연령 및 수준: ${ageLevel}
영단어 테마/주제: ${topicInput}

위 주제와 관련된 필수 영어 단어 12개를 선정하여 영어 단어(word), 한국어 뜻(meaning), 아이들이 이해하기 쉬운 짧은 영어 예문(sentence)을 JSON 배열로 만들어 줘.
반드시 아래 JSON 배열 스키마로만 응답해:
[
  {"word": "apple", "meaning": "사과", "sentence": "I eat a red apple."}
]`;
            const result = await callGeminiJSON(prompt);
            if (Array.isArray(result) && result.length > 0) {
                AI_WORKSHEET_CACHE.eng_theme = result;
            }
        } else if (subType === 'dictation') {
            const prompt = `
대상 연령 및 수준: ${ageLevel}
주제 또는 연습할 맞춤법/받침: ${topicInput}

초등 10칸 깍두기 공책에 따라 쓰기 좋은 바르고 예쁜 한국어 문장 3개를 JSON 배열(문자열 배열)로 만들어 줘. 각 문장은 15자~20자 내외로 작성해 줘.
예시: ["첫 번째 문장입니다.", "두 번째 문장입니다.", "세 번째 문장입니다."]`;
            const result = await callGeminiJSON(prompt);
            if (Array.isArray(result) && result.length > 0) {
                AI_WORKSHEET_CACHE.dictation = result;
            }
        }

        if (typeof refreshContent === 'function') {
            refreshContent();
        }
        if (statusBox) {
            statusBox.style.color = '#059669';
            statusBox.innerText = '✅ AI 맞춤 학습지가 성공적으로 생성되었습니다!';
        }
        if (typeof showSettingsToast === 'function') {
            showSettingsToast('✨ Gemini AI가 새로운 맞춤 학습지를 완성했습니다!');
        }
    } catch (err) {
        if (statusBox) {
            statusBox.style.color = '#dc2626';
            statusBox.innerHTML = `⚠️ 생성 실패: ${err.message}<br><span style="font-size:0.75rem; color:#64748b;">상단 [설정]에서 유효한 Google AI Studio Gemini API 키(AIza...)인지 확인해 주세요.</span>`;
        }
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-magic"></i> ✨ AI로 새 학습지 생성';
        }
    }
}

/**
 * Helper for Custom Text sidebar: Generate 3 Korean sentences on any topic using Gemini
 */
async function generateCustomTextWithAI() {
    const promptInput = document.getElementById('custom-ai-topic');
    const topic = promptInput?.value?.trim() || '봄날의 자연과 바른 생활 습관';
    const btn = document.getElementById('btn-custom-ai-gen');
    const textArea = document.getElementById('custom-input-text');

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 생성 중...';
    }

    try {
        const isWordMode = (typeof currentSubCategory !== 'undefined' && currentSubCategory === 'word');
        const prompt = isWordMode
            ? `주제 "${topic}"에 어울리는 초등학생 한글 받아쓰기·글씨 연습용 핵심 낱말 6개를 문자열 JSON 배열로만 응답해줘. 예: ["무지개", "도서관", "해바라기", "우주선", "감자탕", "코끼리"]`
            : `주제 "${topic}"에 어울리는 초등학생 10칸 깍두기 글씨 연습용 바르고 예쁜 한국어 문장 2개를 문자열 JSON 배열로만 응답해줘. 각 문장은 16~20자 내외로 해줘. 예: ["문장1", "문장2"]`;

        const arr = await callGeminiJSON(prompt);
        if (Array.isArray(arr) && arr.length > 0 && textArea) {
            textArea.value = arr.join('\n');
            if (typeof refreshContent === 'function') refreshContent();
            if (typeof showSettingsToast === 'function') {
                showSettingsToast('✨ AI가 맞춤 문장을 생성하여 적용했습니다!');
            }
        }
    } catch (err) {
        alert('Gemini AI 호출 오류: ' + err.message + '\n\n상단 [설정]에서 Gemini API 키를 확인해 주세요.');
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-magic"></i> AI 생성';
        }
    }
}
