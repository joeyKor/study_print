/**
 * English Word Worksheet & Quiz Generator
 * Modes:
 * - 'practice': 8 words + meaning + sentence + 4-line note (Default)
 * - 'quiz_kor_to_eng': 16 items, Korean meaning given -> Write English word
 * - 'quiz_eng_to_kor': 16 items, English word given -> Write Korean meaning
 * - 'quiz_scramble': 14 items, Scrambled letters + meaning -> Write unscrambled English word
 * - 'quiz_sentence': 10 items, Example sentence with blank + Word Bank -> Fill in the blank
 */

function createEnglishSection(subType) {
    const mode = document.getElementById('english-mode-select')?.value || 'practice';
    const answerMode = document.getElementById('english-answer-select')?.value || 'none';

    if (typeof applyAnswerDisplayClass === 'function') {
        applyAnswerDisplayClass(answerMode);
    }

    // Map subType to Data dynamically
    let baseData = [];
    const varName = 'ENGLISH_' + (subType || 'junior145').toUpperCase() + '_DATA';
    if (typeof window !== 'undefined' && window[varName]) {
        baseData = window[varName];
    } else if (typeof ENGLISH_JUNIOR145_DATA !== 'undefined') {
        baseData = ENGLISH_JUNIOR145_DATA;
    } else if (typeof ENGLISH_JUNIOR128_DATA !== 'undefined') {
        baseData = ENGLISH_JUNIOR128_DATA;
    } else if (typeof ENGLISH_JUNIOR126_DATA !== 'undefined') {
        baseData = ENGLISH_JUNIOR126_DATA;
    }

    if (mode === 'quiz_kor_to_eng' || mode === 'quiz_eng_to_kor') {
        return createEnglishVocabQuiz(baseData, mode);
    } else if (mode === 'quiz_scramble') {
        return createEnglishScrambleQuiz(baseData);
    } else if (mode === 'quiz_sentence') {
        return createEnglishSentenceQuiz(baseData);
    }

    // Default: Practice Mode (8 words)
    const container = document.createElement('div');
    container.className = 'english-container';

    const count = 8;
    const words = [...baseData].sort(() => 0.5 - Math.random()).slice(0, count);

    words.forEach(item => {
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
 * 16-Question Vocabulary Test (Korean -> English OR English -> Korean)
 */
function createEnglishVocabQuiz(baseData, mode) {
    const isKorToEng = (mode === 'quiz_kor_to_eng');
    const count = 16;
    const words = [...baseData].sort(() => 0.5 - Math.random()).slice(0, count);
    const answersList = [];

    const wrap = document.createElement('div');
    wrap.className = 'english-quiz-wrap';

    const desc = document.createElement('div');
    desc.className = 'sheet-instruction';
    desc.innerHTML = isKorToEng
        ? '<i class="fas fa-pen"></i> 우리말 뜻을 보고 알맞은 <b>영어 단어(숙어)</b>를 빈칸에 써 보세요.'
        : '<i class="fas fa-book-open"></i> 영어 단어를 보고 알맞은 <b>우리말 뜻</b>을 빈칸에 써 보세요.';
    wrap.appendChild(desc);

    const grid = document.createElement('div');
    grid.className = 'eng-quiz-grid-2col';

    words.forEach((item, idx) => {
        const qNum = idx + 1;
        const promptText = isKorToEng ? item.meaning : item.word;
        const answerText = isKorToEng ? item.word : item.meaning;
        answersList.push({ num: qNum, ans: answerText });

        const row = document.createElement('div');
        row.className = 'eng-quiz-card';
        row.innerHTML = `
            <div class="eng-quiz-num">${qNum}</div>
            <div class="eng-quiz-prompt ${isKorToEng ? 'is-kor' : 'is-eng'}">${promptText}</div>
            <div class="eng-quiz-answer-line">
                <span class="inline-answer-val">${answerText}</span>
            </div>
        `;
        grid.appendChild(row);
    });

    wrap.appendChild(grid);

    if (typeof createBottomAnswerStrip === 'function') {
        wrap.appendChild(createBottomAnswerStrip(answersList));
    }

    return wrap;
}

/**
 * 14-Question Letter Unscramble & Blank Spelling Quiz
 */
function createEnglishScrambleQuiz(baseData) {
    // Prefer single words or clean phrases up to 14 chars
    const candidates = baseData.filter(d => d.word && d.word.length >= 3 && d.word.length <= 14);
    const pool = candidates.length >= 14 ? candidates : baseData;
    const words = [...pool].sort(() => 0.5 - Math.random()).slice(0, 14);
    const answersList = [];

    const wrap = document.createElement('div');
    wrap.className = 'english-quiz-wrap';

    const desc = document.createElement('div');
    desc.className = 'sheet-instruction';
    desc.innerHTML = '<i class="fas fa-puzzle-piece"></i> 우리말 뜻과 섞여 있는 알파벳 힌트를 보고 바른 <b>영단어</b>를 완성해 보세요.';
    wrap.appendChild(desc);

    const grid = document.createElement('div');
    grid.className = 'eng-quiz-grid-2col';

    words.forEach((item, idx) => {
        const qNum = idx + 1;
        const scrambled = scrambleWordHint(item.word);
        answersList.push({ num: qNum, ans: item.word });

        const card = document.createElement('div');
        card.className = 'eng-scramble-card';
        card.innerHTML = `
            <div class="eng-scramble-top">
                <span class="eng-quiz-num">${qNum}</span>
                <span class="eng-scramble-meaning">${item.meaning}</span>
                <span class="eng-scramble-hint">[ ${scrambled} ]</span>
            </div>
            <div class="eng-scramble-bottom">
                <span class="eng-scramble-arrow"><i class="fas fa-arrow-right"></i></span>
                <div class="eng-quiz-answer-line">
                    <span class="inline-answer-val">${item.word}</span>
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
 * Scrambles letters of each word chunk while keeping spaces intact
 */
function scrambleWordHint(word) {
    return word.split(' ').map(chunk => {
        if (chunk.length <= 2) return chunk;
        const arr = chunk.split('');
        for (let attempt = 0; attempt < 10; attempt++) {
            arr.sort(() => 0.5 - Math.random());
            if (arr.join('') !== chunk) break;
        }
        return arr.join(' ');
    }).join('  /  ');
}

/**
 * 10-Question Sentence Cloze (Fill-in-the-blank) Quiz with Word Bank
 */
function createEnglishSentenceQuiz(baseData) {
    const withSentences = baseData.filter(d => d.sentence && d.word);
    const words = [...withSentences].sort(() => 0.5 - Math.random()).slice(0, 10);
    const answersList = [];

    const wrap = document.createElement('div');
    wrap.className = 'english-quiz-wrap';

    const desc = document.createElement('div');
    desc.className = 'sheet-instruction';
    desc.innerHTML = '<i class="fas fa-comment-dots"></i> 아래 <b>보기의 영단어(Word Bank)</b> 중 알맞은 단어를 골라 예문의 빈칸을 채워 보세요.';
    wrap.appendChild(desc);

    // Word Bank Box (shuffled)
    const bankWords = [...words].map(w => w.word).sort(() => 0.5 - Math.random());
    const bankBox = document.createElement('div');
    bankBox.className = 'eng-word-bank';
    bankBox.innerHTML = `
        <div class="word-bank-label"><i class="fas fa-list"></i> 보기 (Word Bank)</div>
        <div class="word-bank-items">
            ${bankWords.map(w => `<span class="word-bank-pill">${w}</span>`).join('')}
        </div>
    `;
    wrap.appendChild(bankBox);

    const list = document.createElement('div');
    list.className = 'eng-sentence-quiz-list';

    words.forEach((item, idx) => {
        const qNum = idx + 1;
        answersList.push({ num: qNum, ans: item.word });

        const blankedSentence = maskWordInSentence(item.sentence, item.word);

        const row = document.createElement('div');
        row.className = 'eng-sentence-quiz-item';
        row.innerHTML = `
            <div class="eng-quiz-num">${qNum}</div>
            <div class="eng-sentence-content">
                <div class="eng-sentence-line">${blankedSentence}</div>
                <div class="eng-sentence-hint">뜻 힌트: <b>${item.meaning}</b></div>
            </div>
        `;
        list.appendChild(row);
    });

    wrap.appendChild(list);

    if (typeof createBottomAnswerStrip === 'function') {
        wrap.appendChild(createBottomAnswerStrip(answersList));
    }

    return wrap;
}

/**
 * Replaces target word/phrase inside example sentence with an answer blank
 */
function maskWordInSentence(sentence, targetWord) {
    if (!sentence) return `<span class="eng-inline-blank"><span class="inline-answer-val">${targetWord}</span></span>`;
    // Escape regex special characters
    const cleanTarget = targetWord.replace(/^be\s+/i, '').trim();
    const escaped = cleanTarget.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped + '[a-z]*', 'i');

    const blankSpan = `<span class="eng-inline-blank"><span class="inline-answer-val">${targetWord}</span></span>`;
    if (regex.test(sentence)) {
        return sentence.replace(regex, blankSpan);
    }
    return `${sentence} ( <span class="eng-inline-blank"><span class="inline-answer-val">${targetWord}</span></span> )`;
}
