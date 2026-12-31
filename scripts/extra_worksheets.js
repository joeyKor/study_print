/**
 * Extra Standalone Printable Worksheet Generators:
 *   1. puzzle     : 퍼즐 전용 워크시트 (켄켄 · 4×4/6×6 스도쿠 · 피라미드 · 비밀 번호 · 그림 방정식)
 *   2. formula    : 과학·수학 공식 탐구 전용 (초등·중등·고등 119종 + 정답 QR)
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
        const boxCols = size / 2; // boxes are 2 rows × (size / 2) cols
        const countSolutions = (g) => {
            // Branch on the emptiest-choice cell; stop as soon as a 2nd solution appears
            let best = null;
            for (let r = 0; r < size; r++) {
                for (let c = 0; c < size; c++) {
                    if (g[r][c]) continue;
                    const options = [];
                    for (let v = 1; v <= size; v++) {
                        let ok = true;
                        for (let k = 0; k < size && ok; k++) {
                            const br = r - (r % 2) + Math.floor(k / boxCols);
                            const bc = c - (c % boxCols) + (k % boxCols);
                            if (g[r][k] === v || g[k][c] === v || g[br][bc] === v) ok = false;
                        }
                        if (ok) options.push(v);
                    }
                    if (!best || options.length < best.options.length) best = { r, c, options };
                }
            }
            if (!best) return 1;
            let found = 0;
            for (const v of best.options) {
                g[best.r][best.c] = v;
                found += countSolutions(g);
                if (found > 1) break;
            }
            g[best.r][best.c] = 0;
            return found;
        };
        const hideCount = size === 4 ? (isHard ? 8 : 6) : (isHard ? 18 : 14);
        // Hide cells one by one, keeping a cell visible if hiding it would allow a second answer
        const hideSet = new Set();
        const puzzle = grid.map(r => [...r]);
        const order = Array.from({ length: total }, (_, i) => i).sort(() => 0.5 - Math.random());
        for (const idx of order) {
            if (hideSet.size >= hideCount) break;
            const r = Math.floor(idx / size), c = idx % size;
            puzzle[r][c] = 0;
            if (countSolutions(puzzle) === 1) hideSet.add(idx);
            else puzzle[r][c] = grid[r][c];
        }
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
    // 2. 과학·수학 공식 탐구 전용 워크시트 (2P 양면 인쇄 · 119종)
    // =========================================================================
    // showMode: 'show' (공식 보기) | 'blank' (공식을 직접 쓰는 빈칸) | 'hide' (숨기기)
    function buildFormulaCardEl(p, num, showMode) {
        const card = document.createElement('div');
        card.className = 'elem3-sci-card formula-standalone-card';
        // Names such as "운동량 (p=mv)" would give the formula away
        const cat = showMode === 'show' ? p.cat : p.cat.replace(/\s*\([^)]*=[^)]*\)/, '');
        const given = showMode !== 'show' && p.given ? ` <span class="formula-given">(${p.given})</span>` : '';
        const formulaChip = {
            show: `<span class="elem3-sci-formula"><i class="fas fa-lightbulb"></i> 공식: ${p.formula}</span>`,
            blank: '<span class="formula-write-in">공식: <i></i></span>',
            hide: ''
        }[showMode];
        card.innerHTML = `
            <div class="elem3-sci-top">
                <span class="elem3-sci-num">${num}</span>
                <span class="elem3-sci-cat ${p.badgeClass}">${cat}</span>
                ${formulaChip}
            </div>
            <div class="elem3-sci-body">
                <div class="elem3-sci-qwrap">
                    <div class="elem3-sci-question">${p.question}${given}</div>
                    <div class="formula-work-area">풀이</div>
                    <div class="elem3-sci-answer-row formula-ans-space">
                        <span class="elem3-ans-label">답:</span>
                        <span class="elem3-ans-line"></span>
                        ${p.unit ? `<span class="elem3-ans-unit">${p.unit}</span>` : ''}
                    </div>
                </div>
                ${p.svg ? `<div class="elem3-sci-diagram">${p.svg}</div>` : ''}
            </div>
            <div class="pp-ans-line no-print">
                <i class="fas fa-check-circle"></i> <b>정답:</b> ${p.answer || ''}
                ${showMode === 'show' ? '' : `<br><i class="fas fa-lightbulb"></i> <b>공식:</b> ${p.formula}`}
            </div>
        `;
        return card;
    }

    window.createFormulaSheetSection = function(container) {
        container.innerHTML = '';
        const oldPage2 = document.getElementById('printable-area-page2');
        if (oldPage2) oldPage2.remove();
        document.querySelectorAll('.ws-answer-qr-badge').forEach(el => el.remove());

        const count = parseInt(document.getElementById('formula-count-select')?.value || '8', 10);
        const level = document.getElementById('formula-level-select')?.value || 'all';
        const perPage = Math.ceil(count / 2);

        const showMode = document.getElementById('formula-show-select')?.value || 'show';
        const areas = ['physics', 'electric', 'earthchem', 'mathformula']
            .filter(area => document.getElementById(`formula-sci-${area}`)?.checked ?? true);
        const chosen = pickFormulaProblems(level, areas, count);

        const page1Items = chosen.slice(0, perPage);
        const page2Items = chosen.slice(perPage);
        const qr1 = [];
        const qr2 = [];

        // PAGE 1
        const wrap1 = document.createElement('div');
        wrap1.className = 'extra-sheet-wrap formula-sheet-wrap';
        const header1 = document.createElement('div');
        header1.className = 'elem3-sec-header';
        header1.innerHTML = `
            <div style="display:flex; align-items:center; gap:7px; flex:1; min-width:0;">
                <i class="fas fa-flask" style="color:#0284c7;"></i>
                <span>과학·수학 공식 탐구 (1/2 · 1~${page1Items.length}번)</span>
            </div>
            <button type="button" class="elem3-ans-toggle-btn no-print" onclick="toggleExtraAnswers(this)">
                <i class="fas fa-eye"></i> 정답 보기
            </button>
        `;
        wrap1.appendChild(header1);

        const list1 = document.createElement('div');
        list1.className = 'elem3-sci-list formula-standalone-list';
        page1Items.forEach((p, idx) => {
            const num = idx + 1;
            list1.appendChild(buildFormulaCardEl(p, num, showMode));
            qr1.push([`${num}`, typeof compactQrAnswer === 'function' ? compactQrAnswer(p.answer) : (p.answer || '')]);
        });
        wrap1.appendChild(list1);
        container.appendChild(wrap1);

        // PAGE 2
        const previewArea = document.querySelector('.preview-area');
        if (previewArea && page2Items.length > 0) {
            const page2Paper = document.createElement('div');
            page2Paper.className = 'paper formula-page-2';
            page2Paper.id = 'printable-area-page2';

            const wrap2 = document.createElement('div');
            wrap2.className = 'extra-sheet-wrap formula-sheet-wrap';
            const header2 = document.createElement('div');
            header2.className = 'elem3-sec-header';
            header2.innerHTML = `
                <div style="display:flex; align-items:center; gap:7px; flex:1; min-width:0;">
                    <i class="fas fa-flask" style="color:#0284c7;"></i>
                    <span>과학·수학 공식 탐구 (2/2 · ${perPage + 1}~${perPage + page2Items.length}번)</span>
                </div>
                <button type="button" class="elem3-ans-toggle-btn no-print" onclick="toggleExtraAnswers(this)">
                    <i class="fas fa-eye"></i> 정답 보기
                </button>
            `;
            wrap2.appendChild(header2);

            const list2 = document.createElement('div');
            list2.className = 'elem3-sci-list formula-standalone-list';
            page2Items.forEach((p, idx) => {
                const num = perPage + idx + 1;
                list2.appendChild(buildFormulaCardEl(p, num, showMode));
                qr2.push([`${num}`, typeof compactQrAnswer === 'function' ? compactQrAnswer(p.answer) : (p.answer || '')]);
            });
            wrap2.appendChild(list2);

            // Both Answer QR Codes at the bottom of Page 2: left (1P) & right (2P)
            if (typeof createQrBadgeElement === 'function') {
                const qrFooter = document.createElement('div');
                qrFooter.className = 'ws-qr-footer-row formula-qr-footer';
                qrFooter.appendChild(createQrBadgeElement({
                    t: '공식 탐구 정답지',
                    s: [['1P 공식 탐구', qr1]]
                }, '1P 정답 QR'));
                qrFooter.appendChild(createQrBadgeElement({
                    t: '공식 탐구 정답지',
                    s: [['2P 공식 탐구', qr2]]
                }, '2P 정답 QR'));
                wrap2.appendChild(qrFooter);
            }

            page2Paper.appendChild(wrap2);
            previewArea.appendChild(page2Paper);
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
