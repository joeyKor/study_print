/**
 * Math Worksheet Generator
 * Supports:
 * - Operations: add (+), sub (-), mul (×), div (÷), mixed, fraction
 * - Carry/Borrow Mode: 'all' | 'no_carry' | 'with_carry'
 * - Layouts: 'v9' (Vertical 3x3), 'v15' (Vertical 3x5), 'h20' (Horizontal 2x10), 'blank20' (Reverse Blank 2x10)
 * - Answer Key: Inline answer display & bottom mini answer key strip
 */

function createMathSection(op, lv) {
    const carryMode = document.getElementById('math-carry-select')?.value || 'all';
    const layoutMode = document.getElementById('math-layout-select')?.value || 'v9';
    const answerMode = document.getElementById('math-answer-select')?.value || 'none';

    const wrap = document.createElement('div');
    wrap.className = 'math-worksheet-wrap';

    // Apply current answer display mode class on body
    applyAnswerDisplayClass(answerMode);

    let count = 9;
    if (layoutMode === 'v15') count = 15;
    else if (layoutMode === 'h20' || layoutMode === 'blank20') count = 20;

    // For fraction, horizontal or 9-grid works best
    if (op === 'fraction' && (layoutMode === 'v9' || layoutMode === 'v15')) {
        count = layoutMode === 'v15' ? 12 : 9;
    }

    const opSymbols = { add: '+', sub: '-', mul: '×', div: '÷' };
    const answersList = [];

    const container = document.createElement('div');
    if (layoutMode === 'v9') {
        container.className = 'math-grid math-grid-v9';
    } else if (layoutMode === 'v15') {
        container.className = 'math-grid math-grid-v15';
    } else {
        container.className = 'math-grid-horizontal';
    }

    for (let i = 0; i < count; i++) {
        let currentOp = op;
        if (op === 'mixed') {
            const ops = ['add', 'sub', 'mul', 'div'];
            currentOp = ops[i % ops.length];
        }

        const item = document.createElement('div');
        const qNum = i + 1;

        if (op === 'fraction') {
            const denom = Math.floor(Math.random() * 7) + 3; // 3 ~ 9
            const isSub = (lv >= 2 && i % 2 === 1);
            let n1, n2, ansNum;

            if (!isSub) {
                n1 = Math.floor(Math.random() * (denom - 1)) + 1;
                n2 = Math.floor(Math.random() * (denom - n1)) + 1;
                ansNum = n1 + n2;
            } else {
                n1 = Math.floor(Math.random() * (denom - 2)) + 2;
                n2 = Math.floor(Math.random() * (n1 - 1)) + 1;
                ansNum = n1 - n2;
            }

            const fracOp = isSub ? '-' : '+';
            const ansText = `${ansNum}/${denom}`;
            answersList.push({ num: qNum, ans: ansText });

            item.className = 'math-item math-fraction-card';
            item.innerHTML = `
                <div class="math-q-badge">${qNum}</div>
                <div class="math-fraction-row">
                    <div class="frac-box">
                        <div class="frac-top">${n1}</div>
                        <div class="frac-bot">${denom}</div>
                    </div>
                    <span class="frac-op">${fracOp}</span>
                    <div class="frac-box">
                        <div class="frac-top">${n2}</div>
                        <div class="frac-bot">${denom}</div>
                    </div>
                    <span class="frac-eq">=</span>
                    <div class="frac-ans-box">
                        <span class="inline-answer-val">${ansNum}/${denom}</span>
                    </div>
                </div>
            `;
            container.appendChild(item);
            continue;
        }

        // Generate num1, num2, result according to currentOp, lv, carryMode
        const prob = generateMathPair(currentOp, lv, carryMode);
        const { num1, num2, result, remainder } = prob;
        const sym = opSymbols[currentOp];

        let ansDisplay = remainder ? `${result}···${remainder}` : `${result}`;

        if (layoutMode === 'h20' || layoutMode === 'blank20') {
            item.className = 'math-h-card';
            let exprHTML = '';

            if (layoutMode === 'blank20' && !remainder) {
                // Randomly blank out num1 (type 1), num2 (type 2), or result (type 3, 20% chance)
                const bType = (i % 3 === 0) ? 1 : 2;
                if (bType === 1) {
                    ansDisplay = `${num1}`;
                    exprHTML = `
                        <span class="math-blank-box"><span class="inline-answer-val">${num1}</span></span>
                        <span class="h-op">${sym}</span>
                        <span class="h-num">${num2}</span>
                        <span class="h-eq">=</span>
                        <span class="h-num">${result}</span>
                    `;
                } else {
                    ansDisplay = `${num2}`;
                    exprHTML = `
                        <span class="h-num">${num1}</span>
                        <span class="h-op">${sym}</span>
                        <span class="math-blank-box"><span class="inline-answer-val">${num2}</span></span>
                        <span class="h-eq">=</span>
                        <span class="h-num">${result}</span>
                    `;
                }
            } else {
                exprHTML = `
                    <span class="h-num">${num1}</span>
                    <span class="h-op">${sym}</span>
                    <span class="h-num">${num2}</span>
                    <span class="h-eq">=</span>
                    <span class="math-h-ans-line"><span class="inline-answer-val">${ansDisplay}</span></span>
                `;
            }

            item.innerHTML = `
                <span class="math-h-qnum">${qNum}.</span>
                <div class="math-h-expr">${exprHTML}</div>
            `;
        } else {
            // Vertical Layout (v9 or v15)
            item.className = 'math-item';
            if (currentOp === 'div' && lv > 1) {
                item.innerHTML = `
                    <div class="math-q-badge">${qNum}</div>
                    <div style="font-size: 1.55rem; margin-top: 14px; text-align: left; width: 100%; font-weight: 700;">
                        ${num1} ÷ ${num2} =
                    </div>
                    <div class="math-answer-space"><span class="inline-answer-val">${ansDisplay}</span></div>
                `;
            } else {
                item.innerHTML = `
                    <div class="math-q-badge">${qNum}</div>
                    <div>${num1}</div>
                    <div><span class="op">${sym}</span>${num2}</div>
                    <div class="math-line"></div>
                    <div class="math-answer-space"><span class="inline-answer-val">${ansDisplay}</span></div>
                `;
            }
        }

        answersList.push({ num: qNum, ans: ansDisplay });
        container.appendChild(item);
    }

    wrap.appendChild(container);

    // Bottom Mini Answer Key Strip
    const answerStrip = createBottomAnswerStrip(answersList);
    wrap.appendChild(answerStrip);

    return wrap;
}

