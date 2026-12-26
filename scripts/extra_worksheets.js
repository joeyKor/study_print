/**
 * Extra Standalone Printable Worksheet Generators:
 *   1. puzzle     : 퍼즐 전용 워크시트 (켄켄 · 4×4/6×6 스도쿠 · 피라미드 · 비밀 번호 · 그림 방정식)
 *   2. formula    : 과학·수학 공식 탐구 전용 (48종 공식 DB 재사용 + 정답 QR)
 *   3. wordsearch : 워드 서치 (숨은 영단어 찾기, ENGLISH_JUNIOR123~145 활용)
 */

(function() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    // =========================================================================
    // 1. 퍼즐 전용 워크시트 (Puzzle Pack: 4 puzzles per A4 sheet)
    // =========================================================================
    function buildSudokuData(size = 4, isHard = false) {
        let grid;
        if (size === 4) {
            grid = [
                [1, 2, 3, 4],
                [3, 4, 1, 2],
                [2, 1, 4, 3],
                [4, 3, 2, 1]
            ];
            // Swap row pairs & col pairs within bands, then swap bands
            if (Math.random() < 0.5) [grid[0], grid[1]] = [grid[1], grid[0]];
            if (Math.random() < 0.5) [grid[2], grid[3]] = [grid[3], grid[2]];
            if (Math.random() < 0.5) [grid[0], grid[2]] = [grid[2], grid[0]], [grid[1], grid[3]] = [grid[3], grid[1]];
            if (Math.random() < 0.5) grid = grid.map(r => [r[1], r[0], r[2], r[3]]);
            if (Math.random() < 0.5) grid = grid.map(r => [r[0], r[1], r[3], r[2]]);
            if (Math.random() < 0.5) grid = grid.map(r => [r[2], r[3], r[0], r[1]]);
        } else {
            grid = [
                [1, 2, 3, 4, 5, 6],
                [4, 5, 6, 1, 2, 3],
                [2, 3, 1, 5, 6, 4],
                [5, 6, 4, 2, 3, 1],
                [3, 1, 2, 6, 4, 5],
                [6, 4, 5, 3, 1, 2]
            ];
            if (Math.random() < 0.5) [grid[0], grid[1]] = [grid[1], grid[0]];
            if (Math.random() < 0.5) [grid[2], grid[3]] = [grid[3], grid[2]];
            if (Math.random() < 0.5) [grid[4], grid[5]] = [grid[5], grid[4]];
        }
        // Relabel digits randomly
        const perm = Array.from({ length: size }, (_, i) => i + 1).sort(() => 0.5 - Math.random());
        grid = grid.map(r => r.map(v => perm[v - 1]));

        const total = size * size;
        const hideCount = size === 4 ? (isHard ? 8 : 6) : (isHard ? 18 : 14);
        const hideSet = new Set(
            Array.from({ length: total }, (_, i) => i)
                .sort(() => 0.5 - Math.random())
                .slice(0, hideCount)
        );
        return { size, grid, hideSet };
    }

    function renderMiniSudokuCard(idx, size, isHard) {
        const { grid, hideSet } = buildSudokuData(size, isHard);
        const boxRows = 2;
        const boxCols = size === 4 ? 2 : 3;
        let cells = '';
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                const flat = r * size + c;
                const blank = hideSet.has(flat);
                const bt = (r % boxRows === 0) ? 'sb-t' : '';
                const bb = (r === size - 1) ? 'sb-b' : '';
                const bl = (c % boxCols === 0) ? 'sb-l' : '';
                const br = (c === size - 1) ? 'sb-r' : '';
                cells += `<div class="sudoku-cell ${bt} ${bb} ${bl} ${br} ${blank ? 'blank' : ''}">${blank ? '' : grid[r][c]}</div>`;
            }
        }
        const el = document.createElement('div');
        el.className = 'puzzle-pack-card';
        el.innerHTML = `
            <div class="pp-card-head">
                <span class="daily-math-qbadge">${idx}</span>
                <span class="bm-puzzle-badge magic">🔢 ${size}×${size} 스도쿠</span>
                <span class="pp-sub">가로·세로·굵은 네모에 1~${size} 한 번씩</span>
            </div>
            <div class="pp-card-body">
                <div class="sudoku-grid s${size}">${cells}</div>
            </div>
            <div class="pp-ans-line no-print"><b>정답:</b> ${grid.map(r => `[${r.join(',')}]`).join(' / ')}</div>
        `;
        return {
            el,
            label: `${idx}번 · ${size}×${size} 스도쿠`,
            answer: grid.map(r => `[${r.join(',')}]`).join(' / ')
        };
    }

    function renderSingleRotatingPuzzleCard(idx, puzzleKey, isElem3) {
        const built = typeof buildRotatingBrainMath2Element === 'function'
            ? buildRotatingBrainMath2Element(puzzleKey, isElem3)
            : null;
        if (!built) return renderMiniSudokuCard(idx, isElem3 ? 6 : 4, isElem3);

        // Replace badge number with idx
        const qbadge = built.querySelector('.daily-math-qbadge');
        if (qbadge) qbadge.textContent = String(idx);

        const el = document.createElement('div');
        el.className = 'puzzle-pack-card';
        el.appendChild(built);

        const ansDiv = document.createElement('div');
        ansDiv.className = 'pp-ans-line no-print';
        ansDiv.innerHTML = `<b>정답:</b> ${built._answerText || ''}`;
        el.appendChild(ansDiv);

        return {
            el,
            label: `${idx}번 · ${(built._answerLabel || '').replace(/^\d+번\s*·\s*/, '')}`,
            answer: built._answerText || ''
        };
    }

    window.createPuzzleSheetSection = function(container) {
        container.innerHTML = '';
        const mode = document.getElementById('puzzle-type-select')?.value || 'mixed';
        const diff = document.getElementById('puzzle-diff-select')?.value || 'elem3';
        const isElem3 = diff === 'elem3';

        const wrap = document.createElement('div');
        wrap.className = 'extra-sheet-wrap puzzle-pack-wrap';

        const header = document.createElement('div');
        header.className = 'elem3-sec-header';
        header.innerHTML = `
            <div style="display:flex; align-items:center; gap:7px; flex:1; min-width:0;">
                <i class="fas fa-puzzle-piece" style="color:#7c3aed;"></i>
                <span>오늘의 두뇌 퍼즐 도전 (${isElem3 ? '초등3 심화' : '초등2 기초'})</span>
            </div>
            <button type="button" class="elem3-ans-toggle-btn no-print" onclick="toggleExtraAnswers(this)">
                <i class="fas fa-eye"></i> 정답 보기
            </button>
        `;
        wrap.appendChild(header);

        const grid = document.createElement('div');
        grid.className = 'puzzle-pack-grid';

        const poolKeys = ['wed', 'sudoku', 'thu', 'sat', 'fri', 'sun'];
        const answers = [];

        for (let i = 1; i <= 4; i++) {
            let chosen = mode;
            if (mode === 'mixed') {
                chosen = poolKeys[(i - 1) % poolKeys.length];
                // Shuffle slightly on refresh
                if (i === 1) poolKeys.sort(() => 0.5 - Math.random());
                chosen = poolKeys[(i - 1) % poolKeys.length];
            }
            const res = (chosen === 'sudoku')
                ? renderMiniSudokuCard(i, isElem3 ? 6 : 4, isElem3)
                : renderSingleRotatingPuzzleCard(i, chosen, isElem3);
            grid.appendChild(res.el);
            answers.push([String(i), typeof compactQrAnswer === 'function' ? compactQrAnswer(res.answer) : res.answer]);
        }

        wrap.appendChild(grid);
        container.appendChild(wrap);

        // Attach QR code to bottom-right of A4 sheet
        const paper = document.getElementById('printable-area');
        if (paper && typeof attachWorksheetAnswerQR === 'function') {
            attachWorksheetAnswerQR(paper, {
                t: '두뇌 퍼즐 정답지',
                s: [['퍼즐 정답', answers]]
            });
        }
    };

    // =========================================================================
    // 2. 과학·수학 공식 탐구 전용 워크시트 (48종 공식 DB 재사용)
    // =========================================================================
    window.createFormulaSheetSection = function(container) {
        container.innerHTML = '';
        const count = parseInt(document.getElementById('formula-count-select')?.value || '4', 10);

        const wrap = document.createElement('div');
        wrap.className = 'extra-sheet-wrap formula-sheet-wrap';

        const header = document.createElement('div');
        header.className = 'elem3-sec-header';
        header.innerHTML = `
            <div style="display:flex; align-items:center; gap:7px; flex:1; min-width:0;">
                <i class="fas fa-flask" style="color:#0284c7;"></i>
                <span>과학·수학 공식 탐구 집중 연습 (${count}문제)</span>
                <span style="font-size:0.76rem; font-weight:600; color:#64748b;">(공식을 보고 식을 세워 답을 구해 보세요!)</span>
            </div>
            <button type="button" class="elem3-ans-toggle-btn no-print" onclick="toggleExtraAnswers(this)">
                <i class="fas fa-eye"></i> 정답 보기
            </button>
        `;
        wrap.appendChild(header);

        // Temporarily respect #sidebar-formula checkboxes by reading them directly
        const useP = document.getElementById('formula-sci-physics')?.checked ?? true;
        const useE = document.getElementById('formula-sci-electric')?.checked ?? true;
        const useEC = document.getElementById('formula-sci-earthchem')?.checked ?? true;
        const useM = document.getElementById('formula-sci-mathformula')?.checked ?? true;

        // Collect unique problems by calling generateElem3FormulaProblems repeatedly
        const chosen = [];
        const seenCats = new Set();
        const backupMap = [
            ['elem3-sci-physics', useP],
            ['elem3-sci-electric', useE],
            ['elem3-sci-earthchem', useEC],
            ['elem3-sci-mathformula', useM]
        ];
        const savedStates = backupMap.map(([id, val]) => {
            const el = document.getElementById(id);
            const prev = el ? el.checked : null;
            if (el) el.checked = val;
            return [el, prev];
        });

        let guard = 0;
        while (chosen.length < count && guard < 25) {
            guard++;
            const batch = (typeof generateElem3FormulaProblems === 'function')
                ? generateElem3FormulaProblems()
                : [];
            for (const item of batch) {
                if (!seenCats.has(item.cat) && chosen.length < count) {
                    seenCats.add(item.cat);
                    chosen.push(item);
                }
            }
        }
        // Restore original elem3 checkboxes
        savedStates.forEach(([el, prev]) => {
            if (el && prev !== null) el.checked = prev;
        });

        const list = document.createElement('div');
        list.className = 'elem3-sci-list formula-standalone-list';
        const qrItems = [];

        chosen.forEach((p, idx) => {
            const card = document.createElement('div');
            card.className = 'elem3-sci-card formula-standalone-card';
            card.innerHTML = `
                <div class="elem3-sci-top">
                    <span class="elem3-sci-num">${idx + 1}</span>
                    <span class="elem3-sci-cat ${p.badgeClass}">${p.cat}</span>
                    <span class="elem3-sci-formula"><i class="fas fa-lightbulb"></i> 공식: ${p.formula}</span>
                </div>
                <div class="elem3-sci-body">
                    <div class="elem3-sci-qwrap">
                        <div class="elem3-sci-question">${p.question}</div>
                        <div class="elem3-sci-answer-row formula-ans-space">
                            <span class="elem3-ans-label">식 &amp; 답:</span>
                            <span class="elem3-ans-line"></span>
                            ${p.unit ? `<span class="elem3-ans-unit">${p.unit}</span>` : ''}
                        </div>
                    </div>
                    ${p.svg ? `<div class="elem3-sci-diagram">${p.svg}</div>` : ''}
                </div>
                <div class="pp-ans-line no-print">
                    <i class="fas fa-check-circle"></i> <b>정답:</b> ${p.answer || ''}
                </div>
            `;
            list.appendChild(card);
            qrItems.push([`${idx + 1}`, typeof compactQrAnswer === 'function' ? compactQrAnswer(p.answer) : (p.answer || '')]);
        });

        wrap.appendChild(list);
        container.appendChild(wrap);

        const paper = document.getElementById('printable-area');
        if (paper && typeof attachWorksheetAnswerQR === 'function') {
            attachWorksheetAnswerQR(paper, {
                t: '과학·수학 공식 정답지',
                s: [['공식 탐구 정답', qrItems]]
            });
        }
    };

    // =========================================================================
    // 3. 워드 서치 (숨은 영단어 찾기, ENGLISH_JUNIOR123~145 활용)
    // =========================================================================
    function buildWordSearchGrid(words, gridSize, allowDiag) {
        const board = Array.from({ length: gridSize }, () => Array(gridSize).fill(''));
        const answerCells = new Set();
        const placed = [];

        const dirs = allowDiag
            ? [[0, 1], [1, 0], [1, 1], [-1, 1]]
            : [[0, 1], [1, 0]];

        const sorted = [...words].sort((a, b) => b.clean.length - a.clean.length);

        for (const item of sorted) {
            const w = item.clean;
            if (w.length > gridSize) continue;
            let didPlace = false;
            for (let attempt = 0; attempt < 150 && !didPlace; attempt++) {
                const [dr, dc] = pick(dirs);
                const r = Math.floor(Math.random() * gridSize);
                const c = Math.floor(Math.random() * gridSize);
                const endR = r + dr * (w.length - 1);
                const endC = c + dc * (w.length - 1);
                if (endR < 0 || endR >= gridSize || endC < 0 || endC >= gridSize) continue;

                let ok = true;
                for (let k = 0; k < w.length; k++) {
                    const ch = board[r + dr * k][c + dc * k];
                    if (ch !== '' && ch !== w[k]) {
                        ok = false;
                        break;
                    }
                }
                if (!ok) continue;

                for (let k = 0; k < w.length; k++) {
                    board[r + dr * k][c + dc * k] = w[k];
                    answerCells.add(`${r + dr * k}-${c + dc * k}`);
                }
                placed.push(item);
                didPlace = true;
            }
        }

        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        for (let r = 0; r < gridSize; r++) {
            for (let c = 0; c < gridSize; c++) {
                if (board[r][c] === '') {
                    board[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
                }
            }
        }
        return { board, placed, answerCells };
    }

    window.createWordSearchSection = function(container) {
        container.innerHTML = '';
        const gridSize = parseInt(document.getElementById('ws-size-select')?.value || '10', 10);
        const allowDiag = gridSize >= 12;
        const wordTarget = gridSize >= 12 ? 10 : 8;

        // Collect clean alphabetic words from ENGLISH_JUNIOR123~145
        let pool = [];
        for (let i = 123; i <= 145; i++) {
            const dataVar = window[`ENGLISH_JUNIOR${i}_DATA`];
            if (Array.isArray(dataVar)) {
                dataVar.forEach(entry => {
                    const clean = String(entry.word || '').toUpperCase().replace(/[^A-Z]/g, '');
                    if (clean.length >= 3 && clean.length <= Math.min(9, gridSize - 1)) {
                        pool.push({ word: entry.word, clean, meaning: entry.meaning || '' });
                    }
                });
            }
        }
        // Fallback sample words if no JS data loaded
        if (pool.length === 0) {
            pool = [
                { word: 'apple', clean: 'APPLE', meaning: '사과' },
                { word: 'happy', clean: 'HAPPY', meaning: '행복한' },
                { word: 'water', clean: 'WATER', meaning: '물' },
                { word: 'school', clean: 'SCHOOL', meaning: '학교' },
                { word: 'friend', clean: 'FRIEND', meaning: '친구' },
                { word: 'music', clean: 'MUSIC', meaning: '음악' },
                { word: 'cloud', clean: 'CLOUD', meaning: '구름' },
                { word: 'tiger', clean: 'TIGER', meaning: '호랑이' }
            ];
        }

        // Deduplicate by clean spelling & pick randomly
        const uniqMap = new Map();
        pool.sort(() => 0.5 - Math.random()).forEach(item => {
            if (!uniqMap.has(item.clean) && uniqMap.size < wordTarget) {
                uniqMap.set(item.clean, item);
            }
        });
        const chosenWords = [...uniqMap.values()];
        const { board, placed, answerCells } = buildWordSearchGrid(chosenWords, gridSize, allowDiag);

        const wrap = document.createElement('div');
        wrap.className = 'extra-sheet-wrap wordsearch-wrap';

        const header = document.createElement('div');
        header.className = 'elem3-sec-header';
        header.innerHTML = `
            <div style="display:flex; align-items:center; gap:7px; flex:1; min-width:0;">
                <i class="fas fa-search" style="color:#10b981;"></i>
                <span>숨은 영단어 찾기 (${gridSize}×${gridSize} · ${allowDiag ? '가로/세로/대각선' : '가로/세로'})</span>
            </div>
            <button type="button" class="elem3-ans-toggle-btn no-print" onclick="toggleExtraAnswers(this)">
                <i class="fas fa-eye"></i> 정답 위치 보기
            </button>
        `;
        wrap.appendChild(header);

        const gridEl = document.createElement('div');
        gridEl.className = `ws-board ws-size-${gridSize}`;
        gridEl.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;

        for (let r = 0; r < gridSize; r++) {
            for (let c = 0; c < gridSize; c++) {
                const cell = document.createElement('div');
                cell.className = 'ws-cell';
                if (answerCells.has(`${r}-${c}`)) cell.classList.add('is-word-cell');
                cell.textContent = board[r][c];
                gridEl.appendChild(cell);
            }
        }
        wrap.appendChild(gridEl);

        const wordListTitle = document.createElement('div');
        wordListTitle.className = 'ws-list-title';
        wordListTitle.innerHTML = `<i class="fas fa-check-square" style="color:#10b981;"></i> 찾아야 할 단어 (${placed.length}개)`;
        wrap.appendChild(wordListTitle);

        const listEl = document.createElement('div');
        listEl.className = 'ws-word-list';
        placed.forEach(item => {
            const chip = document.createElement('div');
            chip.className = 'ws-word-chip';
            chip.innerHTML = `<span class="ws-check-box"></span> <b>${item.clean}</b> <span class="ws-word-ko">${item.meaning}</span>`;
            listEl.appendChild(chip);
        });
        wrap.appendChild(listEl);

        container.appendChild(wrap);
    };

    window.toggleExtraAnswers = function(btn) {
        const wrap = btn.closest('.extra-sheet-wrap');
        if (!wrap) return;
        const isShown = wrap.classList.toggle('show-answers');
        btn.innerHTML = isShown
            ? '<i class="fas fa-eye-slash"></i> 정답 숨기기'
            : '<i class="fas fa-eye"></i> 정답 보기';
    };
})();