/**
 * Generates a pair of numbers respecting level and carry/borrow rules
 */
function generateMathPair(op, lv, carryMode) {
    let num1 = 1, num2 = 1, result = 2, remainder = 0;

    if (op === 'add' || op === 'sub') {
        for (let attempt = 0; attempt < 60; attempt++) {
            if (lv === 1) {
                num1 = Math.floor(Math.random() * 9) + 1;
                num2 = Math.floor(Math.random() * 9) + 1;
                if (op === 'sub' && carryMode === 'with_carry') {
                    // For Lv1 subtraction with borrow, use 11~18 - 2~9
                    num1 = Math.floor(Math.random() * 8) + 11;
                    num2 = Math.floor(Math.random() * 8) + 2;
                }
            } else if (lv === 2) {
                num1 = Math.floor(Math.random() * 89) + 10;
                num2 = Math.floor(Math.random() * 89) + 10;
            } else {
                num1 = Math.floor(Math.random() * 899) + 100;
                num2 = Math.floor(Math.random() * 899) + 100;
            }

            if (op === 'sub' && num1 < num2) {
                [num1, num2] = [num2, num1];
            }
            if (op === 'sub' && num1 === num2 && lv === 1) {
                num1 += 1;
            }

            const hasCarry = checkCarryOrBorrow(num1, num2, op);
            if (carryMode === 'no_carry' && !hasCarry) break;
            if (carryMode === 'with_carry' && hasCarry) break;
            if (carryMode === 'all') break;
        }
        result = op === 'add' ? (num1 + num2) : (num1 - num2);
    } else if (op === 'mul') {
        if (lv === 1) {
            num1 = Math.floor(Math.random() * 8) + 2;
            num2 = Math.floor(Math.random() * 8) + 2;
        } else if (lv === 2) {
            for (let attempt = 0; attempt < 40; attempt++) {
                num1 = Math.floor(Math.random() * 89) + 10;
                num2 = Math.floor(Math.random() * 8) + 2;
                const onesCarry = (num1 % 10) * num2 >= 10;
                if (carryMode === 'no_carry' && !onesCarry) break;
                if (carryMode === 'with_carry' && onesCarry) break;
                if (carryMode === 'all') break;
            }
        } else {
            num1 = Math.floor(Math.random() * 89) + 10;
            num2 = Math.floor(Math.random() * 89) + 10;
        }
        result = num1 * num2;
    } else if (op === 'div') {
        if (lv === 1) {
            num2 = Math.floor(Math.random() * 8) + 2;
            result = Math.floor(Math.random() * 8) + 2;
            num1 = num2 * result;
        } else if (lv === 2) {
            num2 = Math.floor(Math.random() * 8) + 2;
            if (carryMode === 'no_carry') {
                // Exact division without remainder
                result = Math.floor(Math.random() * 11) + 4;
                num1 = num2 * result;
            } else {
                num1 = Math.floor(Math.random() * 80) + 15;
                result = Math.floor(num1 / num2);
                remainder = num1 % num2;
            }
        } else {
            num2 = Math.floor(Math.random() * 15) + 5;
            result = Math.floor(Math.random() * 25) + 6;
            num1 = num2 * result;
        }
    }

    return { num1, num2, result, remainder };
}

/**
 * Checks if addition has carry or subtraction has borrow in any digit position
 */
function checkCarryOrBorrow(a, b, op) {
    let x = a, y = b;
    if (op === 'add') {
        if (a < 10 && b < 10) return (a + b) >= 10;
        while (x > 0 || y > 0) {
            if ((x % 10) + (y % 10) >= 10) return true;
            x = Math.floor(x / 10);
            y = Math.floor(y / 10);
        }
        return false;
    } else {
        // subtraction (a >= b)
        while (x > 0 && y > 0) {
            if ((x % 10) < (y % 10)) return true;
            x = Math.floor(x / 10);
            y = Math.floor(y / 10);
        }
        return false;
    }
}

/**
 * Creates a clean bottom mini answer key box for parents/teachers
 */
function createBottomAnswerStrip(answersList) {
    const strip = document.createElement('div');
    strip.className = 'worksheet-answer-strip';

    const itemsHTML = answersList.map(item =>
        `<span class="ans-strip-item"><b>${item.num})</b> ${item.ans}</span>`
    ).join('');

    strip.innerHTML = `
        <div class="ans-strip-title"><i class="fas fa-key"></i> 정답표 (절취선)</div>
        <div class="ans-strip-list">${itemsHTML}</div>
    `;
    return strip;
}

/**
 * Global helper to toggle answer visibility without regenerating random questions
 */
function applyAnswerDisplayClass(mode) {
    document.body.classList.remove('show-answers-inline', 'show-answers-bottom');
    if (mode === 'inline') {
        document.body.classList.add('show-answers-inline');
    } else if (mode === 'bottom') {
        document.body.classList.add('show-answers-bottom');
    }
}

function toggleAnswerDisplay(mode) {
    applyAnswerDisplayClass(mode);
}
