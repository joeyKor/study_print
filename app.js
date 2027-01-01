let currentType = '';

function showDashboard() {
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        dashboard.style.display = 'grid';
        const worksheetContainer = document.getElementById('worksheet-container');
        if (worksheetContainer) worksheetContainer.style.display = 'none';
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) navMenu.style.display = 'none';
    } else {
        location.href = 'index.html';
    }
}

function showWorksheet() {
    const dashboard = document.getElementById('dashboard');
    if (dashboard) dashboard.style.display = 'none';
    const worksheetContainer = document.getElementById('worksheet-container');
    if (worksheetContainer) worksheetContainer.style.display = 'flex';
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) navMenu.style.display = 'flex';
    window.scrollTo(0, 0);
}

let currentSubCategory = 'add'; // Default sub category for math

function openMathConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=math';
        return;
    }
    currentSubCategory = 'add';
    generateWorksheet('math');
}

function openHangeulConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=hangeul';
        return;
    }
    const urlParams = new URLSearchParams(window.location.search);
    currentSubCategory = urlParams.get('sub') || 'ganada';
    setSubCategory('hangeul', currentSubCategory);
}

function openHangeulWordConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=hangeul_word';
        return;
    }
    currentSubCategory = 'animals';
    generateWorksheet('hangeul_word');
}

function openHanjaConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=hanja';
        return;
    }
    currentSubCategory = 'hanja8';
    generateWorksheet('hanja');
}

function openBlankPracticeConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=blank_practice';
        return;
    }
    const urlParams = new URLSearchParams(window.location.search);
    currentSubCategory = urlParams.get('sub') || 'hangeul_10';
    setSubCategory('blank_practice', currentSubCategory);
}

function openHanjaPracticeConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=blank_practice&sub=hanja_table';
        return;
    }
    currentSubCategory = 'hanja_table';
    setSubCategory('blank_practice', currentSubCategory);
}

function openDrawingConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=drawing';
        return;
    }
    currentSubCategory = 'color_theme';
    generateWorksheet('drawing');
}

function openTracingConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=tracing';
        return;
    }
    currentSubCategory = 'basic';
    generateWorksheet('tracing');
}

function openEnglishConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=english';
        return;
    }
    const urlParams = new URLSearchParams(window.location.search);
    currentSubCategory = urlParams.get('sub') || 'junior145';
    setSubCategory('english', currentSubCategory);
}

function openAlphabetConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=alphabet';
        return;
    }
    const urlParams = new URLSearchParams(window.location.search);
    currentSubCategory = urlParams.get('sub') || 'upper_all';
    setSubCategory('alphabet', currentSubCategory);
}

function openNumberConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=number';
        return;
    }
    const urlParams = new URLSearchParams(window.location.search);
    currentSubCategory = urlParams.get('sub') || 'num_1_10';
    setSubCategory('number', currentSubCategory);
}

function openCalendarConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=calendar';
        return;
    }
    currentSubCategory = 'monthly';
    generateWorksheet('calendar');
}

function openDailyStudy() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=daily';
        return;
    }
    currentSubCategory = 'all';
    generateWorksheet('daily');
}

function openElem3Study() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=elem3';
        return;
    }
    currentSubCategory = 'all';
    generateWorksheet('elem3');
}

function openPuzzleConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=puzzle';
        return;
    }
    currentSubCategory = 'all';
    generateWorksheet('puzzle');
}

function openFormulaConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=formula';
        return;
    }
    currentSubCategory = 'all';
    generateWorksheet('formula');
}

function openWordSearchConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=wordsearch';
        return;
    }
    currentSubCategory = 'all';
    generateWorksheet('wordsearch');
}

function openZombieStudy() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=zombie';
        return;
    }
    currentSubCategory = 'all';
    generateWorksheet('zombie');
}

function openWunStudy() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=wun';
        return;
    }
    currentSubCategory = 'all';
    generateWorksheet('wun');
}

function openKinder6Study() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=kinder6';
        return;
    }
    currentSubCategory = 'all';
    generateWorksheet('kinder6');
}

function openClockConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=clock';
        return;
    }
    currentSubCategory = 'read_clock';
    generateWorksheet('clock');
}

function openMultiplicationConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=multiplication';
        return;
    }
    currentSubCategory = 'shuffle';
    generateWorksheet('multiplication');
}

function openMazeConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=maze';
        return;
    }
    currentSubCategory = 'easy';
    generateWorksheet('maze');
}

function openCustomTextConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=customtext';
        return;
    }
    currentSubCategory = 'sentence';
    generateWorksheet('customtext');
}

function applyCustomPreset() {
    const presetKey = document.getElementById('custom-preset-select')?.value;
    const textArea = document.getElementById('custom-input-text');
    if (presetKey && textArea && typeof CUSTOM_TEXT_PRESETS !== 'undefined' && CUSTOM_TEXT_PRESETS[presetKey]) {
        textArea.value = CUSTOM_TEXT_PRESETS[presetKey];
        refreshContent();
    }
}


function setSubCategory(mainType, subType) {
    currentSubCategory = subType;
    
    // Update active class in sidebar
    const items = document.querySelectorAll('.sub-menu li');
    items.forEach(item => {
        const onClickAttr = item.getAttribute('onclick');
        if (onClickAttr && onClickAttr.includes(`'${subType}'`)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    generateWorksheet(mainType);
}

function generateWorksheet(type) {
    currentType = type;
    const title = document.getElementById('sheet-title');
    const content = document.getElementById('sheet-content');
    
    // Toggle Landscape Print Style
    const printStyleId = 'print-landscape-style';
    let printStyleEl = document.getElementById(printStyleId);
    if (type === 'calendar') {
        if (!printStyleEl) {
            printStyleEl = document.createElement('style');
            printStyleEl.id = printStyleId;
            printStyleEl.innerHTML = `
                @media print {
                    @page {
                        size: A4 landscape !important;
                        margin: 0 !important;
                    }
                    .paper {
                        width: 297mm !important;
                        height: 210mm !important;
                        min-height: 210mm !important;
                        max-height: 210mm !important;
                        padding: 6mm 10mm !important;
                        display: flex !important;
                        flex-direction: column !important;
                        box-sizing: border-box !important;
                    }
                    #sheet-content {
                        flex: 1 !important;
                        display: flex !important;
                        flex-direction: column !important;
                        height: 100% !important;
                    }
                }
            `;
            document.head.appendChild(printStyleEl);
        }
        document.body.classList.add('landscape-mode');
    } else {
        if (printStyleEl) {
            printStyleEl.remove();
        }
        document.body.classList.remove('landscape-mode');
    }

    // Sidebar sections
    const mathSidebar = document.getElementById('sidebar-math');
    const hangeulSidebar = document.getElementById('sidebar-hangeul');
    const hangeulWordSidebar = document.getElementById('sidebar-hangeul-word');
    const hanjaSidebar = document.getElementById('sidebar-hanja');
    const hanjaPracticeSidebar = document.getElementById('sidebar-blank-practice') || document.getElementById('sidebar-hanja-practice');
    const tracingSidebar = document.getElementById('sidebar-tracing');
    const englishSidebar = document.getElementById('sidebar-english');
    const alphabetSidebar = document.getElementById('sidebar-alphabet');
    const numberSidebar = document.getElementById('sidebar-number');
    const drawingSidebar = document.getElementById('sidebar-drawing');
    const calendarSidebar = document.getElementById('sidebar-calendar');
    const clockSidebar = document.getElementById('sidebar-clock');
    const multiplicationSidebar = document.getElementById('sidebar-multiplication');
    const mazeSidebar = document.getElementById('sidebar-maze');
    const customTextSidebar = document.getElementById('sidebar-customtext');
    
    content.innerHTML = ''; 
    const oldPage2 = document.getElementById('printable-area-page2');
    if (oldPage2) oldPage2.remove();
    document.querySelectorAll('.ws-answer-qr-badge').forEach(el => el.remove());
    
    // Show correct sidebar section
    mathSidebar.style.display = type === 'math' ? 'block' : 'none';
    hangeulSidebar.style.display = type === 'hangeul' ? 'block' : 'none';
    if (hangeulWordSidebar) hangeulWordSidebar.style.display = type === 'hangeul_word' ? 'block' : 'none';
    hanjaSidebar.style.display = type === 'hanja' ? 'block' : 'none';
    if (hanjaPracticeSidebar) hanjaPracticeSidebar.style.display = (type === 'hanja_practice' || type === 'blank_practice') ? 'block' : 'none';
    tracingSidebar.style.display = type === 'tracing' ? 'block' : 'none';
    englishSidebar.style.display = type === 'english' ? 'block' : 'none';
    if (alphabetSidebar) alphabetSidebar.style.display = type === 'alphabet' ? 'block' : 'none';
    if (numberSidebar) numberSidebar.style.display = type === 'number' ? 'block' : 'none';
    if (drawingSidebar) drawingSidebar.style.display = type === 'drawing' ? 'block' : 'none';
    if (calendarSidebar) calendarSidebar.style.display = type === 'calendar' ? 'block' : 'none';
    if (clockSidebar) clockSidebar.style.display = type === 'clock' ? 'block' : 'none';
    if (multiplicationSidebar) multiplicationSidebar.style.display = type === 'multiplication' ? 'block' : 'none';
    if (mazeSidebar) mazeSidebar.style.display = type === 'maze' ? 'block' : 'none';
    if (customTextSidebar) customTextSidebar.style.display = type === 'customtext' ? 'block' : 'none';
    
    // Daily Study doesn't need a specific sidebar section for now
    const dailySidebar = document.getElementById('sidebar-daily');
    if (dailySidebar) dailySidebar.style.display = type === 'daily' ? 'block' : 'none';

    const elem3Sidebar = document.getElementById('sidebar-elem3');
    if (elem3Sidebar) elem3Sidebar.style.display = type === 'elem3' ? 'block' : 'none';

    const puzzleSidebar = document.getElementById('sidebar-puzzle');
    if (puzzleSidebar) puzzleSidebar.style.display = type === 'puzzle' ? 'block' : 'none';

    const formulaSidebar = document.getElementById('sidebar-formula');
    if (formulaSidebar) formulaSidebar.style.display = type === 'formula' ? 'block' : 'none';

    const wordsearchSidebar = document.getElementById('sidebar-wordsearch');
    if (wordsearchSidebar) wordsearchSidebar.style.display = type === 'wordsearch' ? 'block' : 'none';

    const zombieSidebar = document.getElementById('sidebar-zombie');
    if (zombieSidebar) zombieSidebar.style.display = (type === 'zombie' || type === 'wun') ? 'block' : 'none';

    const kinder6Sidebar = document.getElementById('sidebar-kinder6');
    if (kinder6Sidebar) kinder6Sidebar.style.display = type === 'kinder6' ? 'block' : 'none';

    const sidebarFooter = document.querySelector('.sidebar-footer');
    if (sidebarFooter) {
        sidebarFooter.style.display = (type === 'daily' || type === 'elem3' || type === 'puzzle' || type === 'formula' || type === 'wordsearch' || type === 'zombie' || type === 'wun' || type === 'kinder6') ? 'none' : 'block';
    }


    
    // Set Date in English (e.g. Monday, May 17)
    const now = new Date();
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    document.getElementById('sheet-date').innerText = now.toLocaleDateString('en-US', options);
    
    showWorksheet();

    const worksheetHeader = document.querySelector('.worksheet-header');
    if (worksheetHeader) {
        worksheetHeader.style.display = (type === 'hanja_practice' || type === 'blank_practice' || type === 'calendar') ? 'none' : 'flex';
    }

    switch(type) {
        case 'math':
            const lv = parseInt(document.getElementById('lv-select').value);
            const opNames = { add: '덧셈', sub: '뺄셈', mul: '곱셈', div: '나눗셈', mixed: '혼합 계산', fraction: '분수 기초' };
            const carryItem = document.getElementById('math-carry-item');
            if (carryItem) {
                carryItem.style.display = (currentSubCategory === 'fraction') ? 'none' : 'block';
            }
            const carryVal = document.getElementById('math-carry-select')?.value || 'all';
            const carrySuffix = (currentSubCategory !== 'fraction' && carryVal === 'no_carry') ? ' · 받아올림/내림 없음' :
                                (currentSubCategory !== 'fraction' && carryVal === 'with_carry') ? ' · 받아올림/내림 집중' : '';
            
            title.innerText = `${opNames[currentSubCategory]} 공부 (수준 ${lv}${carrySuffix})`;
            content.appendChild(createMathSection(currentSubCategory, lv));
            break;
            
        case 'hangeul':
        case 'hanja':
        case 'writing':
            const count = 72; // Default consistent count (Medium)
            
            const subNames = { 
                ganada: '한글 쓰기 - 기본 음절 (가 - 하)',
                vowel: '한글 쓰기 - 기본 모음 (아 - 이)',
                double_vowel: '한글 쓰기 - 복잡한 모음 (애 - 의)',
                batchim: '한글 쓰기 - 받침 있는 글자 (각 - 책)',
                confusing: '한글 쓰기 - 헷갈리는 맞춤법 낱말',
                basic: '한글 쓰기 - 기본 음절 (가 - 하)',
                word: '한글 쓰기 - 낱말 쓰기',
                sentence: '한글 쓰기 - 문장 쓰기',
                hanja8: '한자 8급', hanja7: '한자 7급', hanja6: '한자 6급', 
                hanjajun5: '한자 준5급', hanja5: '한자 5급', 
                hanjajun4: '한자 준4급', hanja4: '한자 4급', 
                hanjajun3: '한자 준3급', hanja3: '한자 3급',
                gosa: '고사성어 익히기' 
            };
            title.innerText = subNames[currentSubCategory] || '한글 쓰기 - 기본 음절 (가 - 하)';
            
            if (currentSubCategory === 'gosa') {
                createGosaSection(content);
            } else if (currentSubCategory.startsWith('hanja') && ['hanja5', 'hanjajun4', 'hanja4', 'hanjajun3', 'hanja3', 'hanja8', 'hanja7', 'hanja6', 'hanjajun5'].includes(currentSubCategory)) {
                const level = currentSubCategory.replace('hanja', '').toUpperCase();
                title.innerText = `${subNames[currentSubCategory]} 쓰기 연습`;
                
                let data = null;
                if (level === '8') data = (typeof HANJA_8_DATA !== 'undefined') ? HANJA_8_DATA : null;
                else if (level === '7') data = (typeof HANJA_7_DATA !== 'undefined') ? HANJA_7_DATA : null;
                else if (level === '6') data = (typeof HANJA_6_DATA !== 'undefined') ? HANJA_6_DATA : null;
                else if (level === 'JUN5') data = (typeof HANJA_JUN5_DATA !== 'undefined') ? HANJA_JUN5_DATA : null;
                else if (level === '5') data = (typeof HANJA_5_DATA !== 'undefined') ? HANJA_5_DATA : null;
                else if (level === 'JUN4') data = (typeof HANJA_JUN4_DATA !== 'undefined') ? HANJA_JUN4_DATA : null;
                else if (level === '4') data = (typeof HANJA_4_DATA !== 'undefined') ? HANJA_4_DATA : null;
                else if (level === 'JUN3') data = (typeof HANJA_JUN3_DATA !== 'undefined') ? HANJA_JUN3_DATA : null;
                else if (level === '3') data = (typeof HANJA_3_DATA !== 'undefined') ? HANJA_3_DATA : null;
                
                if (data) {
                    content.innerHTML = '';
                    const hanjaCount = 10;
                    createHanjaLevelSection(content, data, hanjaCount);
                } else {
                    content.innerHTML = `<p style="color:red">한자 ${level} 데이터를 불러오지 못했습니다. (HANJA_${level}_DATA undefined)<br>로컬 파일 실행 시 보안 정책 때문일 수 있으니 새로고침을 해보거나 데이터를 확인해주세요.</p>`;
                }
            } else if (type === 'hangeul') {
                title.innerText = subNames[currentSubCategory] || '한글 쓰기 - 기본 음절 (가 - 하)';
                if (currentSubCategory === 'word') {
                    content.appendChild(createHangeulWordSection('animals'));
                } else {
                    createHangeulWritingSection(content, currentSubCategory);
                }
            } else {
                content.appendChild(createWritingSection(count));
            }
            break;

        case 'hangeul_word':
            const subNamesHangeulWord = {
                animals: '한글 단어쓰기 (동물 친구들)',
                fruits: '한글 단어쓰기 (과일과 채소)',
                food: '한글 단어쓰기 (맛있는 음식)',
                vehicles: '한글 단어쓰기 (씽씽 탈것)',
                things: '한글 단어쓰기 (생활 속 사물)',
                body_family: '한글 단어쓰기 (몸과 가족)',
                nature: '한글 단어쓰기 (자연과 날씨)',
                mixed: '한글 단어쓰기 (골고루 섞어보기)'
            };
            title.innerText = subNamesHangeulWord[currentSubCategory] || '한글 단어쓰기';
            content.appendChild(createHangeulWordSection(currentSubCategory));
            break;
            
        case 'drawing':
            const subNamesDrawing = {
                color_theme: '창의력 쑥쑥 색칠 공부',
                color_number: '알록달록 번호 맞춤 색칠',
                color_math: '셈하고 색칠하기 (연산 색칠)',
                color_dots: '똑똑한 점 이어 그리기',
                draw_symmetry: '반쪽 대칭 그리기 (좌우 대칭)',
                draw_grid: '모눈종이 보고 똑같이 그리기',
                draw_step: '4단계 그림 교실 (순서대로 그리기)',
                draw_creative: '상상 스토리텔링 드로잉',
                color_word: '차근차근 낱말 쓰고 색칠하기'
            };
            title.innerText = subNamesDrawing[currentSubCategory] || '색칠하고 그리기';
            const selectedDesign = document.getElementById('drawing-select')?.value || 'cat';
            content.appendChild(createDrawingSection(currentSubCategory, selectedDesign));
            break;
            
        case 'tracing':
            const subNamesTracing = {
                basic: '기초 선긋기 (직선)',
                wave: '구불구불 선긋기 (곡선)',
                zigzag: '지그재그 선',
                matching: '서로 이어요 (짝짓기)'
            };
            title.innerText = subNamesTracing[currentSubCategory] || '선긋기 공부';
            content.appendChild(createTracingSection(currentSubCategory));
            break;
            
        case 'english':
            const jName = (currentSubCategory || 'junior145').replace('junior', 'Junior ');
            const engMode = document.getElementById('english-mode-select')?.value || 'practice';
            const engModeTitles = {
                practice: `필수 영단어 쓰기 연습 (${jName})`,
                quiz_kor_to_eng: `영단어 시험지 - 뜻 보고 영어 쓰기 (${jName})`,
                quiz_eng_to_kor: `영단어 시험지 - 영어 보고 뜻 쓰기 (${jName})`,
                quiz_scramble: `영단어 철자 퀴즈 - 알파벳 배열 (${jName})`,
                quiz_sentence: `영단어 실전 퀴즈 - 예문 빈칸 채우기 (${jName})`
            };
            title.innerText = engModeTitles[engMode] || `필수 영단어 쓰기 연습 (${jName})`;
            content.appendChild(createEnglishSection(currentSubCategory));
            break;
            
        case 'alphabet':
            const subNamesAlphabet = {
                upper_all: '알파벳 대문자 쓰기 (A - Z 한번에)',
                lower_all: '알파벳 소문자 쓰기 (a - z 한번에)',
                mixed_all: '알파벳 대소문자 함께 쓰기 (Aa - Zz 한번에)',
                upper_am: '알파벳 대문자 쓰기 (A - M)',
                upper_nz: '알파벳 대문자 쓰기 (N - Z)',
                lower_am: '알파벳 소문자 쓰기 (a - m)',
                lower_nz: '알파벳 소문자 쓰기 (n - z)',
                mixed_am: '알파벳 대소문자 함께 쓰기 (Aa - Mm)',
                mixed_nz: '알파벳 대소문자 함께 쓰기 (Nn - Zz)'
            };
            title.innerText = subNamesAlphabet[currentSubCategory] || '알파벳 대문자 쓰기 (A - Z 한번에)';
            content.appendChild(createAlphabetSection(currentSubCategory));
            break;

        case 'number':
            const subNamesNumber = {
                num_1_10: '숫자 쓰기 - 기초 (1 - 10)',
                num_11_20: '숫자 쓰기 - 두 자리 (11 - 20)',
                num_1_20_split: '숫자 쓰기 - 1부터 20까지 (한번에)',
                num_grid_50: '숫자 쓰기 - 1부터 50까지 수 배열판',
                num_grid_100: '숫자 쓰기 - 1부터 100까지 백판'
            };
            title.innerText = subNamesNumber[currentSubCategory] || '숫자 쓰기 공부';
            content.appendChild(createNumberSection(currentSubCategory));
            break;
 
        case 'daily':
            title.innerText = '초등2 오늘의 일일학습';
            createDailyStudySection(content);
            break;

        case 'elem3':
            title.innerText = '초등3 오늘의 일일학습';
            createElem3StudySection(content);
            break;

        case 'puzzle':
            title.innerText = '두뇌 퍼즐 모음 (켄켄·스도쿠)';
            if (typeof createPuzzleSheetSection === 'function') createPuzzleSheetSection(content);
            break;

        case 'formula':
            title.innerText = '과학·수학 공식 탐구';
            if (typeof createFormulaSheetSection === 'function') createFormulaSheetSection(content);
            break;

        case 'wordsearch':
            title.innerText = '숨은 영단어 찾기 (워드 서치)';
            if (typeof createWordSearchSection === 'function') createWordSearchSection(content);
            break;
 
        case 'zombie':
            title.innerText = '유치5세 오늘의 일일학습';
            createZombieStudySection(content);
            break;

        case 'wun':
            title.innerText = '유치5세 오늘의 일일학습';
            createZombieStudySection(content);
            break;

        case 'kinder6':
            title.innerText = '유치6세 오늘의 일일학습';
            createKinder6StudySection(content);
            break;

        case 'hanja_practice':
        case 'blank_practice':
            const subNamesBlank = {
                hangeul_10: '초등 표준 10칸 깍두기 공책',
                hangeul_8: '초등 저학년 8칸 깍두기 공책',
                hangeul_line: '초등 국어 줄공책',
                english_wide: '영어 4선 쓰기 노트 (넓은 줄)',
                english_std: '영어 4선 쓰기 노트 (표준 간격)',
                english_box: '영어 낱말 칸 쓰기 연습장',
                hanja_table: '漢字(한자) 쓰기 연습장',
                hanja_grid: '한자 십자격자 쓰기 연습장',
                hanja_mi: '한자 米자격자 쓰기 연습장',
                math_grid: '방안 모눈종이 (1cm)'
            };
            title.innerText = subNamesBlank[currentSubCategory] || '빈 쓰기 연습장';
            if (typeof createBlankPracticeSection === 'function') {
                content.appendChild(createBlankPracticeSection(currentSubCategory));
            } else if (typeof createHanjaPracticeBlankSection !== 'undefined') {
                createHanjaPracticeBlankSection(content);
            }
            break;

        case 'calendar':
            title.innerText = '달력 만들기';
            if (typeof initCalendarPage !== 'undefined') {
                initCalendarPage(content);
            }
            break;

        case 'clock':
            const clockSubNames = {
                read_clock: '시계 읽기 (시/분 적기)',
                draw_hands: '시계바늘 그리기',
                mixed: '시계 공부 (혼합 퀴즈)'
            };
            title.innerText = clockSubNames[currentSubCategory] || '시계 보기 공부';
            const clockDiff = document.getElementById('clock-diff-select')?.value || 'half';
            if (typeof createClockSection !== 'undefined') {
                content.appendChild(createClockSection(currentSubCategory, clockDiff));
            }
            break;

        case 'multiplication':
            const multiSubNames = {
                shuffle: '구구단 셔플 퀴즈',
                blank: '구구단 빈칸 채우기',
                dan_practice: '구구단 순서 외우기',
                table: '곱셈구구 완성표'
            };
            title.innerText = multiSubNames[currentSubCategory] || '구구단 연습';
            const danOpt = document.getElementById('multi-dan-select')?.value || 'all';
            if (typeof createMultiplicationSection !== 'undefined') {
                content.appendChild(createMultiplicationSection(currentSubCategory, danOpt));
            }
            break;

        case 'maze':
            const mazeSubNames = {
                easy: '재미있는 미로 찾기 (쉬움)',
                medium: '두뇌 쏙쏙 미로 찾기 (보통)',
                hard: '도전! 탐험 미로 찾기 (어려움)'
            };
            const mazeBaseTitle = mazeSubNames[currentSubCategory] || '미로 찾기';
            title.innerText = `${mazeBaseTitle} (1/2)`;
            const mazeTheme = document.getElementById('maze-theme-select')?.value || 'puppy';
            if (typeof createMazeSection !== 'undefined') {
                content.appendChild(createMazeSection(currentSubCategory, mazeTheme));

                // Page 2 (뒷면): fresh random maze with a different theme for duplex printing!
                const previewAreaMaze = document.querySelector('.preview-area');
                if (previewAreaMaze) {
                    const allMazeThemes = ['puppy', 'space', 'mouse', 'bee', 'car'];
                    const otherThemes = allMazeThemes.filter(t => t !== mazeTheme);
                    const theme2 = otherThemes[Math.floor(Math.random() * otherThemes.length)] || mazeTheme;

                    const mazePage2 = document.createElement('div');
                    mazePage2.className = 'paper maze-page-2';
                    mazePage2.id = 'printable-area-page2';
                    mazePage2.innerHTML = `
                        <div class="worksheet-header">
                            <div class="worksheet-title">${mazeBaseTitle} (2/2)</div>
                            <div class="user-info-area">
                                <div class="info-item"><span>날짜:</span><div class="info-line" style="min-width: 120px;"></div></div>
                            </div>
                        </div>
                        <div id="sheet-content-page2"></div>
                    `;
                    const p2Content = mazePage2.querySelector('#sheet-content-page2');
                    if (p2Content) {
                        p2Content.appendChild(createMazeSection(currentSubCategory, theme2));
                    }
                    previewAreaMaze.appendChild(mazePage2);
                }
            }
            break;

        case 'customtext':
            const customSubNames = {
                sentence: '바른 글씨 10칸 깍두기 문장 쓰기',
                word: '바른 글씨 낱말 쓰기 연습'
            };
            title.innerText = customSubNames[currentSubCategory] || '맞춤 문장 쓰기';
            const customText = document.getElementById('custom-input-text')?.value || '';
            const guideStyle = document.getElementById('custom-guide-style')?.value || 'cross';
            if (typeof createCustomTextSection !== 'undefined') {
                content.appendChild(createCustomTextSection(currentSubCategory, customText, guideStyle));
            }
            break;
    }
}

function refreshContent() {
    if (currentType === 'daily') {
        saveDailyRangeSettings();
    } else if (currentType === 'elem3') {
        saveElem3RangeSettings();
    } else if (currentType === 'kinder6') {
        saveKinder6Settings();
    }
    if (currentType) generateWorksheet(currentType);
}

const DAILY_RANGE_STORAGE_KEY = 'study_daily_range_settings';
const ELEM3_RANGE_STORAGE_KEY = 'study_elem3_range_settings';

function saveDailyRangeSettings() {
    const sidebar = document.getElementById('sidebar-daily');
    if (!sidebar) return;
    const checks = {};
    sidebar.querySelectorAll('input[type="checkbox"]').forEach(chk => {
        if (chk.id) checks[chk.id] = chk.checked;
    });
    const math2Diff = document.getElementById('daily-math2-diff')?.value || '2';
    const math2Type = document.getElementById('daily-math2-type')?.value || 'auto';
    try {
        localStorage.setItem(DAILY_RANGE_STORAGE_KEY, JSON.stringify({ checks, math2Diff, math2Type }));
    } catch (e) {}
}

function loadDailyRangeSettings() {
    const sidebar = document.getElementById('sidebar-daily');
    if (!sidebar) return;
    try {
        const raw = localStorage.getItem(DAILY_RANGE_STORAGE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (saved && saved.checks) {
            sidebar.querySelectorAll('input[type="checkbox"]').forEach(chk => {
                if (chk.id && Object.prototype.hasOwnProperty.call(saved.checks, chk.id)) {
                    chk.checked = !!saved.checks[chk.id];
                }
            });
        }
        const math2DiffEl = document.getElementById('daily-math2-diff');
        if (math2DiffEl && saved.math2Diff) {
            math2DiffEl.value = saved.math2Diff;
        }
        const math2TypeEl = document.getElementById('daily-math2-type');
        if (math2TypeEl && saved.math2Type) {
            math2TypeEl.value = saved.math2Type;
        }
    } catch (e) {}
}

const KINDER6_STORAGE_KEY = 'study_kinder6_settings';

// Selects and checkboxes whose id starts with "kinder6-" (fonts are saved with the common settings)
function getKinder6Controls() {
    return [...document.querySelectorAll('#sidebar-kinder6 select[id^="kinder6-"], #sidebar-kinder6 input[type="checkbox"]')];
}

function saveKinder6Settings() {
    const saved = Object.fromEntries(getKinder6Controls().map(el => [el.id, el.type === 'checkbox' ? el.checked : el.value]));
    try {
        localStorage.setItem(KINDER6_STORAGE_KEY, JSON.stringify(saved));
    } catch (e) {}
}

function loadKinder6Settings() {
    let saved = null;
    try {
        saved = JSON.parse(localStorage.getItem(KINDER6_STORAGE_KEY));
    } catch (e) {}
    if (!saved) return;
    getKinder6Controls().forEach(el => {
        if (!(el.id in saved)) return;
        if (el.type === 'checkbox') el.checked = !!saved[el.id];
        else if ([...el.options].some(o => o.value === saved[el.id])) el.value = saved[el.id];
    });
}

const ELEM3_HANJA_LEVELS = ['8', '7', '6', 'jun5', '5', 'jun4', '4', 'jun3', '3'];

function updateElem3HanjaPctBadges() {
    let totalWeight = 0;
    const active = [];
    ELEM3_HANJA_LEVELS.forEach(lv => {
        const chk = document.getElementById(`elem3-hanja-${lv}`);
        const sel = document.getElementById(`elem3-hanja-w-${lv}`);
        const w = chk?.checked ? parseInt(sel?.value || '1', 10) : 0;
        if (sel) sel.disabled = !chk?.checked;
        totalWeight += w;
        active.push({ lv, w });
    });
    active.forEach(({ lv, w }) => {
        const badge = document.getElementById(`elem3-hanja-pct-${lv}`);
        if (!badge) return;
        const pct = (totalWeight > 0 && w > 0) ? Math.round((w / totalWeight) * 100) : 0;
        badge.textContent = `${pct}%`;
        badge.classList.toggle('is-active', pct > 0);
    });
}

function updateElem3EngCountBadge() {
    const badge = document.getElementById('elem3-eng-count-badge');
    if (!badge) return;
    let cnt = 0;
    for (let i = 123; i <= 145; i++) {
        if (document.getElementById(`elem3-eng-${i}`)?.checked) cnt++;
    }
    badge.textContent = `${cnt}개`;
}

function onElem3HanjaChange() {
    updateElem3HanjaPctBadges();
    refreshContent();
}

function onElem3EngChange() {
    updateElem3EngCountBadge();
    refreshContent();
}

function resetElem3HanjaWeights() {
    ELEM3_HANJA_LEVELS.forEach(lv => {
        const sel = document.getElementById(`elem3-hanja-w-${lv}`);
        if (sel) sel.value = '1';
    });
    onElem3HanjaChange();
}

function saveElem3RangeSettings() {
    const sidebar = document.getElementById('sidebar-elem3');
    if (!sidebar) return;
    const checks = {};
    sidebar.querySelectorAll('input[type="checkbox"]').forEach(chk => {
        if (chk.id) checks[chk.id] = chk.checked;
    });
    const hanjaWeights = {};
    ELEM3_HANJA_LEVELS.forEach(lv => {
        const sel = document.getElementById(`elem3-hanja-w-${lv}`);
        if (sel) hanjaWeights[lv] = sel.value;
    });
    const math2Diff = document.getElementById('elem3-math2-diff')?.value || '2';
    const math2Type = document.getElementById('elem3-math2-type')?.value || 'auto';
    try {
        localStorage.setItem(ELEM3_RANGE_STORAGE_KEY, JSON.stringify({ checks, hanjaWeights, math2Diff, math2Type }));
    } catch (e) {}
}

function loadElem3RangeSettings() {
    const sidebar = document.getElementById('sidebar-elem3');
    if (!sidebar) return;
    try {
        const raw = localStorage.getItem(ELEM3_RANGE_STORAGE_KEY);
        if (raw) {
            const saved = JSON.parse(raw);
            if (saved && saved.checks) {
                sidebar.querySelectorAll('input[type="checkbox"]').forEach(chk => {
                    if (chk.id && Object.prototype.hasOwnProperty.call(saved.checks, chk.id)) {
                        chk.checked = !!saved.checks[chk.id];
                    }
                });
            }
            if (saved && saved.hanjaWeights) {
                ELEM3_HANJA_LEVELS.forEach(lv => {
                    const sel = document.getElementById(`elem3-hanja-w-${lv}`);
                    if (sel && saved.hanjaWeights[lv]) sel.value = saved.hanjaWeights[lv];
                });
            }
            const math2DiffEl = document.getElementById('elem3-math2-diff');
            if (math2DiffEl && saved.math2Diff) {
                math2DiffEl.value = saved.math2Diff;
            }
            const math2TypeEl = document.getElementById('elem3-math2-type');
            if (math2TypeEl && saved.math2Type) {
                math2TypeEl.value = saved.math2Type;
            }
        }
    } catch (e) {}
    updateElem3HanjaPctBadges();
    updateElem3EngCountBadge();
}

// Generators are now in scripts/ directory
// ==========================================================================
// Study Settings Management (Fonts & Tracing Styles)
// ==========================================================================
const DEFAULT_STUDY_SETTINGS = {
    hangeulFont: 'NanumBarunpen',
    englishFont: 'ABeeZee',
    traceStyle: 'solid'
};

const FONT_MAP_HANGEUL = {
    'NanumBarunpen': "'NanumBarunpen', 'Gowun Dodum', sans-serif",
    'GowunBatang': "'Gowun Batang', serif",
    'GowunDodum': "'Gowun Dodum', sans-serif",
    'Gaegu': "'Gaegu', cursive, sans-serif",
    'NanumGothic': "'Nanum Gothic', sans-serif"
};

const FONT_MAP_ENGLISH = {
    'ABeeZee': "'ABeeZee', 'Comic Neue', sans-serif",
    'Schoolbell': "'Schoolbell', cursive, sans-serif",
    'ComicNeue': "'Comic Neue', cursive, sans-serif",
    'Inter': "'Inter', sans-serif"
};

function getStudySettings() {
    try {
        const saved = localStorage.getItem('study_user_settings');
        if (saved) {
            return Object.assign({}, DEFAULT_STUDY_SETTINGS, JSON.parse(saved));
        }
    } catch (e) {}
    return Object.assign({}, DEFAULT_STUDY_SETTINGS);
}

function saveStudySettings(settings) {
    try {
        localStorage.setItem('study_user_settings', JSON.stringify(settings));
    } catch (e) {}
    applyStudySettings(settings);
}

function applyStudySettings(settings) {
    if (!settings) settings = getStudySettings();
    
    // Apply CSS variables
    const hFont = FONT_MAP_HANGEUL[settings.hangeulFont] || FONT_MAP_HANGEUL['NanumBarunpen'];
    const eFont = FONT_MAP_ENGLISH[settings.englishFont] || FONT_MAP_ENGLISH['ABeeZee'];
    
    document.documentElement.style.setProperty('--font-hangeul-trace', hFont);
    document.documentElement.style.setProperty('--font-english-trace', eFont);
    
    // Apply trace mode class to body
    document.body.classList.remove('trace-mode-solid', 'trace-mode-outline', 'trace-mode-pattern');
    document.body.classList.add('trace-mode-' + (settings.traceStyle || 'solid'));
    
    // Sync sidebar dropdowns if present
    const sbKor = document.getElementById('select-sidebar-kor-font');
    if (sbKor) sbKor.value = settings.hangeulFont;
    const sbEng = document.getElementById('select-sidebar-eng-font');
    if (sbEng) sbEng.value = settings.englishFont;
    const sbAlpha = document.getElementById('select-sidebar-alpha-font');
    if (sbAlpha) sbAlpha.value = settings.englishFont;
    const sbZombieKor = document.getElementById('select-sidebar-zombie-kor-font');
    if (sbZombieKor) sbZombieKor.value = settings.hangeulFont;
    const sbZombieEng = document.getElementById('select-sidebar-zombie-eng-font');
    if (sbZombieEng) sbZombieEng.value = settings.englishFont;
    const sbK6Kor = document.getElementById('select-sidebar-k6-kor-font');
    if (sbK6Kor) sbK6Kor.value = settings.hangeulFont;
    const sbK6Eng = document.getElementById('select-sidebar-k6-eng-font');
    if (sbK6Eng) sbK6Eng.value = settings.englishFont;
}

// Apply immediately on load
applyStudySettings();

function openSettingsModal() {
    const modal = document.getElementById('settings-modal');
    if (!modal) return;
    
    const settings = getStudySettings();
    
    // Set radio buttons
    const hRadio = modal.querySelector(`input[name="setting-hangeul-font"][value="${settings.hangeulFont}"]`);
    if (hRadio) hRadio.checked = true;
    
    const eRadio = modal.querySelector(`input[name="setting-english-font"][value="${settings.englishFont}"]`);
    if (eRadio) eRadio.checked = true;
    
    const sRadio = modal.querySelector(`input[name="setting-trace-style"][value="${settings.traceStyle}"]`);
    if (sRadio) sRadio.checked = true;
    
    updateSettingsPreview();
    modal.style.display = 'flex';
}

function closeSettingsModal() {
    const modal = document.getElementById('settings-modal');
    if (modal) modal.style.display = 'none';
}

function updateSettingsPreview() {
    const modal = document.getElementById('settings-modal');
    if (!modal) return;
    
    const hFontKey = modal.querySelector('input[name="setting-hangeul-font"]:checked')?.value || 'NanumBarunpen';
    const eFontKey = modal.querySelector('input[name="setting-english-font"]:checked')?.value || 'ABeeZee';
    const traceStyle = modal.querySelector('input[name="setting-trace-style"]:checked')?.value || 'solid';
    
    const prevH = document.getElementById('preview-hangeul');
    const prevE = document.getElementById('preview-english');
    const statusText = document.getElementById('preview-status-text');
    
    if (prevH) {
        prevH.style.fontFamily = FONT_MAP_HANGEUL[hFontKey] || 'inherit';
        applyTraceStyleToPreview(prevH, traceStyle);
    }
    if (prevE) {
        prevE.style.fontFamily = FONT_MAP_ENGLISH[eFontKey] || 'inherit';
        applyTraceStyleToPreview(prevE, traceStyle);
    }
    if (statusText) {
        const styleNames = { solid: '연한 회색 실선', outline: '속 빈 외곽선', pattern: '패턴 가이드' };
        statusText.innerText = `${hFontKey} / ${eFontKey} (${styleNames[traceStyle]})`;
    }
}

function applyTraceStyleToPreview(elem, style) {
    if (style === 'outline') {
        elem.style.color = 'transparent';
        elem.style.webkitTextStroke = '1.5px #94a3b8';
        elem.style.background = 'none';
        elem.style.webkitBackgroundClip = 'unset';
    } else if (style === 'pattern') {
        elem.style.color = 'transparent';
        elem.style.background = 'repeating-linear-gradient(45deg, #94a3b8 0, #94a3b8 2px, transparent 2px, transparent 4px)';
        elem.style.webkitBackgroundClip = 'text';
        elem.style.webkitTextStroke = '0.5px #cbd5e1';
    } else {
        elem.style.color = '#cbd5e1';
        elem.style.webkitTextStroke = 'none';
        elem.style.background = 'none';
        elem.style.webkitBackgroundClip = 'unset';
    }
}

function submitStudySettings() {
    const modal = document.getElementById('settings-modal');
    if (!modal) return;
    
    const hFontKey = modal.querySelector('input[name="setting-hangeul-font"]:checked')?.value || 'NanumBarunpen';
    const eFontKey = modal.querySelector('input[name="setting-english-font"]:checked')?.value || 'ABeeZee';
    const traceStyle = modal.querySelector('input[name="setting-trace-style"]:checked')?.value || 'solid';
    
    const newSettings = {
        hangeulFont: hFontKey,
        englishFont: eFontKey,
        traceStyle: traceStyle
    };
    
    saveStudySettings(newSettings);
    closeSettingsModal();
    showSettingsToast('글꼴 및 따라쓰기 설정이 저장되었습니다!');
    
    if (typeof refreshContent === 'function') {
        refreshContent();
    }
}

function resetStudySettings() {
    saveStudySettings(DEFAULT_STUDY_SETTINGS);
    openSettingsModal(); // Refresh modal UI
    showSettingsToast('기본 설정으로 복원되었습니다.');
    if (typeof refreshContent === 'function') {
        refreshContent();
    }
}

function showSettingsToast(msg) {
    let toast = document.getElementById('settings-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'settings-toast';
        toast.className = 'settings-toast';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-check-circle" style="color: #4ade80;"></i> ${msg}`;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2400);
}

function onSidebarKorFontChange(fontKey) {
    const settings = getStudySettings();
    settings.hangeulFont = fontKey;
    saveStudySettings(settings);
    showSettingsToast('한글 글꼴이 변경되었습니다.');
    if (typeof refreshContent === 'function') refreshContent();
}

function onSidebarEngFontChange(fontKey) {
    const settings = getStudySettings();
    settings.englishFont = fontKey;
    saveStudySettings(settings);
    showSettingsToast('영어 글꼴이 변경되었습니다.');
    if (typeof refreshContent === 'function') refreshContent();
}

// Initial State
window.onload = () => {
    applyStudySettings();
    loadDailyRangeSettings();
    loadElem3RangeSettings();
    loadKinder6Settings();
    const isStudyPage = !!document.getElementById('worksheet-container');
    if (isStudyPage) {
        const urlParams = new URLSearchParams(window.location.search);
        const type = urlParams.get('type') || 'math';
        
        switch (type) {
            case 'math': openMathConfig(); break;
            case 'hangeul': openHangeulConfig(); break;
            case 'hangeul_word': openHangeulWordConfig(); break;
            case 'hanja': openHanjaConfig(); break;
            case 'hanja_practice': openHanjaPracticeConfig(); break;
            case 'blank_practice': openBlankPracticeConfig(); break;
            case 'drawing': openDrawingConfig(); break;
            case 'tracing': openTracingConfig(); break;
            case 'english': openEnglishConfig(); break;
            case 'alphabet': openAlphabetConfig(); break;
            case 'number': openNumberConfig(); break;
            case 'calendar': openCalendarConfig(); break;
            case 'clock': openClockConfig(); break;
            case 'multiplication': openMultiplicationConfig(); break;
            case 'maze': openMazeConfig(); break;
            case 'customtext': openCustomTextConfig(); break;
            case 'daily': openDailyStudy(); break;
            case 'elem3': openElem3Study(); break;
            case 'puzzle': openPuzzleConfig(); break;
            case 'formula': openFormulaConfig(); break;
            case 'wordsearch': openWordSearchConfig(); break;
            case 'zombie': openZombieStudy(); break;
            case 'wun': openWunStudy(); break;
            case 'kinder6': openKinder6Study(); break;
            default: openMathConfig(); break;
        }
    } else {
        showDashboard();
    }
};
/**
 * Combined Daily Study Section (2-Page Duplex Printing Layout)
 * Page 1 (앞면): 한자 4글자 + 고사성어 2개 + 두뇌 연산 수학 2문제
 * Page 2 (뒷면): 필수 영단어 4개 + 해당 영단어 예문 따라쓰기 (4선 노트)
 */
function createDailyStudySection(container) {
    container.innerHTML = '';

    // Remove existing Page 2 if any
    const oldPage2 = document.getElementById('printable-area-page2');
    if (oldPage2) oldPage2.remove();
    document.querySelectorAll('.ws-answer-qr-badge').forEach(el => el.remove());

    // ====================================================
    // PAGE 1 (앞면): 한자 4자 + 사자성어 2개 + 두뇌 연산 수학 2문제
    // ====================================================

    // 1. Hanja Section (4 random from checked levels)
    let allHanjaData = [];
    const pushHanja = (chkId, arr, levelLabel) => {
        if (document.getElementById(chkId)?.checked && Array.isArray(arr)) {
            allHanjaData.push(...arr.map(x => ({ ...x, levelLabel })));
        }
    };
    pushHanja('daily-hanja-8', typeof HANJA_8_DATA !== 'undefined' ? HANJA_8_DATA : null, '8급');
    pushHanja('daily-hanja-7', typeof HANJA_7_DATA !== 'undefined' ? HANJA_7_DATA : null, '7급');
    pushHanja('daily-hanja-6', typeof HANJA_6_DATA !== 'undefined' ? HANJA_6_DATA : null, '6급');
    pushHanja('daily-hanja-jun5', typeof HANJA_JUN5_DATA !== 'undefined' ? HANJA_JUN5_DATA : null, '준5급');
    pushHanja('daily-hanja-5', typeof HANJA_5_DATA !== 'undefined' ? HANJA_5_DATA : null, '5급');
    pushHanja('daily-hanja-jun4', typeof HANJA_JUN4_DATA !== 'undefined' ? HANJA_JUN4_DATA : null, '준4급');
    pushHanja('daily-hanja-4', typeof HANJA_4_DATA !== 'undefined' ? HANJA_4_DATA : null, '4급');
    pushHanja('daily-hanja-jun3', typeof HANJA_JUN3_DATA !== 'undefined' ? HANJA_JUN3_DATA : null, '준3급');
    pushHanja('daily-hanja-3', typeof HANJA_3_DATA !== 'undefined' ? HANJA_3_DATA : null, '3급');

    if (allHanjaData.length === 0) {
        allHanjaData = (typeof HANJA_8_DATA !== 'undefined' ? HANJA_8_DATA : []).map(x => ({ ...x, levelLabel: '8급' }));
    }

    const randomHanja = allHanjaData.sort(() => 0.5 - Math.random()).slice(0, 4);
    createHanjaLevelSection(container, randomHanja, 4);

    // 2. Sajaseongeo Section (2 idioms on Page 1!)
    let allGosaData = [];
    if (document.getElementById('daily-gosa-jun4')?.checked && typeof GOSA_JUN4_DATA !== 'undefined') allGosaData.push(...GOSA_JUN4_DATA);
    if (document.getElementById('daily-gosa-4')?.checked && typeof GOSA_4_DATA !== 'undefined') allGosaData.push(...GOSA_4_DATA);

    if (allGosaData.length === 0) {
        if (typeof GOSA_JUN4_DATA !== 'undefined') allGosaData.push(...GOSA_JUN4_DATA);
        else if (typeof GOSA_4_DATA !== 'undefined') allGosaData.push(...GOSA_4_DATA);
        else if (typeof GOSA_DATA !== 'undefined') allGosaData.push(...GOSA_DATA);
    }

    const selectedGosaList = [...allGosaData].sort(() => 0.5 - Math.random()).slice(0, 2);
    selectedGosaList.forEach(gosaItem => {
        if (!gosaItem || !gosaItem.hanja) return;
        const card = document.createElement('div');
        card.className = 'daily-gosa-card';
        card.style.marginTop = '6px';
        card.style.marginBottom = '6px';
        card.style.padding = '7px 12px 9px';

        const info = document.createElement('div');
        info.className = 'daily-gosa-info';
        info.style.paddingBottom = '5px';
        info.style.marginBottom = '6px';
        info.innerHTML = `
            <div class="daily-gosa-header">
                <span class="daily-gosa-hanja">${gosaItem.hanja}</span>
                <span class="daily-gosa-korean">(${gosaItem.korean})</span>
            </div>
            <div class="daily-gosa-meaning">${gosaItem.meaning}</div>
        `;
        card.appendChild(info);

        const boxesWrap = document.createElement('div');
        boxesWrap.className = 'daily-gosa-boxes-wrap';

        const traceGroup = document.createElement('div');
        traceGroup.className = 'daily-gosa-box-group';

        for (let i = 0; i < 4; i++) {
            const ch = gosaItem.hanja[i] || '';
            const cell = document.createElement('div');
            cell.className = 'daily-gosa-cell stroke-guide';
            cell.style.width = '58px';
            cell.style.height = '58px';
            cell.innerHTML = `<span>${ch}</span>`;
            traceGroup.appendChild(cell);
        }
        boxesWrap.appendChild(traceGroup);

        const divider = document.createElement('div');
        divider.className = 'daily-gosa-divider';
        divider.innerHTML = '<i class="fas fa-arrow-right"></i>';
        boxesWrap.appendChild(divider);

        const blankGroup = document.createElement('div');
        blankGroup.className = 'daily-gosa-box-group';

        for (let i = 0; i < 4; i++) {
            const cell = document.createElement('div');
            cell.className = 'daily-gosa-cell blank';
            cell.style.width = '58px';
            cell.style.height = '58px';
            blankGroup.appendChild(cell);
        }
        boxesWrap.appendChild(blankGroup);

        card.appendChild(boxesWrap);
        container.appendChild(card);
    });

    // 3. Brain Math Section (2 Problems on Page 1)
    createBrainMathSection(container, 2, 'daily-math2-diff', 'daily-math2-type');

    // Attach compact Answer QR Code (for grading from printed A4 paper later)
    const p1Paper = document.getElementById('printable-area');
    const bmWrap = container.querySelector('.daily-brain-math-wrap');
    if (p1Paper && bmWrap && Array.isArray(bmWrap._bmAnswers)) {
        attachWorksheetAnswerQR(p1Paper, {
            t: '2',
            s: [['두뇌 수학', bmWrap._bmAnswers.map((x, idx) => [`${idx + 1}`, compactQrAnswer(x.a)])]]
        });
    }

    // ====================================================
    // PAGE 2 (뒷면): 필수 영단어 4개 + 위 4단어를 활용한 AI 어린이 영어 뉴스 기사
    // ====================================================
    let allEnglishData = [];
    for (let i = 123; i <= 145; i++) {
        const chk = document.getElementById(`daily-eng-${i}`);
        const dataVar = window[`ENGLISH_JUNIOR${i}_DATA`];
        if (chk?.checked && Array.isArray(dataVar)) {
            allEnglishData.push(...dataVar);
        }
    }

    if (allEnglishData.length === 0) {
        for (let i = 123; i <= 145; i++) {
            const dataVar = window[`ENGLISH_JUNIOR${i}_DATA`];
            if (Array.isArray(dataVar) && dataVar.length > 0) {
                allEnglishData.push(...dataVar);
            }
        }
    }

    const randomEnglish = allEnglishData.sort(() => 0.5 - Math.random()).slice(0, 4);

    const previewArea = document.querySelector('.preview-area');
    if (previewArea) {
        const page2Paper = document.createElement('div');
        page2Paper.className = 'paper daily-page-2';
        page2Paper.id = 'printable-area-page2';

        const dateText = document.getElementById('sheet-date')?.innerText || '';
        page2Paper.innerHTML = `
            <div class="worksheet-header">
                <div class="worksheet-title">초등2 오늘의 일일학습</div>
                <div class="user-info-area">
                    <div class="info-item" style="font-size: 0.95rem; font-weight: 700; white-space: nowrap;">
                        <span>날짜:</span>
                        <div class="info-line date-trace-line">
                            <span class="trace-date-text">${dateText}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div id="sheet-content-page2"></div>
        `;
        previewArea.appendChild(page2Paper);

        const page2Content = page2Paper.querySelector('#sheet-content-page2');

        // 1) English Words Section (4 words at the top of Page 2)
        const engContainer = document.createElement('div');
        engContainer.className = 'english-container';
        engContainer.style.marginTop = '2px';
        engContainer.style.marginBottom = '12px';
        engContainer.style.gap = '8px 14px';

        randomEnglish.forEach(item => {
            const card = document.createElement('div');
            card.className = 'english-card';
            card.style.padding = '7px 13px';
            card.style.gap = '5px';

            card.innerHTML = `
                <div class="english-card-header" style="padding-bottom: 3px; margin-bottom: -3px;">
                    <span class="english-card-word" style="font-size: 1.08rem;">${item.word}</span>
                    <span class="english-card-meaning" style="font-size: 0.82rem;">${item.meaning}</span>
                </div>
                <div class="english-card-body">
                    <div class="english-card-sentence" style="font-size: 0.76rem; color: #64748b; margin-bottom: 2px; font-style: italic;">
                        ${item.sentence || ''}
                    </div>
                    <div class="english-card-practice-row" style="height: 32px; background-size: 100% 8px; background-position: 0 0, 0 8px, 0 16px, 0 24px;"></div>
                </div>
            `;
            engContainer.appendChild(card);
        });
        page2Content.appendChild(engContainer);

        // 2) Example Sentences 4-Line Tracing Section (using the 4 words above)
        const sentencesContainer = document.createElement('div');
        sentencesContainer.id = 'daily-page2-sentences-container';
        page2Content.appendChild(sentencesContainer);

        renderDailyEnglishSentencesSection(sentencesContainer, randomEnglish);
    }
}

/**
 * Highlights the target vocabulary word inside its example sentence
 */
function highlightWordInExampleSentence(sentence, word) {
    if (!sentence || !word) return sentence || '';
    const clean = word.trim();
    const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b(${escaped}[a-z]*)\\b`, 'gi');
    const mark = '<span class="news-keyword-highlight">$1</span>';
    if (regex.test(sentence)) return sentence.replace(regex, mark);
    return sentence.replace(buildInflectedWordRegex(clean), mark);
}

// Finds changed forms such as "be equipped with" → "is equipped with", "pick up" → "pick you up"
function buildInflectedWordRegex(phrase) {
    const irregular = {
        be: "am|is|are|was|were|be|been|being|(?<=\\w)['’](?:m|s|re)", "one's": 'my|your|his|her|its|our|their',
        oneself: '[a-z]+sel(?:f|ves)', take: 'takes?|took|taken|taking', hold: 'holds?|held|holding',
        draw: 'draws?|drew|drawn|drawing', steal: 'steals?|stole|stolen|stealing', go: 'go|goes|went|gone|going',
        come: 'comes?|came|coming', sweep: 'sweeps?|swept|sweeping', drive: 'drives?|drove|driven|driving',
        sell: 'sells?|sold|selling', make: 'makes?|made|making', tooth: 'teeth', have: 'have|has|had|having',
        do: 'do|does|did|done|doing', write: 'writes?|wrote|written|writing', win: 'wins?|won|winning'
    };
    const fixed = ['a', 'an', 'the', 'to', 'of', 'on', 'in', 'at', 'up', 'for', 'as', 'by', 'with', 'from', 'about', 'out', 'off'];
    const parts = phrase.toLowerCase().replace(/’/g, "'").split(/\s+/)
        .map(w => w.replace(/^~/, ''))
        .filter(w => w && !['b', 'ing'].includes(w))
        .map(w => {
            if (irregular[w]) return `(?:${irregular[w]})`;
            const safe = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            if (fixed.includes(w)) return safe;
            return `${safe.length > 3 ? safe.replace(/[ey]$/, '') : safe}[a-z]*`;
        });
    // Up to 4 other words may stand between the parts
    return new RegExp(`((?<![a-z])${parts.join("(?:\\s+[\\w'’-]+){0,4}?\\s*(?<![a-z])")}(?![a-z]))`, 'i');
}

/**
 * Renders the 4 Example Sentences of the selected English words with 4-line tracing & blank writing rows
 */
function renderDailyEnglishSentencesSection(target, wordsList) {
    if (!target) return;
    target.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'daily-news-section daily-newspaper-box';

    const list = document.createElement('div');
    list.className = 'daily-news-sentences-list';

    (wordsList || []).slice(0, 4).forEach((item, idx) => {
        const sentenceText = (item.sentence && item.sentence.trim()) ? item.sentence.trim() : `${item.word}`;
        const highlightedEn = highlightWordInExampleSentence(sentenceText, item.word);

        const block = document.createElement('div');
        block.className = 'daily-news-sentence-card';

        block.innerHTML = `
            <div class="daily-news-model-row">
                <span class="daily-news-qnum">${idx + 1}</span>
                <div class="daily-news-text-group">
                    <div class="daily-news-en">${highlightedEn}</div>
                    <div class="daily-news-ko">${item.word} (${item.meaning})</div>
                </div>
            </div>
            <div class="daily-news-4line trace-row">
                <span class="daily-news-trace-text">${sentenceText}</span>
            </div>
            <div class="daily-news-4line blank-row"></div>
        `;
        list.appendChild(block);
    });

    wrap.appendChild(list);
    target.appendChild(wrap);
}

function toggleAllDailyEng(selectAll) {
    for (let i = 123; i <= 145; i++) {
        const chk = document.getElementById(`daily-eng-${i}`);
        if (chk) chk.checked = selectAll;
    }
    refreshContent();
}

// Value of an expression made of numbers, + - × ÷ and parentheses
function evalMathText(text) {
    const tokens = text.match(/\d+|[()+\-×÷]/g);
    let i = 0;
    const atom = () => {
        if (tokens[i] !== '(') return Number(tokens[i++]);
        i++;
        const v = sum();
        i++;
        return v;
    };
    const product = () => {
        let v = atom();
        while (tokens[i] === '×' || tokens[i] === '÷') v = tokens[i++] === '×' ? v * atom() : v / atom();
        return v;
    };
    const sum = () => {
        let v = product();
        while (tokens[i] === '+' || tokens[i] === '-') v = tokens[i++] === '+' ? v + product() : v - product();
        return v;
    };
    return sum();
}

// How many ways of filling the operator circles give the target
function countOperatorSolutions(expr, target) {
    const parts = expr.split(/[+\-×÷]/);
    const fill = (idx, text) => idx === parts.length
        ? (Math.abs(evalMathText(text) - target) < 1e-9 ? 1 : 0)
        : ['+', '-', '×', '÷'].reduce((acc, op) => acc + fill(idx + 1, text + op + parts[idx]), 0);
    return fill(1, parts[0]);
}

function buildMathTree(numLeaves) {
    if (numLeaves === 1) {
        let val = Math.floor(Math.random() * 20) + 2;
        return { type: 'val', value: val, html: `<span style="width: 45px; text-align: center; display: inline-block;">${val}</span>`, answerStr: val.toString() };
    }
    
    let leftLeaves = Math.floor(Math.random() * (numLeaves - 1)) + 1;
    let rightLeaves = numLeaves - leftLeaves;
    
    let left = buildMathTree(leftLeaves);
    let right = buildMathTree(rightLeaves);
    
    if (!left || !right) return null;
    
    let validOps = [];
    if (left.value + right.value > 0 && left.value + right.value <= 200) validOps.push('+');
    if (left.value - right.value > 0) validOps.push('-');
    if (left.value * right.value > 0 && left.value * right.value <= 200) validOps.push('×');
    if (right.value !== 0 && left.value % right.value === 0) validOps.push('÷');
    
    if (validOps.length === 0) return null;
    
    let op = validOps[Math.floor(Math.random() * validOps.length)];
    
    let val = 0;
    if (op === '+') val = left.value + right.value;
    if (op === '-') val = left.value - right.value;
    if (op === '×') val = left.value * right.value;
    if (op === '÷') val = left.value / right.value;
    
    let leftHtml = left.html;
    let rightHtml = right.html;
    let leftAns = left.answerStr;
    let rightAns = right.answerStr;
    
    let wrapLeft = (op === '×' || op === '÷') && (left.op === '+' || left.op === '-');
    let wrapRight = (op === '×' || op === '÷' || op === '-') && (right.op === '+' || right.op === '-');
    if (op === '÷' && (right.op === '×' || right.op === '÷')) wrapRight = true;
    
    // Print required parentheses in the question too; without them it may be unsolvable
    const parenHtml = (ch) => `<span class="bm1-paren">${ch}</span>`;
    if (wrapLeft) {
        leftAns = `(${leftAns})`;
        leftHtml = `${parenHtml('(')}${leftHtml}${parenHtml(')')}`;
    }
    if (wrapRight) {
        rightAns = `(${rightAns})`;
        rightHtml = `${parenHtml('(')}${rightHtml}${parenHtml(')')}`;
    }
    
    let circleHtml = `<span style="display: inline-block; width: 35px; height: 35px; border: 3px solid #cbd5e1; border-radius: 50%; margin: 0 10px; background: white; vertical-align: middle;"></span>`;
    
    return {
        type: 'op',
        op: op,
        value: val,
        html: `${leftHtml}${circleHtml}${rightHtml}`,
        answerStr: `${leftAns} ${op} ${rightAns}`,
        left: left,
        right: right
    };
}

function getMathOps(tree) {
    if (tree.type === 'val') return [];
    return [tree.op, ...getMathOps(tree.left), ...getMathOps(tree.right)];
}

/**
 * Builds a Brain Math Problem 2 Puzzle with +, -, ×, ÷, √, ^, !
 * - difficulty 1: 4 numbers, numbers shuffled, operators shuffled
 * - difficulty 2: 5 numbers, numbers in fixed order, operators shuffled
 * - difficulty 3: 5 numbers, numbers shuffled, operators shuffled
 */
// basicOnly: only + - × ÷ (초등3 난이도 1·2)
function buildBrainMath5Puzzle(difficulty = 2, basicOnly = false) {
    const leafCount = (difficulty === 1) ? 4 : 5;
    const keepNumberOrder = (difficulty === 2);
    const perfectSquares = [4, 9, 16, 25, 36];
    const factMap = { 2: 2, 3: 6, 4: 24 };

    function makeLeaf(allowUnary, state) {
        if (allowUnary && state.sqrtCount < 1 && Math.random() < 0.35) {
            state.sqrtCount++;
            const sq = perfectSquares[Math.floor(Math.random() * perfectSquares.length)];
            const rootVal = Math.round(Math.sqrt(sq));
            state.numbers.push(sq);
            state.ops.push('√');
            return { value: rootVal, expr: `√${sq}`, precedence: 4 };
        }
        if (allowUnary && state.factCount < 1 && Math.random() < 0.3) {
            state.factCount++;
            const base = Math.random() < 0.65 ? 3 : 4;
            state.numbers.push(base);
            state.ops.push('!');
            return { value: factMap[base], expr: `${base}!`, precedence: 4 };
        }
        const n = Math.floor(Math.random() * 11) + 2; // 2 ~ 12
        state.numbers.push(n);
        return { value: n, expr: `${n}`, precedence: 5 };
    }

    function combineNodes(left, right, state) {
        const candidates = [];
        if (left.value + right.value <= 200) {
            candidates.push({ op: '+', val: left.value + right.value, prec: 1 });
        }
        if (left.value - right.value > 0) {
            candidates.push({ op: '-', val: left.value - right.value, prec: 1 });
        }
        if (left.value * right.value <= 200 && left.value > 1 && right.value > 1) {
            candidates.push({ op: '×', val: left.value * right.value, prec: 2 });
        }
        if (right.value > 1 && left.value % right.value === 0) {
            candidates.push({ op: '÷', val: left.value / right.value, prec: 2 });
        }
        if (!basicOnly && state.powCount < 1 && left.value >= 2 && left.value <= 5 && right.value >= 2 && right.value <= 3) {
            const pVal = Math.pow(left.value, right.value);
            if (pVal <= 125) {
                candidates.push({ op: '^', val: pVal, prec: 3 });
            }
        }
        if (candidates.length === 0) return null;

        const picked = candidates[Math.floor(Math.random() * candidates.length)];
        if (picked.op === '^') state.powCount++;
        state.ops.push(picked.op);

        const lExpr = left.precedence < picked.prec ? `(${left.expr})` : left.expr;
        const rExpr = (right.precedence < picked.prec || (right.precedence === picked.prec && (picked.op === '-' || picked.op === '÷' || picked.op === '^')))
            ? `(${right.expr})`
            : right.expr;

        return {
            value: picked.val,
            expr: picked.op === '^' ? `${lExpr}^${rExpr}` : `${lExpr} ${picked.op} ${rExpr}`,
            precedence: picked.prec
        };
    }

    function buildTreeN(count, state) {
        if (count === 1) {
            return makeLeaf(!basicOnly, state);
        }
        const leftCount = Math.floor(Math.random() * (count - 1)) + 1;
        const rightCount = count - leftCount;
        const left = buildTreeN(leftCount, state);
        const right = buildTreeN(rightCount, state);
        if (!left || !right) return null;
        return combineNodes(left, right, state);
    }

    for (let attempt = 0; attempt < 1500; attempt++) {
        const state = { numbers: [], ops: [], sqrtCount: 0, factCount: 0, powCount: 0 };
        const tree = buildTreeN(leafCount, state);
        if (tree && state.numbers.length === leafCount && tree.value >= 5 && tree.value <= 180) {
            const hasAdvanced = state.ops.some(o => o === '√' || o === '!' || o === '^');
            const distinctOps = new Set(state.ops).size;
            if (basicOnly ? distinctOps >= 2 : (hasAdvanced && distinctOps >= 3)) {
                return {
                    numbers: keepNumberOrder ? [...state.numbers] : [...state.numbers].sort(() => 0.5 - Math.random()),
                    operators: [...state.ops].sort(() => 0.5 - Math.random()),
                    target: tree.value,
                    answerStr: tree.expr,
                    difficulty
                };
            }
        }
    }

    // Safe fallback
    if (basicOnly) {
        const numbers = difficulty === 1 ? [9, 3, 2, 5] : [9, 3, 2, 5, 4];
        return {
            numbers: keepNumberOrder ? numbers : shuffleFair(numbers),
            operators: difficulty === 1 ? ['×', '+', '+'] : ['×', '+', '-', '+'],
            target: difficulty === 1 ? 29 : 25,
            answerStr: difficulty === 1 ? '(9 + 3) × 2 + 5' : '(9 + 3) × 2 + 5 - 4',
            difficulty
        };
    }
    if (difficulty === 1) {
        return {
            numbers: [2, 9, 3, 5].sort(() => 0.5 - Math.random()),
            operators: ['√', '!', '×', '+'].sort(() => 0.5 - Math.random()),
            target: 23,
            answerStr: '(√9 + 3!) × 2 + 5',
            difficulty
        };
    }
    return {
        numbers: keepNumberOrder ? [9, 3, 2, 5, 4] : [9, 3, 2, 5, 4].sort(() => 0.5 - Math.random()),
        operators: ['√', '!', '×', '+', '-'].sort(() => 0.5 - Math.random()),
        target: 23,
        answerStr: '(√9 + 3!) × 2 + 5 - 4',
        difficulty
    };
}

function resolveBrainMath2Key(typeSelectId = 'daily-math2-type') {
    const val = document.getElementById(typeSelectId)?.value || 'auto';
    if (val !== 'auto') return val;
    const keys = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
    return keys[Math.floor(Math.random() * keys.length)];
}

const BRAIN_MATH2_META = {
    mon: { title: '숫자·기호 조합' },
    tue: { title: '달력 맞추기' },
    wed: { title: '켄켄 (연산 스도쿠)' },
    thu: { title: '숫자 피라미드' },
    fri: { title: '그림 연립방정식' },
    sat: { title: '비밀 번호 풀기' },
    sun: { title: '거꾸로 계산 터널' }
};

/**
 * Counts KenKen solutions (stops at 2) so only puzzles with a single answer are printed
 */
function countKenKenSolutions(N, cages) {
    const vals = Array(N * N).fill(0);
    const cageOk = ({ cells, clue }) => {
        const v = cells.map(i => vals[i]);
        const target = parseInt(clue, 10);
        const hi = Math.max(...v), lo = Math.min(...v);
        switch (clue.slice(-1)) {
            case '+': return v.reduce((x, y) => x + y, 0) === target;
            case '×': return v.reduce((x, y) => x * y, 1) === target;
            case '-': return hi - lo === target;
            case '÷': return hi === lo * target;
            default: return v[0] === target;
        }
    };
    const fill = (idx) => {
        if (idx === N * N) return cages.every(cageOk) ? 1 : 0;
        const r = Math.floor(idx / N), c = idx % N;
        let found = 0;
        for (let v = 1; v <= N && found < 2; v++) {
            let clash = false;
            for (let k = 0; k < c; k++) if (vals[r * N + k] === v) clash = true;
            for (let k = 0; k < r; k++) if (vals[k * N + c] === v) clash = true;
            if (clash) continue;
            vals[idx] = v;
            found += fill(idx + 1);
        }
        vals[idx] = 0;
        return found;
    };
    return fill(0);
}

function buildRotatingBrainMath2Element(puzzleKey, isElem3) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const row2 = document.createElement('div');
    row2.className = 'daily-math-row2';

    // 달력 맞추기 (심화 3유형: 십자 역산 / 달 넘김 요일 / N일 뒤 요일)
    if (puzzleKey === 'tue') {
        const calMode = pick(['cross_reverse', 'next_month', 'days_later']);
        const days = ['일', '월', '화', '수', '목', '금', '토'];

        if (calMode === 'cross_reverse') {
            const center = Math.floor(Math.random() * 14) + 9; // 9..22
            const totalSum = center * 5;
            const top = center - 7, bot = center + 7, left = center - 1, right = center + 1;
            const cell = () => `<div class="bm-cal-cell blank"></div>`;
            row2.innerHTML = `
                <div class="bm5-top-row">
                    <span class="daily-math-qbadge">2</span>
                    <span class="bm-puzzle-badge cal">📅 달력 십자(+) 역산 퍼즐</span>
                    <span class="bm-puzzle-desc">달력에서 십자(+) 모양 다섯 칸의 합이 <b>${totalSum}</b>입니다. 다섯 숫자를 모두 찾아보세요!</span>
                </div>
                <div class="bm-cal-wrap">
                    <div class="bm-cal-cross">
                        <div class="bm-cal-empty"></div>${cell()}<div class="bm-cal-empty"></div>
                        ${cell()}${cell()}${cell()}
                        <div class="bm-cal-empty"></div>${cell()}<div class="bm-cal-empty"></div>
                    </div>
                    <div class="bm-cal-qbox">
                        <div style="font-size:0.95rem;"><b>다섯 칸의 합 = ${totalSum}</b></div>
                        <div style="font-size:0.78rem; color:#64748b;">(달력의 위·아래는 7 차이, 양옆은 1 차이!)</div>
                    </div>
                </div>
            `;
            row2._answerLabel = '2번 · 달력 십자(+) 역산';
            row2._answerText = `가운데 ${center} (${totalSum}÷5) / 위 ${top}, 왼 ${left}, 오른 ${right}, 아래 ${bot}`;
            return row2;
        }

        if (calMode === 'next_month') {
            const months = [
                { m: 3, len: 31 }, { m: 4, len: 30 }, { m: 5, len: 31 },
                { m: 6, len: 30 }, { m: 7, len: 31 }, { m: 8, len: 31 },
                { m: 9, len: 30 }, { m: 10, len: 31 }, { m: 11, len: 30 }
            ];
            const picked = pick(months);
            const startDay = Math.floor(Math.random() * 14) + 12; // 12..25
            const nextDay = Math.floor(Math.random() * 18) + 3;   // 3..20
            const startDowIdx = Math.floor(Math.random() * 7);
            const diffDays = (picked.len - startDay) + nextDay;
            const targetDow = days[(startDowIdx + diffDays) % 7];
            row2.innerHTML = `
                <div class="bm5-top-row">
                    <span class="daily-math-qbadge">2</span>
                    <span class="bm-puzzle-badge cal">📅 달력 요일 맞추기 (달 넘김)</span>
                </div>
                <div class="bm-cal-wordq">
                    <div class="bm-cal-text">
                        <b>${picked.m}월 ${startDay}일</b>이 <b>${days[startDowIdx]}요일</b>입니다. 다음 달 <b>${picked.m + 1}월 ${nextDay}일</b>은 무슨 요일일까요?
                        <span style="font-size:0.82rem; color:#64748b;">(${picked.m}월은 ${picked.len}일까지)</span>
                    </div>
                    <div class="bm-cal-week-strip">
                        ${days.map(d => `<span class="bm-dow-pill ${d === '일' ? 'sun' : d === '토' ? 'sat' : ''}">${d}</span>`).join('')}
                    </div>
                    <div class="bm-inline-ans" style="margin-top:4px;">정답: <span class="bm-blank-box"></span> 요일</div>
                </div>
            `;
            row2._answerLabel = '2번 · 달력 요일(달 넘김)';
            row2._answerText = `${targetDow}요일 (총 ${diffDays}일 후, 7로 나눈 나머지 ${diffDays % 7})`;
            return row2;
        }

        // days_later: e.g., 100일 뒤, 50일 뒤, 123일 뒤
        const startDowIdx = Math.floor(Math.random() * 7);
        const daysLater = isElem3 ? pick([50, 75, 100, 120, 150, 200]) : pick([30, 45, 50, 60, 100]);
        const targetDow = days[(startDowIdx + daysLater) % 7];
        row2.innerHTML = `
            <div class="bm5-top-row">
                <span class="daily-math-qbadge">2</span>
                <span class="bm-puzzle-badge cal">📅 달력 · ${daysLater}일 뒤 요일</span>
            </div>
            <div class="bm-cal-wordq">
                <div class="bm-cal-text">
                    오늘이 <b>${days[startDowIdx]}요일</b>이라면, 정확히 <b>${daysLater}일 뒤</b>는 무슨 요일일까요?
                </div>
                <div class="bm-cal-week-strip">
                    ${days.map(d => `<span class="bm-dow-pill ${d === '일' ? 'sun' : d === '토' ? 'sat' : ''}">${d}</span>`).join('')}
                </div>
                <div class="bm-inline-ans" style="margin-top:4px;">정답: <span class="bm-blank-box"></span> 요일</div>
            </div>
        `;
        row2._answerLabel = `2번 · ${daysLater}일 뒤 요일`;
        row2._answerText = `${targetDow}요일 (${daysLater} ÷ 7 나머지 ${daysLater % 7})`;
        return row2;
    }

    // 켄켄 (KenKen · 연산 스도쿠) — 초등2·초등3 모두 풀기 딱 좋은 3×3
    if (puzzleKey === 'wed') {
        const N = 3;
        let grid, cellToCage, cageClues, cageList;
        do {
        // 1. Build a randomized Latin square
        grid = N === 3
            ? [[1, 2, 3], [2, 3, 1], [3, 1, 2]]
            : [[1, 2, 3, 4], [2, 3, 4, 1], [3, 4, 1, 2], [4, 1, 2, 3]];
        // Shuffle rows
        grid.sort(() => 0.5 - Math.random());
        // Shuffle columns
        const colPerm = Array.from({ length: N }, (_, i) => i).sort(() => 0.5 - Math.random());
        grid = grid.map(row => colPerm.map(c => row[c]));
        // Relabel digits 1..N
        const labelPerm = Array.from({ length: N }, (_, i) => i + 1).sort(() => 0.5 - Math.random());
        grid = grid.map(row => row.map(v => labelPerm[v - 1]));

        // 2. Curated connected cage partition templates (cell index = r*N + c)
        const templates3 = [
            [[0, 1], [2, 5], [3, 6], [4, 7], [8]],
            [[0, 3], [1, 2], [4], [5, 8], [6, 7]],
            [[0, 1, 3], [2, 5], [4, 7], [6], [8]],
            [[0], [1, 4], [2, 5], [3, 6, 7], [8]]
        ];
        const templates4 = [
            [[0, 1], [2, 3], [4, 8], [5, 6], [7, 11], [9, 13], [10, 14, 15], [12]],
            [[0, 4], [1, 2], [3, 7], [5, 9], [6, 10], [8, 12], [11], [13, 14, 15]],
            [[0, 1, 4], [2, 6], [3, 7], [5, 9], [8, 12, 13], [10, 11], [14, 15]],
            [[0, 1], [2, 6, 7], [3], [4, 5], [8, 9], [10, 14], [11, 15], [12, 13]]
        ];
        const cages = pick(N === 3 ? templates3 : templates4);

        cellToCage = {};
        cageClues = {};
        cageList = [];
        cages.forEach((cells, ci) => {
            const sortedCells = [...cells].sort((a, b) => a - b);
            sortedCells.forEach(idx => { cellToCage[idx] = ci; });
            const vals = sortedCells.map(idx => grid[Math.floor(idx / N)][idx % N]);
            let clue = '';
            if (vals.length === 1) {
                clue = `${vals[0]}`;
            } else if (vals.length === 2) {
                const [a, b] = vals;
                const hi = Math.max(a, b), lo = Math.min(a, b);
                const opts = [
                    `${a + b}+`,
                    `${hi - lo}-`,
                    `${a * b}×`
                ];
                if (lo > 0 && hi % lo === 0 && hi / lo >= 2) {
                    opts.push(`${hi / lo}÷`);
                }
                clue = pick(opts);
            } else {
                const prod = vals.reduce((acc, v) => acc * v, 1);
                const sum = vals.reduce((acc, v) => acc + v, 0);
                clue = (prod <= 24 && Math.random() < 0.5) ? `${prod}×` : `${sum}+`;
            }
            cageClues[sortedCells[0]] = clue;
            cageList.push({ cells: sortedCells, clue });
        });
        } while (countKenKenSolutions(N, cageList) !== 1);

        // Build HTML cells with thick cage boundaries and thin inner lines
        let cellsHtml = '';
        for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
                const idx = r * N + c;
                const ci = cellToCage[idx];
                const topB = (r === 0 || cellToCage[(r - 1) * N + c] !== ci) ? 'cage-t' : 'inner-t';
                const botB = (r === N - 1 || cellToCage[(r + 1) * N + c] !== ci) ? 'cage-b' : 'inner-b';
                const leftB = (c === 0 || cellToCage[r * N + (c - 1)] !== ci) ? 'cage-l' : 'inner-l';
                const rightB = (c === N - 1 || cellToCage[r * N + (c + 1)] !== ci) ? 'cage-r' : 'inner-r';
                const clueText = cageClues[idx] || '';
                cellsHtml += `<div class="bm-kk-cell ${topB} ${botB} ${leftB} ${rightB}">${clueText ? `<span class="bm-kk-clue">${clueText}</span>` : ''}</div>`;
            }
        }

        row2.innerHTML = `
            <div class="bm5-top-row">
                <span class="daily-math-qbadge">2</span>
                <span class="bm-puzzle-badge magic">🧩 ${N}×${N} 켄켄 (연산 스도쿠)</span>
                <span class="bm-puzzle-desc">가로·세로에 <b>1~${N}</b>이 겹치지 않게 넣고, 굵은 선 칸의 연산 결과를 맞추세요!</span>
            </div>
            <div class="bm-kk-wrap">
                <div class="bm-kk-grid k${N}">${cellsHtml}</div>
                <div class="bm-magic-tip">
                    <div><b>규칙 2가지</b></div>
                    <div style="font-size:0.78rem; color:#475569; margin-top:4px;">
                        ① 가로·세로에 <b>1~${N}</b> 한 번씩만!<br>
                        ② 굵은 테두리 묶음의 숫자를<br>
                        기호(<b>+ − × ÷</b>)대로 계산해<br>
                        왼쪽 위 숫자를 만드세요!
                    </div>
                </div>
            </div>
        `;
        row2._answerLabel = `2번 · ${N}×${N} 켄켄`;
        row2._answerText = grid.map(r => `[${r.join(', ')}]`).join(' / ');
        return row2;
    }

    // 목요일: 4층 숫자 피라미드
    if (puzzleKey === 'thu') {
        const maxBase = isElem3 ? 9 : 6;
        const b = Array.from({ length: 4 }, () => Math.floor(Math.random() * maxBase) + 1);
        const r2 = [b[0] + b[1], b[1] + b[2], b[2] + b[3]];
        const r1 = [r2[0] + r2[1], r2[1] + r2[2]];
        const r0 = [r1[0] + r1[1]];
        const rows = [r0, r1, r2, b];
        // Keep enough clues to solve uniquely & cleanly
        const showSet = new Set(pick([
            ['0-0', '2-0', '2-2', '3-1'],
            ['1-0', '2-1', '3-0', '3-3'],
            ['0-0', '1-1', '3-0', '3-2'],
            ['1-0', '1-1', '2-0', '3-3']
        ]));
        const pyrHtml = rows.map((row, ri) =>
            `<div class="bm-pyr-row">${row.map((val, ci) => {
                const shown = showSet.has(`${ri}-${ci}`);
                return `<div class="bm-pyr-cell ${shown ? '' : 'blank'}">${shown ? val : ''}</div>`;
            }).join('')}</div>`
        ).join('');
        row2.innerHTML = `
            <div class="bm5-top-row">
                <span class="daily-math-qbadge">2</span>
                <span class="bm-puzzle-badge pyr">🔺 숫자 피라미드</span>
                <span class="bm-puzzle-desc">아래 <b>두 칸의 합</b>이 바로 위 칸의 수가 됩니다. 빈칸을 모두 채우세요!</span>
            </div>
            <div class="bm-pyr-wrap">${pyrHtml}</div>
        `;
        row2._answerLabel = '2번 · 숫자 피라미드';
        row2._answerText = rows.map((r, i) => `${i + 1}층: ${r.join(', ')}`).join(' / ');
        return row2;
    }

    // 금요일: 3원 그림 연립방정식 + 복합식 계산
    if (puzzleKey === 'fri') {
        const symSets = [
            ['★', '▲', '●'],
            ['🍎', '🍌', '🍇'],
            ['◆', '♥', '■']
        ];
        const [s1, s2, s3] = pick(symSets);
        let a, b, c;
        do {
            a = Math.floor(Math.random() * 6) + 3; // 3..8
            b = Math.floor(Math.random() * 6) + 2; // 2..7
            c = Math.floor(Math.random() * 7) + 2; // 2..8
        } while (a === b || b === c || a === c || a * b - c <= 0);

        if (isElem3) {
            // Challenging 3-variable simultaneous equations (uniquely solvable!)
            // ① + ② - 2×③ = 2×b
            const eq1 = a + a + b;
            const eq2 = b + c + c;
            const eq3 = a + c;
            const finalVal = a * b - c;
            row2.innerHTML = `
                <div class="bm5-top-row">
                    <span class="daily-math-qbadge">2</span>
                    <span class="bm-puzzle-badge sym">🔷 3원 그림 연립방정식</span>
                    <span class="bm-puzzle-desc">세 식을 모두 만족하는 그림 값을 찾아 <b>마지막 식</b>을 계산하세요!</span>
                </div>
                <div class="bm-sym-wrap">
                    <div class="bm-sym-eqs">
                        <div class="bm-sym-eq"><span>①</span> <b>${s1} + ${s1} + ${s2}</b> = <span class="bm-sym-res">${eq1}</span></div>
                        <div class="bm-sym-eq"><span>②</span> <b>${s2} + ${s3} + ${s3}</b> = <span class="bm-sym-res">${eq2}</span></div>
                        <div class="bm-sym-eq"><span>③</span> <b>${s1} + ${s3}</b> = <span class="bm-sym-res">${eq3}</span></div>
                    </div>
                    <div class="bm-sym-ans">
                        <div class="bm-inline-ans" style="font-size:0.86rem;">${s1}=<span class="bm-blank-box sm"></span> ${s2}=<span class="bm-blank-box sm"></span> ${s3}=<span class="bm-blank-box sm"></span></div>
                        <div class="bm-inline-ans bm-sym-final"><b>${s1} × ${s2} - ${s3}</b> = <span class="bm-blank-box"></span></div>
                    </div>
                </div>
            `;
            row2._answerLabel = '2번 · 그림 연립방정식';
            row2._answerText = `${s1}=${a}, ${s2}=${b}, ${s3}=${c} / 식 = ${finalVal} (${a}×${b}-${c})`;
            return row2;
        }

        // 초등2: 3변수 단계형 연립방정식 + 복합식
        const eq1 = a + a;
        const eq2 = a + b + b;
        const eq3 = a + b + c;
        const finalVal = a + b * c;
        row2.innerHTML = `
            <div class="bm5-top-row">
                <span class="daily-math-qbadge">2</span>
                <span class="bm-puzzle-badge sym">🔷 그림 연립방정식</span>
                <span class="bm-puzzle-desc">그림 값을 순서대로 구해 <b>마지막 식(곱셈 먼저!)</b>을 계산하세요.</span>
            </div>
            <div class="bm-sym-wrap">
                <div class="bm-sym-eqs">
                    <div class="bm-sym-eq"><span>①</span> <b>${s1} + ${s1}</b> = <span class="bm-sym-res">${eq1}</span></div>
                    <div class="bm-sym-eq"><span>②</span> <b>${s1} + ${s2} + ${s2}</b> = <span class="bm-sym-res">${eq2}</span></div>
                    <div class="bm-sym-eq"><span>③</span> <b>${s1} + ${s2} + ${s3}</b> = <span class="bm-sym-res">${eq3}</span></div>
                </div>
                <div class="bm-sym-ans">
                    <div class="bm-inline-ans" style="font-size:0.86rem;">${s1}=<span class="bm-blank-box sm"></span> ${s2}=<span class="bm-blank-box sm"></span> ${s3}=<span class="bm-blank-box sm"></span></div>
                    <div class="bm-inline-ans bm-sym-final"><b>${s1} + ${s2} × ${s3}</b> = <span class="bm-blank-box"></span></div>
                </div>
            </div>
        `;
        row2._answerLabel = '2번 · 그림 연립방정식';
        row2._answerText = `${s1}=${a}, ${s2}=${b}, ${s3}=${c} / 식 = ${finalVal} (${a}+${b}×${c})`;
        return row2;
    }

    // 토요일: 비밀 번호 풀기 (Crack the Code 3자리)
    if (puzzleKey === 'sat') {
        const digitsPool = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => 0.5 - Math.random());
        const [A, B, C, W1, W2, W3] = digitsPool; // secret is [A, B, C]
        const hints = [
            { nums: [A, W1, W2], text: '숫자 1개가 맞고, <b>자리도 맞음</b>' },
            { nums: [W1, C, W3], text: '숫자 1개가 맞지만, <b>자리는 다름</b>' },
            { nums: [B, W3, A], text: '숫자 2개가 맞지만, <b>자리는 모두 다름</b>' },
            { nums: [W1, W2, W3], text: '맞는 숫자가 <b>하나도 없음</b>' }
        ];
        row2.innerHTML = `
            <div class="bm5-top-row">
                <span class="daily-math-qbadge">2</span>
                <span class="bm-puzzle-badge code">🔐 비밀 번호 풀기</span>
                <span class="bm-puzzle-desc">힌트를 보고 <b>세 자리 비밀 번호</b>(서로 다른 숫자)를 찾아 자물쇠를 열어 보세요!</span>
            </div>
            <div class="bm-code-wrap">
                <div class="bm-code-hints">
                    ${hints.map(h => `
                        <div class="bm-code-row">
                            <span class="bm-code-digits">${h.nums.map(n => `<span>${n}</span>`).join('')}</span>
                            <span class="bm-code-text">${h.text}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="bm-code-ans">
                    <span class="bm-code-lock">🔒 암호</span>
                    <div class="bm-code-boxes"><span></span><span></span><span></span></div>
                </div>
            </div>
        `;
        row2._answerLabel = '2번 · 비밀 번호 풀기';
        row2._answerText = `${A} ${B} ${C} (1번째 자리 ${A}, 2번째 ${B}, 3번째 ${C})`;
        return row2;
    }

    // 일요일: 거꾸로 계산 터널 (역산)
    if (puzzleKey === 'sun') {
        const start = Math.floor(Math.random() * (isElem3 ? 9 : 6)) + 3;
        const mul = pick([2, 3, 4]);
        const add = Math.floor(Math.random() * 8) + 2;
        const sub = Math.floor(Math.random() * 5) + 1;
        const step1 = start * mul;
        const step2 = step1 + add;
        const end = step2 - sub;
        row2.innerHTML = `
            <div class="bm5-top-row">
                <span class="daily-math-qbadge">2</span>
                <span class="bm-puzzle-badge tunnel">↩️ 거꾸로 계산 터널</span>
                <span class="bm-puzzle-desc">오른쪽 끝 결과에서 <b>반대로 계산</b>하며 처음 수(□)를 찾아보세요!</span>
            </div>
            <div class="bm-tunnel-wrap">
                <div class="bm-tunnel-box start">?</div>
                <span class="bm-tunnel-op">→ <b>×${mul}</b> →</span>
                <div class="bm-tunnel-box mid"></div>
                <span class="bm-tunnel-op">→ <b>+${add}</b> →</span>
                <div class="bm-tunnel-box mid"></div>
                <span class="bm-tunnel-op">→ <b>-${sub}</b> →</span>
                <div class="bm-tunnel-box end">${end}</div>
            </div>
        `;
        row2._answerLabel = '2번 · 거꾸로 계산 터널';
        row2._answerText = `처음 수 ${start} (거꾸로: ${end} + ${sub} = ${step2} → ${step2} - ${add} = ${step1} → ${step1} ÷ ${mul} = ${start})`;
        return row2;
    }

    return null;
}

/**
 * Brain Math Section for Daily Study
 * Problem 1: 4 numbers, fill in +, -, ×, ÷ in circles to match target
 * Problem 2: Rotating daily puzzle (Mon=5-number combo, Tue=Calendar, Wed=Magic square, Thu=Pyramid, Fri=Symbol eq, Sat=Code breaker, Sun=Reverse tunnel)
 */
function createBrainMathSection(container, problemCount = 2, diffSelectId = 'daily-math2-diff', typeSelectId = 'daily-math2-type') {
    const math2Diff = parseInt(document.getElementById(diffSelectId)?.value || '2', 10);
    const puzzleKey = resolveBrainMath2Key(typeSelectId);
    const meta = BRAIN_MATH2_META[puzzleKey] || BRAIN_MATH2_META.mon;
    const isElem3 = typeSelectId.startsWith('elem3');
    const numCount = (math2Diff === 1) ? 4 : 5;
    const orderText = (math2Diff === 2) ? '순서대로' : '순서 자유';

    const sectionWrap = document.createElement('div');
    sectionWrap.className = 'daily-brain-math-wrap';

    const subtitle = puzzleKey === 'mon'
        ? `(1번: 기호 넣기 / 2번 ${meta.title}: 난이도 ${math2Diff}, 숫자 ${numCount}개 ${orderText})`
        : `(1번: 기호 넣기 / 2번 · ${meta.title})`;

    const header = document.createElement('div');
    header.className = 'daily-sec-header';
    header.innerHTML = `
        <div style="display:flex; align-items:center; gap:6px; flex:1; min-width:0; flex-wrap:wrap;">
            <i class="fas fa-calculator" style="color:#2563eb;"></i>
            <span>두뇌 회전 연산 퀴즈</span>
            <span style="font-size:0.78rem; font-weight:600; color:#64748b;">${subtitle}</span>
        </div>
        <button type="button" class="elem3-ans-toggle-btn no-print" onclick="toggleBrainMathAnswers(this)">
            <i class="fas fa-eye"></i> 정답 보기
        </button>
    `;
    sectionWrap.appendChild(header);

    const problemsContainer = document.createElement('div');
    problemsContainer.style.display = 'flex';
    problemsContainer.style.flexDirection = 'column';
    problemsContainer.style.gap = '8px';
    problemsContainer.style.padding = '10px 14px';
    problemsContainer.style.backgroundColor = '#f8fafc';
    problemsContainer.style.borderRadius = '12px';
    problemsContainer.style.border = '1.5px dashed #cbd5e1';

    // --- Problem 1: 4 numbers with empty operator circles ---
    let puzzle1 = null;
    let attempts = 0;
    while (!puzzle1 && attempts < 2000) {
        attempts++;
        let tree = buildMathTree(4);
        if (tree && tree.value > 0 && tree.value <= 150) {
            // 초등3: brackets would give the grouping away, so only use problems that need none
            if (isElem3 && tree.answerStr.includes('(')) continue;
            let opSet = new Set(getMathOps(tree));
            if (opSet.size >= 2 && (opSet.has('×') || opSet.has('÷')) && countOperatorSolutions(tree.answerStr, tree.value) === 1) {
                puzzle1 = {
                    html: tree.html,
                    result: tree.value,
                    answerStr: tree.answerStr
                };
            }
        }
    }

    if (!puzzle1) {
        puzzle1 = {
            html: `<span style="width: 45px; text-align: center; display: inline-block;">10</span><span style="display: inline-block; width: 35px; height: 35px; border: 3px solid #cbd5e1; border-radius: 50%; margin: 0 10px; background: white; vertical-align: middle;"></span><span style="width: 45px; text-align: center; display: inline-block;">2</span><span style="display: inline-block; width: 35px; height: 35px; border: 3px solid #cbd5e1; border-radius: 50%; margin: 0 10px; background: white; vertical-align: middle;"></span><span style="width: 45px; text-align: center; display: inline-block;">5</span>`,
            result: 25,
            answerStr: "10 ÷ 2 × 5"
        };
    }

    const row1 = document.createElement('div');
    row1.className = 'daily-math-row1';
    row1.innerHTML = `
        <span class="daily-math-qbadge">1</span>
        ${puzzle1.html}
        <span style="margin: 0 12px;">=</span>
        <span style="width: 50px; text-align: center; color: var(--accent-blue);">${puzzle1.result}</span>
    `;
    problemsContainer.appendChild(row1);

    // --- Problem 2: Rotating weekday brain teaser ---
    const bmAnswers = [
        { l: '1번 · 기호 넣기', a: `${puzzle1.answerStr} = ${puzzle1.result}` }
    ];
    if (problemCount >= 2) {
        const rotatingRow2 = (puzzleKey !== 'mon') ? buildRotatingBrainMath2Element(puzzleKey, isElem3) : null;
        if (rotatingRow2) {
            problemsContainer.appendChild(rotatingRow2);
            bmAnswers.push({ l: rotatingRow2._answerLabel || '2번 퍼즐', a: rotatingRow2._answerText || '' });
        } else {
            const puzzle2 = buildBrainMath5Puzzle(math2Diff, isElem3 && math2Diff < 3);
            const opHelp = { '√': '√49 = 7 (7×7=49)', '!': '5! = 5×4×3×2×1', '^': '2^4 = 2×2×2×2' };
            const helpText = isElem3 ? Object.keys(opHelp).filter(o => puzzle2.operators.includes(o)).map(o => opHelp[o]).join('  |  ') : '';
            const opLabels = {
                '^': '^ (거듭제곱)',
                '√': '√ (루트)',
                '!': '! (팩토리얼)'
            };

            const numChips = puzzle2.numbers.map(n => `<span class="bm5-num-chip">${n}</span>`).join(math2Diff === 2 ? '<span style="color:#94a3b8; font-weight:800; font-size:0.75rem;">→</span>' : '');
            const opChips = puzzle2.operators.map(o => `<span class="bm5-op-chip">${opLabels[o] || o}</span>`).join('');
            const numPoolLabel = (math2Diff === 1) ? '숫자 4개(섞임)' : (math2Diff === 2) ? '숫자 5개(순서고정)' : '숫자 5개(섞임)';

            const row2 = document.createElement('div');
            row2.className = 'daily-math-row2';
            row2.innerHTML = `
                <div class="bm5-top-row">
                    <span class="daily-math-qbadge">2</span>
                    <div class="bm5-pool-group">
                        <span class="bm5-label">${numPoolLabel}</span>
                        <div class="bm5-chips">${numChips}</div>
                    </div>
                    <div class="bm5-pool-group">
                        <span class="bm5-label">사용 기호(섞임)</span>
                        <div class="bm5-chips">${opChips}<span class="bm5-paren-chip">( ) 괄호 자유</span></div>
                    </div>
                </div>
                ${helpText ? `<div class="bm5-op-help">기호 뜻: ${helpText}</div>` : ''}
                <div class="bm5-answer-row">
                    <span class="bm5-eq-label">식:</span>
                    <div class="bm5-write-line"></div>
                    <span class="bm5-eq-sign">=</span>
                    <span class="bm5-target-badge">${puzzle2.target}</span>
                </div>
            `;
            problemsContainer.appendChild(row2);
            bmAnswers.push({ l: '2번 · 숫자·기호 조합 (다른 식도 정답)', a: `예: ${puzzle2.answerStr} = ${puzzle2.target}` });
        }
    }

    const ansKeyBox = document.createElement('div');
    ansKeyBox.className = 'bm-answer-key no-print';
    ansKeyBox.innerHTML = bmAnswers.map(it =>
        `<div><i class="fas fa-check-circle"></i> <b>${it.l}:</b> ${it.a}</div>`
    ).join('');
    problemsContainer.appendChild(ansKeyBox);

    sectionWrap._bmAnswers = bmAnswers;
    sectionWrap.appendChild(problemsContainer);
    container.appendChild(sectionWrap);
}

function toggleBrainMathAnswers(btn) {
    const wrap = btn.closest('.daily-brain-math-wrap');
    if (!wrap) return;
    const isShown = wrap.classList.toggle('show-answers');
    btn.innerHTML = isShown
        ? '<i class="fas fa-eye-slash"></i> 정답 숨기기'
        : '<i class="fas fa-eye"></i> 정답 보기';
}

function encodeAnswerPayload(payload) {
    const jsonStr = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(jsonStr);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function getAnswerViewerBaseUrl() {
    if (location.protocol === 'http:' || location.protocol === 'https:') {
        return location.origin + location.pathname.replace(/[^/]*$/, '') + 'answer.html';
    }
    return 'https://joeykor.github.io/study_print/answer.html';
}

function compactQrAnswer(str) {
    // Keep the QR URL short by dropping only the trailing explanation, e.g. "15 m/s (3 × 5 = 15)".
    // Parentheses inside the answer itself, e.g. "(2 + 3) × 4 = 20", must stay.
    const text = String(str || '').replace(/\s+/g, ' ').trim();
    if (!text.endsWith(')')) return text;
    let depth = 0;
    for (let i = text.length - 1; i > 0; i--) {
        if (text[i] === ')') depth++;
        else if (text[i] === '(' && --depth === 0) {
            return text[i - 1] === ' ' ? text.slice(0, i).trim() : text;
        }
    }
    return text;
}

function createQrBadgeElement(payload, labelText = '정답 QR') {
    const encoded = encodeAnswerPayload(payload);
    const url = `${getAnswerViewerBaseUrl()}?d=${encoded}`;

    const badge = document.createElement('div');
    badge.className = 'ws-answer-qr-badge inline-qr';
    badge.title = '스마트폰으로 스캔하면 이 학습지의 정답지가 열립니다';
    badge.innerHTML = `<div class="ws-qr-canvas"></div><div class="ws-qr-label">${labelText}</div>`;

    const qrTarget = badge.querySelector('.ws-qr-canvas');
    if (typeof QRCode !== 'undefined' && qrTarget) {
        try {
            new QRCode(qrTarget, {
                text: url,
                width: 168,
                height: 168,
                colorDark: '#000000',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.L
            });
        } catch (e) {
            badge.style.display = 'none';
        }
    } else {
        badge.style.display = 'none';
    }
    return badge;
}

function attachWorksheetAnswerQR(paperEl, payload) {
    if (!paperEl || !payload) return;
    const oldQr = paperEl.querySelector('.ws-answer-qr-badge');
    if (oldQr) oldQr.remove();

    const badge = createQrBadgeElement(payload, '정답 QR');
    badge.classList.remove('inline-qr');
    paperEl.appendChild(badge);
}

/**
 * Combined Jo Zombie / Jo Wun Daily Study Section (숫자쓰기, 알파벳쓰기, 한글쓰기)
 */
const CHILD_ALPHABET_PHONICS = {
    A: { word: 'Apple', emoji: '🍎' },
    B: { word: 'Bear', emoji: '🐻' },
    C: { word: 'Cat', emoji: '🐱' },
    D: { word: 'Dog', emoji: '🐶' },
    E: { word: 'Elephant', emoji: '🐘' },
    F: { word: 'Fish', emoji: '🐟' },
    G: { word: 'Grape', emoji: '🍇' },
    H: { word: 'House', emoji: '🏠' },
    I: { word: 'Ice cream', emoji: '🍦' },
    J: { word: 'Juice', emoji: '🧃' },
    K: { word: 'Kite', emoji: '🪁' },
    L: { word: 'Lion', emoji: '🦁' },
    M: { word: 'Monkey', emoji: '🐵' },
    N: { word: 'Nest', emoji: '🪺' },
    O: { word: 'Orange', emoji: '🍊' },
    P: { word: 'Penguin', emoji: '🐧' },
    Q: { word: 'Queen', emoji: '👑' },
    R: { word: 'Rabbit', emoji: '🐰' },
    S: { word: 'Sun', emoji: '☀️' },
    T: { word: 'Tree', emoji: '🌳' },
    U: { word: 'Umbrella', emoji: '☂️' },
    V: { word: 'Violin', emoji: '🎻' },
    W: { word: 'Watermelon', emoji: '🍉' },
    X: { word: 'Xylophone', emoji: '🎵' },
    Y: { word: 'Yacht', emoji: '⛵' },
    Z: { word: 'Zebra', emoji: '🦓' }
};

const CHILD_HANGEUL_WORDS = [
    // 동물 / 곤충 / 바다생물 (친근한 2글자)
    { word: '나비', emoji: '🦋' },
    { word: '토끼', emoji: '🐰' },
    { word: '사자', emoji: '🦁' },
    { word: '오리', emoji: '🦆' },
    { word: '기린', emoji: '🦒' },
    { word: '하마', emoji: '🦛' },
    { word: '악어', emoji: '🐊' },
    { word: '고래', emoji: '🐳' },
    { word: '상어', emoji: '🦈' },
    { word: '사슴', emoji: '🦌' },
    { word: '돼지', emoji: '🐷' },
    { word: '개미', emoji: '🐜' },
    { word: '꿀벌', emoji: '🐝' },
    { word: '거북', emoji: '🐢' },
    { word: '여우', emoji: '🦊' },
    { word: '판다', emoji: '🐼' },
    { word: '늑대', emoji: '🐺' },
    { word: '펭귄', emoji: '🐧' },
    { word: '참새', emoji: '🐦' },
    { word: '제비', emoji: '🐦' },
    { word: '까치', emoji: '🐦' },
    { word: '부엉', emoji: '🦉' },
    { word: '젖소', emoji: '🐄' },
    { word: '백조', emoji: '🦢' },
    { word: '표범', emoji: '🐆' },
    { word: '치타', emoji: '🐆' },
    { word: '낙타', emoji: '🐪' },
    { word: '수달', emoji: '🦦' },
    { word: '물범', emoji: '🦭' },
    { word: '문어', emoji: '🐙' },
    { word: '꽃게', emoji: '🦀' },
    { word: '조개', emoji: '🐚' },
    { word: '소라', emoji: '🐚' },
    { word: '붕어', emoji: '🐟' },
    { word: '잉어', emoji: '🎏' },

    // 과일 / 채소 (맛있고 친근한 2글자)
    { word: '사과', emoji: '🍎' },
    { word: '포도', emoji: '🍇' },
    { word: '수박', emoji: '🍉' },
    { word: '딸기', emoji: '🍓' },
    { word: '오이', emoji: '🥒' },
    { word: '당근', emoji: '🥕' },
    { word: '감자', emoji: '🥔' },
    { word: '양파', emoji: '🧅' },
    { word: '버섯', emoji: '🍄' },
    { word: '호박', emoji: '🎃' },
    { word: '가지', emoji: '🍆' },
    { word: '배추', emoji: '🥬' },
    { word: '마늘', emoji: '🧄' },
    { word: '피망', emoji: '🫑' },
    { word: '레몬', emoji: '🍋' },
    { word: '자두', emoji: '🍑' },
    { word: '체리', emoji: '🍒' },
    { word: '참외', emoji: '🍈' },
    { word: '멜론', emoji: '🍈' },
    { word: '알밤', emoji: '🌰' },
    { word: '감귤', emoji: '🍊' },
    { word: '살구', emoji: '🍑' },
    { word: '고추', emoji: '🌶️' },
    { word: '대파', emoji: '🥬' },

    // 음식 / 간식
    { word: '우유', emoji: '🥛' },
    { word: '치즈', emoji: '🧀' },
    { word: '김밥', emoji: '🍙' },
    { word: '라면', emoji: '🍜' },
    { word: '사탕', emoji: '🍬' },
    { word: '초코', emoji: '🍫' },
    { word: '과자', emoji: '🍪' },
    { word: '젤리', emoji: '🍮' },
    { word: '푸딩', emoji: '🍮' },
    { word: '주스', emoji: '🧃' },
    { word: '피자', emoji: '🍕' },
    { word: '와플', emoji: '🧇' },
    { word: '도넛', emoji: '🍩' },
    { word: '만두', emoji: '🥟' },
    { word: '식빵', emoji: '🍞' },
    { word: '꿀떡', emoji: '🍡' },
    { word: '떡국', emoji: '🍲' },
    { word: '계란', emoji: '🥚' },

    // 탈것 / 교통
    { word: '기차', emoji: '🚂' },
    { word: '버스', emoji: '🚌' },
    { word: '트럭', emoji: '🚚' },
    { word: '택시', emoji: '🚕' },
    { word: '전철', emoji: '🚇' },
    { word: '보트', emoji: '🚤' },
    { word: '요트', emoji: '⛵' },
    { word: '헬기', emoji: '🚁' },
    { word: '로켓', emoji: '🚀' },
    { word: '썰매', emoji: '🛷' },
    { word: '마차', emoji: '🐎' },

    // 자연 / 날씨 / 계절
    { word: '바다', emoji: '🌊' },
    { word: '하늘', emoji: '☁️' },
    { word: '구름', emoji: '☁️' },
    { word: '해님', emoji: '☀️' },
    { word: '달님', emoji: '🌙' },
    { word: '별빛', emoji: '⭐' },
    { word: '나무', emoji: '🌳' },
    { word: '꽃밭', emoji: '🌸' },
    { word: '바람', emoji: '💨' },
    { word: '새싹', emoji: '🌱' },
    { word: '단풍', emoji: '🍁' },
    { word: '잔디', emoji: '🌿' },
    { word: '숲속', emoji: '🌲' },
    { word: '모래', emoji: '🏖️' },
    { word: '파도', emoji: '🌊' },
    { word: '호수', emoji: '🏞️' },
    { word: '연꽃', emoji: '🪷' },
    { word: '이슬', emoji: '💧' },
    { word: '노을', emoji: '🌅' },

    // 물건 / 놀이 / 가족 / 마음
    { word: '모자', emoji: '🧢' },
    { word: '신발', emoji: '👟' },
    { word: '가방', emoji: '🎒' },
    { word: '안경', emoji: '👓' },
    { word: '시계', emoji: '⏰' },
    { word: '연필', emoji: '✏️' },
    { word: '공책', emoji: '📓' },
    { word: '우산', emoji: '☂️' },
    { word: '풍선', emoji: '🎈' },
    { word: '비누', emoji: '🧼' },
    { word: '치약', emoji: '🪥' },
    { word: '칫솔', emoji: '🪥' },
    { word: '휴지', emoji: '🧻' },
    { word: '장갑', emoji: '🧤' },
    { word: '양말', emoji: '🧦' },
    { word: '바지', emoji: '👖' },
    { word: '치마', emoji: '👗' },
    { word: '단추', emoji: '🔘' },
    { word: '침대', emoji: '🛏️' },
    { word: '소파', emoji: '🛋️' },
    { word: '의자', emoji: '🪑' },
    { word: '거울', emoji: '🪞' },
    { word: '인형', emoji: '🧸' },
    { word: '로봇', emoji: '🤖' },
    { word: '블록', emoji: '🧱' },
    { word: '축구', emoji: '⚽' },
    { word: '야구', emoji: '⚾' },
    { word: '농구', emoji: '🏀' },
    { word: '선물', emoji: '🎁' },
    { word: '노래', emoji: '🎵' },
    { word: '피리', emoji: '🪈' },
    { word: '큰북', emoji: '🥁' },
    { word: '엄마', emoji: '👩' },
    { word: '아빠', emoji: '👨' },
    { word: '아기', emoji: '👶' },
    { word: '친구', emoji: '👫' },
    { word: '사랑', emoji: '❤️' },
    { word: '미소', emoji: '😊' },
    { word: '행복', emoji: '🥰' }
];

function createZombieStudySection(container) {
    container.innerHTML = '';
    
    const wrapper = document.createElement('div');
    wrapper.className = 'child-study-wrapper';
    
    // ==========================================
    // 1. 숫자 쓰기 (Number 1~10 Tracing)
    // ==========================================
    const numRange = document.getElementById('zombie-number-range')?.value || '1_10';
    const is20 = (numRange === '1_20');

    const numTitle = document.createElement('div');
    numTitle.className = 'child-section-title title-num';
    numTitle.innerHTML = `<i class="fas fa-sort-numeric-up" style="color: #3b82f6;"></i> 오늘의 숫자 쓰기 (${is20 ? '1~20까지' : '1~10까지'} 따라 쓰기)`;
    wrapper.appendChild(numTitle);

    const numGrid = document.createElement('div');
    numGrid.className = 'child-number-grid';

    // 1~10 모드인 경우 1부터 10까지 2번 따라 쓰기 (총 2줄 20칸)
    // 1~20 모드인 경우 1부터 20까지 순서대로 따라 쓰기 (1줄 1~10, 2줄 11~20)
    const numbersToRender = is20
        ? Array.from({ length: 20 }, (_, i) => i + 1)
        : [...Array.from({ length: 10 }, (_, i) => i + 1), ...Array.from({ length: 10 }, (_, i) => i + 1)];

    numbersToRender.forEach(num => {
        const cell = document.createElement('div');
        cell.className = 'child-number-cell has-crosshair';
        cell.innerHTML = `<span>${num}</span>`;
        numGrid.appendChild(cell);
    });

    wrapper.appendChild(numGrid);
    
    // ==========================================
    // 2. 알파벳 쓰기 (Alphabet A~Z / a~z)
    // ==========================================
    const alphaMode = document.getElementById('zombie-alphabet-mode')?.value || 'upper';
    
    let titleDetail = 'A~Z 대문자 따라 쓰기';
    if (alphaMode === 'lower') {
        titleDetail = 'a~z 소문자 따라 쓰기';
    } else if (alphaMode === 'mixed') {
        titleDetail = 'Aa~Zz 대소문자 따라 쓰기';
    }

    const alphaTitle = document.createElement('div');
    alphaTitle.className = 'child-section-title title-alpha';
    alphaTitle.innerHTML = `<i class="fas fa-font" style="color: #8b5cf6;"></i> 오늘의 알파벳 쓰기 (${titleDetail})`;
    wrapper.appendChild(alphaTitle);
    
    const alphabetLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const alphaGrid = document.createElement('div');
    alphaGrid.className = 'child-alpha-grid';
    
    alphabetLetters.forEach(letter => {
        const cell = document.createElement('div');
        cell.className = 'child-alpha-cell has-ruling';
        
        let charText = letter;
        if (alphaMode === 'lower') {
            charText = letter.toLowerCase();
        } else if (alphaMode === 'mixed') {
            charText = `${letter} ${letter.toLowerCase()}`;
            cell.classList.add('is-mixed');
        }
        
        cell.innerHTML = `<span>${charText}</span>`;
        alphaGrid.appendChild(cell);
    });
    
    // 27th cell: Praise / Stamp box for 3 full rows (9 x 3 = 27)
    const praiseCell = document.createElement('div');
    praiseCell.className = 'child-alpha-cell praise-cell';
    praiseCell.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1.1;">
            <span style="font-size: 1.35rem;">⭐</span>
            <span style="font-size: 0.65rem; font-weight: 800; color: #b45309; margin-top: 2px;">참 잘했어요!</span>
        </div>
    `;
    alphaGrid.appendChild(praiseCell);
    
    wrapper.appendChild(alphaGrid);
    
    // ==========================================
    // 3. 시계 보기 (3문제 · 5분 단위 기본)
    // ==========================================
    const clockType = document.getElementById('zombie-clock-type')?.value || 'five_min';
    const isDrawMode = (clockType === 'draw');

    const clockTitle = document.createElement('div');
    clockTitle.className = 'child-section-title title-clock';
    const clockSubDesc = isDrawMode
        ? '주어진 시간을 보고 시계바늘을 그려요 (5분 단위)'
        : (clockType === 'hour' ? '정각 시계 읽기 (3문제)' : clockType === 'half' ? '정각과 30분 시계 읽기 (3문제)' : '5분 단위 시계 읽기 (3문제)');
    clockTitle.innerHTML = `<i class="fas fa-clock" style="color: #f59e0b;"></i> 오늘의 시계 공부 (${clockSubDesc})`;
    wrapper.appendChild(clockTitle);

    const clockGrid = document.createElement('div');
    clockGrid.className = 'child-clock-grid';

    // Generate 3 unique clock times
    const clockQuestions = [];
    const usedClockKeys = new Set();
    while (clockQuestions.length < 3) {
        const h = Math.floor(Math.random() * 12) + 1;
        let m = 0;
        if (clockType === 'five_min' || clockType === 'draw') {
            // 5-minute intervals (5, 10, ..., 55, or 0)
            m = (clockQuestions.length < 2)
                ? (Math.floor(Math.random() * 11) + 1) * 5
                : Math.floor(Math.random() * 12) * 5;
        } else if (clockType === 'half') {
            m = Math.random() < 0.5 ? 30 : 0;
        }
        const key = `${h}:${m}`;
        if (!usedClockKeys.has(key)) {
            usedClockKeys.add(key);
            clockQuestions.push({ h, m });
        }
    }

    clockQuestions.forEach((cq, idx) => {
        const clockCard = document.createElement('div');
        clockCard.className = 'child-clock-card';

        const qnum = document.createElement('div');
        qnum.className = 'child-clock-qnum';
        qnum.innerText = `${idx + 1}`;
        clockCard.appendChild(qnum);

        const svgWrap = document.createElement('div');
        svgWrap.className = 'child-clock-svg-wrap';
        if (typeof generateClockSVG === 'function') {
            svgWrap.innerHTML = generateClockSVG(cq.h, cq.m, !isDrawMode);
        }
        clockCard.appendChild(svgWrap);

        const ans = document.createElement('div');
        ans.className = 'child-clock-answer';
        if (isDrawMode) {
            ans.innerHTML = `<span class="child-clock-target">${cq.h}시 ${cq.m === 0 ? '정각' : cq.m + '분'}</span>`;
        } else if (clockType === 'hour') {
            ans.innerHTML = `
                <span class="child-clock-box"></span>
                <span class="child-clock-unit">시</span>
            `;
        } else {
            ans.innerHTML = `
                <span class="child-clock-box"></span>
                <span class="child-clock-unit">시</span>
                <span class="child-clock-box"></span>
                <span class="child-clock-unit">분</span>
            `;
        }
        clockCard.appendChild(ans);
        clockGrid.appendChild(clockCard);
    });

    wrapper.appendChild(clockGrid);
    
    // ==========================================
    // 4. 한글 단어 쓰기 (Hangeul Word Writing)
    // ==========================================
    const hangeulTitle = document.createElement('div');
    hangeulTitle.className = 'child-section-title title-hangeul';
    hangeulTitle.innerHTML = '<i class="fas fa-pencil-alt" style="color: #ec4899;"></i> 오늘의 한글 단어 쓰기 (그림을 보고 낱말 따라 쓰기)';
    wrapper.appendChild(hangeulTitle);
    
    const hangeulCategory = document.getElementById('zombie-hangeul-type')?.value || 'all';
    
    // Filter word pool
    let wordPool = CHILD_HANGEUL_WORDS;
    if (hangeulCategory === 'animals') {
        wordPool = CHILD_HANGEUL_WORDS.filter(w => ['사자','호랑','토끼','기린','판다','여우','사슴','하마','곰','말','소','돼지','양','염소','오리','병아','나비','꿀벌','개미','문어','꽃게'].includes(w.word));
    } else if (hangeulCategory === 'fruits') {
        wordPool = CHILD_HANGEUL_WORDS.filter(w => ['사과','포도','수박','딸기','오이','당근','감자','양파','버섯','호박','가지','레몬','자두','체리','우유','치즈','김밥','사탕','초코','과자','젤리','주스','피자','도넛','만두','식빵'].includes(w.word));
    } else if (hangeulCategory === 'things') {
        wordPool = CHILD_HANGEUL_WORDS.filter(w => ['기차','버스','트럭','택시','전철','보트','로켓','모자','신발','가방','안경','시계','연필','공책','우산','풍선','비누','양말','바지','인형','로봇'].includes(w.word));
    } else if (hangeulCategory === 'nature') {
        wordPool = CHILD_HANGEUL_WORDS.filter(w => ['바다','하늘','구름','해님','달님','별빛','나무','꽃밭','바람','새싹','단풍','잔디','숲속','모래','엄마','아빠','아기','친구','사랑','행복'].includes(w.word));
    }
    if (!wordPool || wordPool.length < 2) wordPool = CHILD_HANGEUL_WORDS;
    
    const selectedWords = [];
    while (selectedWords.length < 2) {
        const item = wordPool[Math.floor(Math.random() * wordPool.length)];
        if (!selectedWords.some(w => w.word === item.word)) {
            selectedWords.push(item);
        }
    }
    
    selectedWords.forEach(item => {
        const row = document.createElement('div');
        row.className = 'child-study-row child-hangeul-row';
        
        // 1. Info Cell
        const info = document.createElement('div');
        info.className = 'child-info-cell';
        info.innerHTML = `
            <div style="font-size: 2.1rem; line-height: 1;">${item.emoji}</div>
            <div style="font-size: 0.82rem; font-weight: 800; color: #be185d; margin-top: 3px;">${item.word}</div>
        `;
        row.appendChild(info);
        
        const chars = item.word.split('');
        if (chars.length === 2) {
            // 2 Model Cells (보기)
            for (let i = 0; i < 2; i++) {
                const model = document.createElement('div');
                model.className = 'child-model-cell has-crosshair';
                model.innerHTML = `<span>${chars[i]}</span>`;
                row.appendChild(model);
            }
            // 2 Trace Cells (따라쓰기)
            for (let i = 0; i < 2; i++) {
                const trace = document.createElement('div');
                trace.className = 'child-trace-cell has-crosshair';
                trace.innerHTML = `<span>${chars[i]}</span>`;
                row.appendChild(trace);
            }
            // 2 Blank Cells (직접쓰기)
            for (let i = 0; i < 2; i++) {
                const blank = document.createElement('div');
                blank.className = 'child-blank-cell has-crosshair';
                row.appendChild(blank);
            }
        } else {
            // For other lengths
            for (let i = 0; i < chars.length; i++) {
                const model = document.createElement('div');
                model.className = 'child-model-cell has-crosshair';
                model.innerHTML = `<span>${chars[i]}</span>`;
                row.appendChild(model);
            }
            for (let i = 0; i < chars.length; i++) {
                const trace = document.createElement('div');
                trace.className = 'child-trace-cell has-crosshair';
                trace.innerHTML = `<span>${chars[i]}</span>`;
                row.appendChild(trace);
            }
            const rem = Math.max(0, 6 - chars.length * 2);
            for (let i = 0; i < rem; i++) {
                const blank = document.createElement('div');
                blank.className = 'child-blank-cell has-crosshair';
                row.appendChild(blank);
            }
        }
        
        wrapper.appendChild(row);
    });
    
    container.appendChild(wrapper);

    // =========================================================================
    // PAGE 2 (뒷면): 추천 B안 (AI 3줄 유치원 동화 & 낱말 따라쓰기 + 그림 영단어 4개 + 미니 색칠공부 & 칭찬 스티커)
    // =========================================================================
    const previewArea = document.querySelector('.preview-area');
    if (previewArea) {
        const page2Paper = document.createElement('div');
        page2Paper.className = 'paper daily-page-2 zombie-page-2';
        page2Paper.id = 'printable-area-page2';

        const dateText = document.getElementById('sheet-date')?.innerText || '';
        page2Paper.innerHTML = `
            <div class="worksheet-header">
                <div class="worksheet-title">유치5세 오늘의 일일학습</div>
                <div class="user-info-area">
                    <div class="info-item" style="font-size: 0.95rem; font-weight: 700; white-space: nowrap;">
                        <span>날짜:</span>
                        <div class="info-line date-trace-line">
                            <span class="trace-date-text">${dateText}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div id="sheet-content-page2" class="child-study-wrapper"></div>
        `;
        previewArea.appendChild(page2Paper);

        const page2Content = page2Paper.querySelector('#sheet-content-page2');

        // 1) Section 1: 규칙 찾기 (1) & 개수 세기 (1)
        renderZombiePatternAndCountSection(page2Content);

        // 2) Section 2: 오늘의 한글 단어 쓰기 심화 (3글자 그림 낱말 2개)
        renderZombieHangeulPage2Section(page2Content);

        // 3) Section 3: 그림 영단어 (Phonics) 크게 따라쓰기 4개 (2x2 Grid, 120단어 DB)
        renderZombiePhonicsSection(page2Content);

        // 4) Section 4: 첫 수 가르기 · 모으기 (3문제)
        renderZombieNumberBondSection(page2Content);
    }
}

const CHILD_PHONICS_POOL = [
    // 동물 (Animals - 28)
    { letter: 'A', word: 'Ant', ko: '개미', emoji: '🐜' },
    { letter: 'B', word: 'Bear', ko: '곰', emoji: '🐻' },
    { letter: 'B', word: 'Bee', ko: '꿀벌', emoji: '🐝' },
    { letter: 'B', word: 'Bird', ko: '새', emoji: '🐦' },
    { letter: 'C', word: 'Cat', ko: '고양이', emoji: '🐱' },
    { letter: 'C', word: 'Cow', ko: '소', emoji: '🐄' },
    { letter: 'C', word: 'Crab', ko: '꽃게', emoji: '🦀' },
    { letter: 'D', word: 'Dog', ko: '강아지', emoji: '🐶' },
    { letter: 'D', word: 'Duck', ko: '오리', emoji: '🦆' },
    { letter: 'F', word: 'Fish', ko: '물고기', emoji: '🐟' },
    { letter: 'F', word: 'Fox', ko: '여우', emoji: '🦊' },
    { letter: 'F', word: 'Frog', ko: '개구리', emoji: '🐸' },
    { letter: 'G', word: 'Goat', ko: '염소', emoji: '🐐' },
    { letter: 'H', word: 'Horse', ko: '말', emoji: '🐴' },
    { letter: 'K', word: 'Koala', ko: '코알라', emoji: '🐨' },
    { letter: 'L', word: 'Lion', ko: '사자', emoji: '🦁' },
    { letter: 'M', word: 'Monkey', ko: '원숭이', emoji: '🐵' },
    { letter: 'M', word: 'Mouse', ko: '생쥐', emoji: '🐭' },
    { letter: 'O', word: 'Owl', ko: '부엉이', emoji: '🦉' },
    { letter: 'P', word: 'Panda', ko: '판다', emoji: '🐼' },
    { letter: 'P', word: 'Pig', ko: '돼지', emoji: '🐷' },
    { letter: 'R', word: 'Rabbit', ko: '토끼', emoji: '🐰' },
    { letter: 'S', word: 'Sheep', ko: '양', emoji: '🐑' },
    { letter: 'S', word: 'Snake', ko: '뱀', emoji: '🐍' },
    { letter: 'T', word: 'Tiger', ko: '호랑이', emoji: '🐯' },
    { letter: 'T', word: 'Turtle', ko: '거북이', emoji: '🐢' },
    { letter: 'W', word: 'Whale', ko: '고래', emoji: '🐳' },
    { letter: 'Z', word: 'Zebra', ko: '얼룩말', emoji: '🦓' },

    // 과일 & 음식 (Fruits & Food - 30)
    { letter: 'A', word: 'Apple', ko: '사과', emoji: '🍎' },
    { letter: 'B', word: 'Banana', ko: '바나나', emoji: '🍌' },
    { letter: 'B', word: 'Bread', ko: '빵', emoji: '🍞' },
    { letter: 'C', word: 'Cake', ko: '케이크', emoji: '🍰' },
    { letter: 'C', word: 'Candy', ko: '사탕', emoji: '🍬' },
    { letter: 'C', word: 'Carrot', ko: '당근', emoji: '🥕' },
    { letter: 'C', word: 'Cheese', ko: '치즈', emoji: '🧀' },
    { letter: 'C', word: 'Cherry', ko: '체리', emoji: '🍒' },
    { letter: 'C', word: 'Cookie', ko: '쿠키', emoji: '🍪' },
    { letter: 'C', word: 'Corn', ko: '옥수수', emoji: '🌽' },
    { letter: 'D', word: 'Donut', ko: '도넛', emoji: '🍩' },
    { letter: 'E', word: 'Egg', ko: '달걀', emoji: '🥚' },
    { letter: 'G', word: 'Grape', ko: '포도', emoji: '🍇' },
    { letter: 'H', word: 'Honey', ko: '꿀', emoji: '🍯' },
    { letter: 'I', word: 'Ice', ko: '얼음', emoji: '🧊' },
    { letter: 'J', word: 'Juice', ko: '주스', emoji: '🧃' },
    { letter: 'K', word: 'Kiwi', ko: '키위', emoji: '🥝' },
    { letter: 'L', word: 'Lemon', ko: '레몬', emoji: '🍋' },
    { letter: 'M', word: 'Mango', ko: '망고', emoji: '🥭' },
    { letter: 'M', word: 'Melon', ko: '멜론', emoji: '🍈' },
    { letter: 'M', word: 'Milk', ko: '우유', emoji: '🥛' },
    { letter: 'O', word: 'Onion', ko: '양파', emoji: '🧅' },
    { letter: 'O', word: 'Orange', ko: '오렌지', emoji: '🍊' },
    { letter: 'P', word: 'Peach', ko: '복숭아', emoji: '🍑' },
    { letter: 'P', word: 'Pear', ko: '배', emoji: '🍐' },
    { letter: 'P', word: 'Pie', ko: '파이', emoji: '🥧' },
    { letter: 'P', word: 'Pizza', ko: '피자', emoji: '🍕' },
    { letter: 'P', word: 'Potato', ko: '감자', emoji: '🥔' },
    { letter: 'R', word: 'Rice', ko: '밥', emoji: '🍚' },
    { letter: 'T', word: 'Tomato', ko: '토마토', emoji: '🍅' },

    // 자연 & 날씨 (Nature & Weather - 20)
    { letter: 'C', word: 'Cloud', ko: '구름', emoji: '☁️' },
    { letter: 'E', word: 'Earth', ko: '지구', emoji: '🌍' },
    { letter: 'F', word: 'Fire', ko: '불', emoji: '🔥' },
    { letter: 'F', word: 'Flower', ko: '꽃', emoji: '🌸' },
    { letter: 'G', word: 'Grass', ko: '풀', emoji: '🌿' },
    { letter: 'L', word: 'Leaf', ko: '나뭇잎', emoji: '🍃' },
    { letter: 'M', word: 'Moon', ko: '달', emoji: '🌙' },
    { letter: 'M', word: 'Mountain', ko: '산', emoji: '⛰️' },
    { letter: 'O', word: 'Ocean', ko: '바다', emoji: '🌊' },
    { letter: 'R', word: 'Rain', ko: '비', emoji: '🌧️' },
    { letter: 'R', word: 'Rainbow', ko: '무지개', emoji: '🌈' },
    { letter: 'R', word: 'Rock', ko: '바위', emoji: '🪨' },
    { letter: 'R', word: 'Rose', ko: '장미', emoji: '🌹' },
    { letter: 'S', word: 'Sky', ko: '하늘', emoji: '🌤️' },
    { letter: 'S', word: 'Snow', ko: '눈', emoji: '❄️' },
    { letter: 'S', word: 'Star', ko: '별', emoji: '⭐' },
    { letter: 'S', word: 'Sun', ko: '해', emoji: '☀️' },
    { letter: 'T', word: 'Tree', ko: '나무', emoji: '🌳' },
    { letter: 'W', word: 'Water', ko: '물', emoji: '💧' },
    { letter: 'W', word: 'Wind', ko: '바람', emoji: '💨' },

    // 사물, 탈것, 신체 & 가족 (Objects, Vehicles, Body & Family - 42)
    { letter: 'B', word: 'Baby', ko: '아기', emoji: '👶' },
    { letter: 'B', word: 'Bag', ko: '가방', emoji: '🎒' },
    { letter: 'B', word: 'Ball', ko: '공', emoji: '⚽' },
    { letter: 'B', word: 'Bed', ko: '침대', emoji: '🛏️' },
    { letter: 'B', word: 'Bell', ko: '종', emoji: '🔔' },
    { letter: 'B', word: 'Bike', ko: '자전거', emoji: '🚲' },
    { letter: 'B', word: 'Boat', ko: '배', emoji: '⛵' },
    { letter: 'B', word: 'Book', ko: '책', emoji: '📖' },
    { letter: 'B', word: 'Box', ko: '상자', emoji: '📦' },
    { letter: 'B', word: 'Bus', ko: '버스', emoji: '🚌' },
    { letter: 'C', word: 'Car', ko: '자동차', emoji: '🚗' },
    { letter: 'C', word: 'Chair', ko: '의자', emoji: '🪑' },
    { letter: 'C', word: 'Clock', ko: '시계', emoji: '⏰' },
    { letter: 'C', word: 'Coat', ko: '코트', emoji: '🧥' },
    { letter: 'C', word: 'Crown', ko: '왕관', emoji: '👑' },
    { letter: 'C', word: 'Cup', ko: '컵', emoji: '🥤' },
    { letter: 'D', word: 'Door', ko: '문', emoji: '🚪' },
    { letter: 'D', word: 'Drum', ko: '북', emoji: '🥁' },
    { letter: 'E', word: 'Ear', ko: '귀', emoji: '👂' },
    { letter: 'E', word: 'Eye', ko: '눈', emoji: '👁️' },
    { letter: 'F', word: 'Foot', ko: '발', emoji: '🦶' },
    { letter: 'G', word: 'Gift', ko: '선물', emoji: '🎁' },
    { letter: 'H', word: 'Hand', ko: '손', emoji: '✋' },
    { letter: 'H', word: 'Hat', ko: '모자', emoji: '🧢' },
    { letter: 'H', word: 'Heart', ko: '하트', emoji: '❤️' },
    { letter: 'H', word: 'House', ko: '집', emoji: '🏠' },
    { letter: 'K', word: 'Key', ko: '열쇠', emoji: '🔑' },
    { letter: 'K', word: 'King', ko: '왕', emoji: '🤴' },
    { letter: 'K', word: 'Kite', ko: '연', emoji: '🪁' },
    { letter: 'L', word: 'Lamp', ko: '램프', emoji: '💡' },
    { letter: 'M', word: 'Map', ko: '지도', emoji: '🗺️' },
    { letter: 'N', word: 'Nose', ko: '코', emoji: '👃' },
    { letter: 'P', word: 'Pen', ko: '펜', emoji: '🖊️' },
    { letter: 'P', word: 'Plane', ko: '비행기', emoji: '✈️' },
    { letter: 'Q', word: 'Queen', ko: '여왕', emoji: '👸' },
    { letter: 'R', word: 'Ring', ko: '반지', emoji: '💍' },
    { letter: 'R', word: 'Robot', ko: '로봇', emoji: '🤖' },
    { letter: 'R', word: 'Rocket', ko: '로켓', emoji: '🚀' },
    { letter: 'S', word: 'Shoe', ko: '신발', emoji: '👟' },
    { letter: 'S', word: 'Spoon', ko: '숟가락', emoji: '🥄' },
    { letter: 'T', word: 'Train', ko: '기차', emoji: '🚂' },
    { letter: 'T', word: 'Truck', ko: '트럭', emoji: '🚚' }
];

/**
 * Renders Page 2 Section 1: Pattern Recognition (2) + Picture Counting (2)
 */
function renderZombiePatternAndCountSection(container) {
    const titleBar = document.createElement('div');
    titleBar.className = 'child-section-title';
    titleBar.style.borderColor = '#10b981';
    titleBar.innerHTML = `<i class="fas fa-puzzle-piece" style="color: #10b981;"></i> 오늘의 규칙 찾기 & 개수 세기 (빈칸에 알맞은 그림이나 숫자를 찾아 O표 하세요)`;
    container.appendChild(titleBar);

    const grid = document.createElement('div');
    grid.className = 'zombie-think-grid';

    // 1. Pattern Recognition (2 problems: ABAB and AABAAB or ABCABC)
    const patternSets = [
        ['🍎', '🍌', '🍇'],
        ['⭐', '🌙', '☀️'],
        ['🐶', '🐱', '🐰'],
        ['🚗', '🚌', '🚂'],
        ['🍓', '🍊', '🍉'],
        ['🌸', '🍀', '🌷'],
        ['⚽', '🏀', '⚾']
    ];
    const shuffledSets = [...patternSets].sort(() => 0.5 - Math.random());

    for (let i = 0; i < 1; i++) {
        const set = shuffledSets[i];
        const [a, b, c] = set;
        const seq = Math.random() < 0.5 ? [a, b, a, b, a, '?'] : [a, b, c, a, b, '?'];

        const options = [...set].sort(() => 0.5 - Math.random());
        const card = document.createElement('div');
        card.className = 'zombie-think-card';
        card.innerHTML = `
            <div class="zombie-think-header">
                <span class="zombie-think-badge pattern">1. 규칙 찾기</span>
                <span class="zombie-think-hint">? 에 올 그림은?</span>
            </div>
            <div class="zombie-pattern-seq">
                ${seq.map(item => item === '?' ? `<span class="pattern-q-box">?</span>` : `<span class="pattern-emoji">${item}</span>`).join('')}
            </div>
            <div class="zombie-choice-row">
                <span class="choice-label">보기:</span>
                ${options.map(opt => `<span class="choice-pill">${opt}</span>`).join('')}
            </div>
        `;
        grid.appendChild(card);
    }

    // 2. Picture Counting (1 problem: count 5~9 cute items)
    const countItemsPool = [
        { emoji: '🍓', name: '딸기' },
        { emoji: '🐝', name: '꿀벌' },
        { emoji: '🐥', name: '병아리' },
        { emoji: '🎈', name: '풍선' },
        { emoji: '🍪', name: '쿠키' },
        { emoji: '🐢', name: '거북이' }
    ].sort(() => 0.5 - Math.random());

    for (let i = 0; i < 1; i++) {
        const targetItem = countItemsPool[i];
        const targetCount = Math.floor(Math.random() * 5) + 5; // 5 ~ 9
        const hasBatchim = (targetItem.name.charCodeAt(targetItem.name.length - 1) - 0xAC00) % 28 !== 0;
        let emojisHTML = '';
        for (let k = 0; k < targetCount; k++) {
            emojisHTML += `<span class="count-emoji-item">${targetItem.emoji}</span>`;
        }

        const card = document.createElement('div');
        card.className = 'zombie-think-card';
        card.innerHTML = `
            <div class="zombie-think-header">
                <span class="zombie-think-badge count">2. 개수 세기</span>
                <span class="zombie-think-hint">${targetItem.name}${hasBatchim ? '은' : '는'} 모두 몇 개일까요?</span>
            </div>
            <div class="zombie-count-box">
                <div class="zombie-count-emojis">${emojisHTML}</div>
                <div class="zombie-count-ans-wrap">
                    <span class="zombie-count-blank"></span>
                    <span class="zombie-count-unit">개</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    }

    container.appendChild(grid);
}

const CHILD_HANGEUL_3LETTER_WORDS = [
    // 동물 · 곤충 · 바다생물 (28)
    { word: '코끼리', emoji: '🐘' },
    { word: '호랑이', emoji: '🐯' },
    { word: '고양이', emoji: '🐱' },
    { word: '강아지', emoji: '🐶' },
    { word: '거북이', emoji: '🐢' },
    { word: '병아리', emoji: '🐥' },
    { word: '부엉이', emoji: '🦉' },
    { word: '다람쥐', emoji: '🐿️' },
    { word: '코알라', emoji: '🐨' },
    { word: '원숭이', emoji: '🐵' },
    { word: '캥거루', emoji: '🦘' },
    { word: '얼룩말', emoji: '🦓' },
    { word: '개구리', emoji: '🐸' },
    { word: '너구리', emoji: '🦝' },
    { word: '올빼미', emoji: '🦉' },
    { word: '물고기', emoji: '🐟' },
    { word: '해파리', emoji: '🪼' },
    { word: '오징어', emoji: '🦑' },
    { word: '돌고래', emoji: '🐬' },
    { word: '달팽이', emoji: '🐌' },
    { word: '메뚜기', emoji: '🦗' },
    { word: '송아지', emoji: '🐮' },
    { word: '망아지', emoji: '🐴' },
    { word: '도마뱀', emoji: '🦎' },
    { word: '독수리', emoji: '🦅' },
    { word: '햄스터', emoji: '🐹' },
    { word: '두꺼비', emoji: '🐸' },
    { word: '미어캣', emoji: '🐾' },

    // 과일 · 채소 · 음식 (26)
    { word: '바나나', emoji: '🍌' },
    { word: '토마토', emoji: '🍅' },
    { word: '복숭아', emoji: '🍑' },
    { word: '오렌지', emoji: '🍊' },
    { word: '고구마', emoji: '🍠' },
    { word: '옥수수', emoji: '🌽' },
    { word: '완두콩', emoji: '🫛' },
    { word: '도토리', emoji: '🌰' },
    { word: '코코넛', emoji: '🥥' },
    { word: '케이크', emoji: '🍰' },
    { word: '햄버거', emoji: '🍔' },
    { word: '소시지', emoji: '🌭' },
    { word: '떡볶이', emoji: '🥘' },
    { word: '붕어빵', emoji: '🐟' },
    { word: '솜사탕', emoji: '🍭' },
    { word: '초콜릿', emoji: '🍫' },
    { word: '감자칩', emoji: '🥔' },
    { word: '비빔밥', emoji: '🍚' },
    { word: '불고기', emoji: '🍖' },
    { word: '돈가스', emoji: '🍽️' },
    { word: '짜장면', emoji: '🍜' },
    { word: '팥빙수', emoji: '🍧' },
    { word: '마카롱', emoji: '🧁' },
    { word: '부침개', emoji: '🥞' },
    { word: '샐러드', emoji: '🥗' },
    { word: '치즈볼', emoji: '🧀' },

    // 탈것 · 사물 · 장소 (28)
    { word: '자동차', emoji: '🚗' },
    { word: '비행기', emoji: '✈️' },
    { word: '우주선', emoji: '🚀' },
    { word: '소방차', emoji: '🚒' },
    { word: '경찰차', emoji: '🚓' },
    { word: '구급차', emoji: '🚑' },
    { word: '자전거', emoji: '🚲' },
    { word: '열기구', emoji: '🎈' },
    { word: '잠수함', emoji: '🚢' },
    { word: '트랙터', emoji: '🚜' },
    { word: '신호등', emoji: '🚦' },
    { word: '피아노', emoji: '🎹' },
    { word: '카메라', emoji: '📷' },
    { word: '마이크', emoji: '🎤' },
    { word: '망원경', emoji: '🔭' },
    { word: '컴퓨터', emoji: '💻' },
    { word: '냉장고', emoji: '🧊' },
    { word: '선풍기', emoji: '🌀' },
    { word: '세탁기', emoji: '🫧' },
    { word: '청소기', emoji: '🧹' },
    { word: '도서관', emoji: '📚' },
    { word: '놀이터', emoji: '🛝' },
    { word: '유치원', emoji: '🏫' },
    { word: '수영장', emoji: '🏊' },
    { word: '동물원', emoji: '🦁' },
    { word: '우체국', emoji: '📮' },
    { word: '백화점', emoji: '🏬' },
    { word: '편의점', emoji: '🏪' },

    // 자연 · 사람 · 생활 (18)
    { word: '무지개', emoji: '🌈' },
    { word: '눈사람', emoji: '⛄' },
    { word: '소나무', emoji: '🌲' },
    { word: '민들레', emoji: '🌼' },
    { word: '장미꽃', emoji: '🌹' },
    { word: '할머니', emoji: '👵' },
    { word: '선생님', emoji: '👩‍🏫' },
    { word: '어린이', emoji: '🧒' },
    { word: '태권도', emoji: '🥋' },
    { word: '줄넘기', emoji: '🤸' },
    { word: '목도리', emoji: '🧣' },
    { word: '운동화', emoji: '👟' },
    { word: '곰인형', emoji: '🧸' },
    { word: '선물함', emoji: '🎁' },
    { word: '모래성', emoji: '🏰' },
    { word: '바닷가', emoji: '🏖️' },
    { word: '밤하늘', emoji: '🌌' },
    { word: '별똥별', emoji: '🌠' }
];

/**
 * Renders Page 2 Section 2: Korean 3-Letter Picture Word Writing (2 words)
 */
function renderZombieHangeulPage2Section(container) {
    const titleBar = document.createElement('div');
    titleBar.className = 'child-section-title title-hangeul';
    titleBar.innerHTML = `<i class="fas fa-pencil-alt" style="color: #ec4899;"></i> 오늘의 한글 단어 쓰기 (그림을 보고 세 글자 낱말을 써 보아요)`;
    container.appendChild(titleBar);

    const threeCharPool = CHILD_HANGEUL_3LETTER_WORDS.filter(w => w.word.length === 3);
    const selected = [...threeCharPool].sort(() => 0.5 - Math.random()).slice(0, 2);

    const wrap = document.createElement('div');
    wrap.className = 'zombie-p2-hangeul-wrap';

    selected.forEach(item => {
        const row = document.createElement('div');
        row.className = 'child-study-row zombie-p2-hangeul-row';

        const info = document.createElement('div');
        info.className = 'child-info-cell zombie-p2-info';
        info.innerHTML = `
            <div style="font-size: 1.75rem; line-height: 1;">${item.emoji}</div>
            <div style="font-size: 0.78rem; font-weight: 800; color: #be185d; margin-top: 2px;">${item.word}</div>
        `;
        row.appendChild(info);

        const chars = item.word.split('');
        // 3 Model Cells
        chars.forEach(ch => {
            const model = document.createElement('div');
            model.className = 'child-model-cell zombie-p2-cell has-crosshair';
            model.innerHTML = `<span>${ch}</span>`;
            row.appendChild(model);
        });
        // 3 Trace Cells
        chars.forEach(ch => {
            const trace = document.createElement('div');
            trace.className = 'child-trace-cell zombie-p2-cell has-crosshair';
            trace.innerHTML = `<span>${ch}</span>`;
            row.appendChild(trace);
        });
        // 3 Blank Cells
        chars.forEach(() => {
            const blank = document.createElement('div');
            blank.className = 'child-blank-cell zombie-p2-cell has-crosshair';
            row.appendChild(blank);
        });

        wrap.appendChild(row);
    });

    container.appendChild(wrap);
}

/**
 * Renders Page 2 Section 2: 4 Picture English Words (Phonics) in 2x2 Grid
 */
function renderZombiePhonicsSection(container) {
    const titleBar = document.createElement('div');
    titleBar.className = 'child-section-title title-alpha';
    titleBar.innerHTML = `<i class="fas fa-spell-check" style="color: #8b5cf6;"></i> 오늘의 그림 영단어 파닉스 (그림을 보고 영단어를 크게 따라 써요)`;
    container.appendChild(titleBar);

    const selected = [...CHILD_PHONICS_POOL].sort(() => 0.5 - Math.random()).slice(0, 4);

    const grid = document.createElement('div');
    grid.className = 'zombie-phonics-grid';

    selected.forEach(item => {
        const card = document.createElement('div');
        card.className = 'zombie-phonics-card';
        card.innerHTML = `
            <div class="zombie-phonics-info">
                <span class="zombie-phonics-emoji">${item.emoji}</span>
                <div class="zombie-phonics-meta">
                    <span class="zombie-phonics-word">${item.word}</span>
                    <span class="zombie-phonics-ko">${item.ko}</span>
                </div>
            </div>
            <div class="zombie-phonics-4line">
                <span class="zombie-phonics-trace">${item.word}</span>
                <span class="zombie-phonics-trace">${item.word}</span>
            </div>
        `;
        grid.appendChild(card);
    });

    container.appendChild(grid);
}

/**
 * Renders Page 2 Section 3: First Number Splitting & Combining (첫 수 가르기 · 모으기, 3 problems)
 */
function renderZombieNumberBondSection(container) {
    const titleBar = document.createElement('div');
    titleBar.className = 'child-section-title';
    titleBar.style.borderColor = '#3b82f6';
    titleBar.innerHTML = `<i class="fas fa-code-branch" style="color: #3b82f6;"></i> 오늘의 첫 수 가르기 · 모으기 (동그라미 수를 보고 빈칸에 알맞은 숫자를 써 보세요)`;
    container.appendChild(titleBar);

    const grid = document.createElement('div');
    grid.className = 'zombie-bond-grid';

    // Generate 3 number bond problems (total between 4 and 9)
    // Problem 1 & 2: Split (가르기) - top number given, left part given, right part blank
    // Problem 3: Combine (모으기) - both bottom parts given, top total blank
    const usedPairs = new Set();

    for (let i = 0; i < 3; i++) {
        let total, part1, part2;
        do {
            total = Math.floor(Math.random() * 6) + 4; // 4 ~ 9
            part1 = Math.floor(Math.random() * (total - 1)) + 1;
            part2 = total - part1;
        } while (usedPairs.has(`${total}:${part1}`) && usedPairs.size < 12);
        usedPairs.add(`${total}:${part1}`);

        const isCombine = (i === 2);
        let dots1 = '';
        for (let d = 0; d < part1; d++) dots1 += '<span class="bond-dot dot-b"></span>';
        let dots2 = '';
        for (let d = 0; d < part2; d++) dots2 += '<span class="bond-dot dot-o"></span>';

        const card = document.createElement('div');
        card.className = 'zombie-bond-card';
        card.innerHTML = `
            <div class="bond-type-badge ${isCombine ? 'is-combine' : 'is-split'}">
                ${isCombine ? '모으기' : '가르기'}
            </div>
            <div class="bond-diagram">
                <div class="bond-top-node ${isCombine ? 'is-blank' : 'is-filled'}">
                    ${isCombine ? '' : total}
                </div>
                <svg class="bond-lines-svg" viewBox="0 0 120 34" width="120" height="34">
                    <line x1="60" y1="2" x2="26" y2="32" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
                    <line x1="60" y1="2" x2="94" y2="32" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
                </svg>
                <div class="bond-bottom-row">
                    <div class="bond-child-col">
                        <div class="bond-child-node is-filled">${part1}</div>
                        <div class="bond-dots-row">${dots1}</div>
                    </div>
                    <div class="bond-child-col">
                        <div class="bond-child-node ${isCombine ? 'is-filled' : 'is-blank'}">
                            ${isCombine ? part2 : ''}
                        </div>
                        <div class="bond-dots-row">${dots2}</div>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    }

    container.appendChild(grid);
}


/* ==========================================================================
   Kindergarten Age 6 (유치6세 일일학습 2P 양면) Section
   ========================================================================== */
const KINDER6_BATCHIM_WORDS = [
    { word: '가방', emoji: '🎒' },
    { word: '수박', emoji: '🍉' },
    { word: '연필', emoji: '✏️' },
    { word: '우산', emoji: '☂️' },
    { word: '침대', emoji: '🛏️' },
    { word: '풍선', emoji: '🎈' },
    { word: '로봇', emoji: '🤖' },
    { word: '선물', emoji: '🎁' },
    { word: '안경', emoji: '👓' },
    { word: '신발', emoji: '👟' },
    { word: '사탕', emoji: '🍬' },
    { word: '별빛', emoji: '⭐' },
    { word: '구름', emoji: '☁️' },
    { word: '해님', emoji: '☀️' },
    { word: '달님', emoji: '🌙' },
    { word: '장갑', emoji: '🧤' },
    { word: '양말', emoji: '🧦' },
    { word: '공책', emoji: '📓' },
    { word: '당근', emoji: '🥕' },
    { word: '버섯', emoji: '🍄' },
    { word: '식빵', emoji: '🍞' },
    { word: '트럭', emoji: '🚚' },
    { word: '물범', emoji: '🦭' },
    { word: '참새', emoji: '🐦' },
    { word: '사슴', emoji: '🦌' },
    { word: '악어', emoji: '🐊' },
    { word: '펭귄', emoji: '🐧' },
    { word: '상어', emoji: '🦈' },
    { word: '공룡', emoji: '🦕' },
    { word: '낙타', emoji: '🐫' },
    { word: '늑대', emoji: '🐺' },
    { word: '염소', emoji: '🐐' },
    { word: '생쥐', emoji: '🐭' },
    { word: '수달', emoji: '🦦' },
    { word: '꿀벌', emoji: '🐝' },
    { word: '박쥐', emoji: '🦇' },
    { word: '양파', emoji: '🧅' },
    { word: '마늘', emoji: '🧄' },
    { word: '땅콩', emoji: '🥜' },
    { word: '레몬', emoji: '🍋' },
    { word: '멜론', emoji: '🍈' },
    { word: '망고', emoji: '🥭' },
    { word: '딸기', emoji: '🍓' },
    { word: '만두', emoji: '🥟' },
    { word: '달력', emoji: '📅' },
    { word: '왕관', emoji: '👑' },
    { word: '반지', emoji: '💍' },
    { word: '번개', emoji: '⚡' },
    { word: '불꽃', emoji: '🔥' },
    { word: '촛불', emoji: '🕯️' },
    { word: '장미', emoji: '🌹' },
    { word: '튤립', emoji: '🌷' },
    { word: '단풍', emoji: '🍁' },
    { word: '택시', emoji: '🚕' },
    { word: '기린', emoji: '🦒' },
    { word: '얼음', emoji: '🧊' },
    { word: '인형', emoji: '🧸' },
    { word: '병원', emoji: '🏥' },
    { word: '학교', emoji: '🏫' },
    { word: '요정', emoji: '🧚' },
    { word: '열쇠', emoji: '🔑' },
    { word: '칫솔', emoji: '🪥' },
    { word: '화산', emoji: '🌋' },
    { word: '농구', emoji: '🏀' }
];

const KINDER6_SHORT_SENTENCES = [
    '아기 토끼가 깡충 뛰어요.',
    '파란 하늘에 구름이 떠요.',
    '나는 달콤한 사과가 좋아요.',
    '친구와 사이좋게 놀아요.',
    '노란 병아리가 삐약 울어요.',
    '시원한 수박을 맛있게 먹어요.',
    '우산을 쓰고 학교에 가요.',
    '연필을 바르게 잡고 써요.',
    '엄마와 함께 책을 읽어요.',
    '강아지가 꼬리를 흔들어요.',
    '밤하늘에 별이 반짝여요.',
    '동생과 블록을 쌓아요.',
    '밥을 먹고 이를 닦아요.',
    '봄에는 꽃이 활짝 피어요.',
    '겨울에 눈사람을 만들어요.',
    '기차가 빠르게 달려요.',
    '물고기가 헤엄을 쳐요.',
    '공원에서 그네를 타요.',
    '도서관에서는 조용히 해요.',
    '아빠와 자전거를 타요.'
];

const KINDER6_ENGLISH_SENTENCES = [
    { en: 'I see a cute cat.', ko: '나는 귀여운 고양이를 봐요.', word: 'Cat', emoji: '🐱' },
    { en: 'It is a red apple.', ko: '그것은 빨간 사과예요.', word: 'Apple', emoji: '🍎' },
    { en: 'I like cold milk.', ko: '나는 시원한 우유가 좋아요.', word: 'Milk', emoji: '🥛' },
    { en: 'Look at the bright star.', ko: '반짝이는 별을 보세요.', word: 'Star', emoji: '⭐' },
    { en: 'The dog can run fast.', ko: '강아지는 빠르게 달릴 수 있어요.', word: 'Dog', emoji: '🐶' },
    { en: 'I have a blue hat.', ko: '나는 파란 모자를 가지고 있어요.', word: 'Hat', emoji: '🧢' },
    { en: 'This is a big bear.', ko: '이것은 큰 곰이에요.', word: 'Bear', emoji: '🐻' },
    { en: 'We ride a yellow bus.', ko: '우리는 노란 버스를 타요.', word: 'Bus', emoji: '🚌' },
    { en: 'The frog jumps high.', ko: '개구리가 높이 점프해요.', word: 'Frog', emoji: '🐸' },
    { en: 'I love my sweet cake.', ko: '나는 달콤한 케이크가 좋아요.', word: 'Cake', emoji: '🍰' }
];

// Picks `count` of the consecutive numbers with at most `maxRun` neighbours in a row
function pickSpreadItems(numbers, count, maxRun) {
    for (let attempt = 0; attempt < 2000; attempt++) {
        const picked = shuffleFair(numbers).slice(0, count).sort((a, b) => a - b);
        let run = 1;
        const ok = picked.every((n, i) => {
            run = i > 0 && n === picked[i - 1] + 1 ? run + 1 : 1;
            return run <= maxRun;
        });
        if (ok) return new Set(picked);
    }
    // Practically unreachable: evenly spaced items
    return new Set(Array.from({ length: count }, (_, i) => numbers[Math.floor(i * numbers.length / count)]));
}

// 6 different problems, addition and subtraction in turn (3+6 and 6+3 count as the same)
function buildKinder6MathProblems(level) {
    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const used = new Set();
    const problems = [];
    // At level 18, two of the three additions carry over ten
    const carryFlags = shuffleFair([true, true, false]);
    while (problems.length < 6) {
        const isAdd = problems.length % 2 === 0;
        let a, b;
        if (level === '18') {
            if (isAdd) {
                a = rand(2, 9);
                b = rand(2, 9);
                if ((a + b > 10) !== carryFlags[problems.length / 2]) continue;
            } else {
                a = rand(10, 18);
                b = rand(2, 9);
            }
        } else if (isAdd) {
            a = rand(1, 9);
            b = rand(1, 10 - a);
        } else {
            a = rand(3, 10);
            b = rand(1, a - 1);
        }
        const key = isAdd ? `${Math.min(a, b)}+${Math.max(a, b)}` : `${a}-${b}`;
        if (used.has(key)) continue;
        used.add(key);
        problems.push({ a, b, isAdd });
    }
    return problems;
}

// 6 numbers changing by a fixed step; the first two are always shown
function buildKinder6NumberPattern() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const [step, starts] = pick([
        [2, [1, 2, 3, 4, 5, 6, 7, 8]],
        [3, [1, 2, 3, 4, 5]],
        [5, [5, 10, 15, 20]],
        [10, [10, 20, 30, 40]],
        [-1, [10, 12, 15, 18, 20]],
        [-2, [12, 14, 15, 16, 18, 20]]
    ]);
    const start = pick(starts);
    return {
        seq: Array.from({ length: 6 }, (_, i) => start + step * i),
        blanks: shuffleFair([2, 3, 4, 5]).slice(0, 2)
    };
}

function createKinder6StudySection(container) {
    container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'child-study-wrapper k6-wrapper';

    // =========================================================================
    // PAGE 1 (앞면): 빈칸 수 순서 + Aa~Zz + 시계(읽기2+그리기1) + 기초 덧셈뺄셈 6문제
    // =========================================================================

    // 1. 빈칸 수 순서 채우기 (20칸 중 일부 빈칸)
    const numRangeVal = document.getElementById('kinder6-number-range')?.value || '1_20';
    let startNum = 1;
    let endNum = 20;
    if (numRangeVal === '11_30') { startNum = 11; endNum = 30; }
    else if (numRangeVal === '31_50') { startNum = 31; endNum = 50; }

    const numTitle = document.createElement('div');
    numTitle.className = 'child-section-title title-num';
    numTitle.innerHTML = `<i class="fas fa-sort-numeric-up" style="color: #0284c7;"></i> 오늘의 수 순서 익히기 (${startNum} ~ ${endNum} 빈칸 채우기)`;
    wrapper.appendChild(numTitle);

    const numGrid = document.createElement('div');
    numGrid.className = 'child-number-grid';

    // Always 8 blanks: first and last stay filled, at most 3 blanks in a row
    const blankNums = pickSpreadItems(Array.from({ length: endNum - startNum - 1 }, (_, i) => startNum + 1 + i), 8, 3);
    for (let n = startNum; n <= endNum; n++) {
        const cell = document.createElement('div');
        const isBlank = blankNums.has(n);
        cell.className = `child-number-cell has-crosshair ${isBlank ? 'k6-num-blank' : 'k6-num-given'}`;
        cell.innerHTML = isBlank ? '' : `<span>${n}</span>`;
        numGrid.appendChild(cell);
    }
    wrapper.appendChild(numGrid);

    // 2. 알파벳 쓰기 (기본: 대소문자 함께 Aa~Zz)
    const alphaMode = document.getElementById('kinder6-alphabet-mode')?.value || 'mixed';
    const alphaTitleText = alphaMode === 'upper' ? 'A~Z 대문자 따라쓰기' : alphaMode === 'lower' ? 'a~z 소문자 따라쓰기' : 'Aa~Zz 대소문자 함께 쓰기';

    const alphaTitle = document.createElement('div');
    alphaTitle.className = 'child-section-title title-alpha';
    // Recall mode: every letter is still written, but 6 separate cells have no letter to trace
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const isRecall = document.getElementById('kinder6-alphabet-recall')?.checked ?? false;
    const recallIdx = isRecall ? pickSpreadItems(letters.map((_, i) => i).slice(1, -1), 6, 1) : new Set();
    alphaTitle.innerHTML = `<i class="fas fa-font" style="color: #8b5cf6;"></i> 오늘의 알파벳 쓰기 (${isRecall ? '빈칸은 앞뒤 글자를 보고 떠올려 써요' : alphaTitleText})`;
    wrapper.appendChild(alphaTitle);

    const alphaGrid = document.createElement('div');
    alphaGrid.className = 'child-alpha-grid';
    letters.forEach((letter, idx) => {
        const cell = document.createElement('div');
        cell.className = `child-alpha-cell has-ruling${recallIdx.has(idx) ? ' k6-alpha-recall' : ''}`;
        let charText = letter;
        if (alphaMode === 'lower') {
            charText = letter.toLowerCase();
        } else if (alphaMode === 'mixed') {
            charText = `${letter} ${letter.toLowerCase()}`;
            cell.classList.add('is-mixed');
        }
        cell.innerHTML = recallIdx.has(idx) ? '' : `<span>${charText}</span>`;
        alphaGrid.appendChild(cell);
    });

    const praiseCell = document.createElement('div');
    praiseCell.className = 'child-alpha-cell praise-cell';
    praiseCell.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1.1;">
            <span style="font-size: 1.35rem;">⭐</span>
            <span style="font-size: 0.65rem; font-weight: 800; color: #b45309; margin-top: 2px;">참 잘했어요!</span>
        </div>
    `;
    alphaGrid.appendChild(praiseCell);
    wrapper.appendChild(alphaGrid);

    // 3. 시계 공부 (읽기 2문제 + 바늘 그리기 1문제)
    const clockType = document.getElementById('kinder6-clock-type')?.value || 'half';
    const clockTitle = document.createElement('div');
    clockTitle.className = 'child-section-title title-clock';
    clockTitle.innerHTML = `<i class="fas fa-clock" style="color: #f59e0b;"></i> 오늘의 시계 공부 (1·2번: 시간 읽기 / 3번: 시계바늘 직접 그리기)`;
    wrapper.appendChild(clockTitle);

    const clockGrid = document.createElement('div');
    clockGrid.className = 'child-clock-grid k6-clock-grid';

    const clockQuestions = [];
    const usedClocks = new Set();
    while (clockQuestions.length < 3) {
        const h = Math.floor(Math.random() * 12) + 1;
        let m = 0;
        if (clockType === 'five_min') {
            m = (clockQuestions.length < 2) ? (Math.floor(Math.random() * 11) + 1) * 5 : Math.floor(Math.random() * 12) * 5;
        } else if (clockType === 'half') {
            m = Math.random() < 0.5 ? 30 : 0;
        }
        const key = `${h}:${m}`;
        if (!usedClocks.has(key)) {
            usedClocks.add(key);
            clockQuestions.push({ h, m });
        }
    }

    clockQuestions.forEach((cq, idx) => {
        const isDraw = (idx === 2);
        const clockCard = document.createElement('div');
        clockCard.className = 'child-clock-card';
        clockCard.innerHTML = `
            <div class="child-clock-qnum">${idx + 1}</div>
            <div class="child-clock-svg-wrap">
                ${typeof generateClockSVG === 'function' ? generateClockSVG(cq.h, cq.m, !isDraw) : ''}
            </div>
            <div class="child-clock-answer">
                ${isDraw
                    ? `<span class="child-clock-target">${cq.h}시 ${cq.m === 0 ? '정각' : cq.m + '분'}</span>`
                    : (clockType === 'hour'
                        ? `<span class="child-clock-box"></span><span class="child-clock-unit">시</span>`
                        : `<span class="child-clock-box"></span><span class="child-clock-unit">시</span><span class="child-clock-box"></span><span class="child-clock-unit">분</span>`)
                }
            </div>
        `;
        clockGrid.appendChild(clockCard);
    });
    wrapper.appendChild(clockGrid);

    // 4. 기초 덧셈 · 뺄셈 (6문제: 가로식 3x2 그리드)
    const mathLv = document.getElementById('kinder6-math-level')?.value || '10';
    const mathTitle = document.createElement('div');
    mathTitle.className = 'child-section-title';
    mathTitle.style.borderColor = '#2563eb';
    mathTitle.innerHTML = `<i class="fas fa-plus-minus" style="color: #2563eb;"></i> 오늘의 기초 덧셈 · 뺄셈 (알맞은 답을 네모 칸에 써 보세요)`;
    wrapper.appendChild(mathTitle);

    const mathGrid = document.createElement('div');
    mathGrid.className = 'k6-math-grid';

    buildKinder6MathProblems(mathLv).forEach(({ a, b, isAdd }, i) => {
        const card = document.createElement('div');
        card.className = 'k6-math-card';
        card.innerHTML = `
            <span class="k6-math-num">${i + 1}</span>
            <span class="k6-math-expr">${a} <span class="${isAdd ? 'k6-op-add' : 'k6-op-sub'}">${isAdd ? '+' : '-'}</span> ${b} =</span>
            <span class="k6-math-box"></span>
        `;
        mathGrid.appendChild(card);
    });
    wrapper.appendChild(mathGrid);

    container.appendChild(wrapper);

    // =========================================================================
    // PAGE 2 (뒷면): 받침 한글·짧은 문장 + 그림 영단어·기초 영어문장 + 10 만들기 & 규칙/비교
    // =========================================================================
    const previewArea = document.querySelector('.preview-area');
    if (previewArea) {
        const page2Paper = document.createElement('div');
        page2Paper.className = 'paper daily-page-2 kinder6-page-2';
        page2Paper.id = 'printable-area-page2';

        const dateText = document.getElementById('sheet-date')?.innerText || '';
        page2Paper.innerHTML = `
            <div class="worksheet-header">
                <div class="worksheet-title">유치6세 오늘의 일일학습</div>
                <div class="user-info-area">
                    <div class="info-item" style="font-size: 0.95rem; font-weight: 700; white-space: nowrap;">
                        <span>날짜:</span>
                        <div class="info-line date-trace-line">
                            <span class="trace-date-text">${dateText}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div id="sheet-content-page2" class="child-study-wrapper"></div>
        `;
        previewArea.appendChild(page2Paper);

        const p2 = page2Paper.querySelector('#sheet-content-page2');

        // 1) 받침 있는 한글 낱말 2개 (큼직한 정사각 칸으로 끝까지 꽉 채움)
        const korTitle = document.createElement('div');
        korTitle.className = 'child-section-title title-hangeul';
        korTitle.innerHTML = `<i class="fas fa-pencil-alt" style="color: #ec4899;"></i> 오늘의 받침 한글 단어 · 짧은 문장 쓰기 (끝까지 따라 써 보아요)`;
        p2.appendChild(korTitle);

        const pickedBatchim = pickReviewItems('kinder6', 'hangeul', [{ weight: 1, pool: KINDER6_BATCHIM_WORDS }], 2);
        const pickedPhonics = pickReviewItems('kinder6', 'english', [{ weight: 1, pool: CHILD_PHONICS_POOL }], 4);
        const pickedSentence = pickReviewItems('kinder6', 'sentence', [{ weight: 1, pool: KINDER6_SHORT_SENTENCES.map(text => ({ text })) }], 1, false);
        // Remembered when the sheet is printed (see recordReviewPrint)
        reviewCurrentSheet = { type: 'kinder6', items: { hangeul: pickedBatchim, english: pickedPhonics, sentence: pickedSentence } };
        updateReviewStatus('kinder6');
        const reviewTag = '<span class="elem3-review-tag">복습</span>';
        const batchimWrap = document.createElement('div');
        batchimWrap.className = 'k6-hangeul-wrap';

        pickedBatchim.forEach(item => {
            const row = document.createElement('div');
            row.className = 'child-study-row k6-hangeul-row';

            const info = document.createElement('div');
            info.className = 'child-info-cell k6-info-cell';
            info.innerHTML = `
                <div style="font-size: ${item.isReview ? '1.5rem' : '2rem'}; line-height: 1;">${item.emoji}</div>
                <div style="font-size: 0.85rem; font-weight: 800; color: #be185d; margin-top: 3px;">${item.word}</div>
                ${item.isReview ? reviewTag : ''}
            `;
            row.appendChild(info);

            const chars = item.word.split('');
            // 1 set model + 2 sets trace + 1 set blank = 8 large square cells filling 100% width
            chars.forEach(ch => {
                const c = document.createElement('div');
                c.className = 'child-model-cell k6-kor-cell has-crosshair';
                c.innerHTML = `<span>${ch}</span>`;
                row.appendChild(c);
            });
            for (let rep = 0; rep < 2; rep++) {
                chars.forEach(ch => {
                    const c = document.createElement('div');
                    c.className = 'child-trace-cell k6-kor-cell has-crosshair';
                    c.innerHTML = `<span>${ch}</span>`;
                    row.appendChild(c);
                });
            }
            chars.forEach(() => {
                const c = document.createElement('div');
                c.className = 'child-blank-cell k6-kor-cell has-crosshair';
                row.appendChild(c);
            });
            batchimWrap.appendChild(row);
        });

        // 짧은 문장 한 줄
        const sentRow = document.createElement('div');
        sentRow.className = 'k6-sentence-boxes';
        sentRow.innerHTML = [...pickedSentence[0].text].map(ch => ch === ' '
            ? '<div class="k6-sent-gap"></div>'
            : `<div class="k6-sent-box child-trace-cell has-crosshair"><span>${ch}</span></div>`).join('');
        batchimWrap.appendChild(sentRow);
        p2.appendChild(batchimWrap);

        // 2) 그림 영단어 (4개 · 2x2)
        const engTitle = document.createElement('div');
        engTitle.className = 'child-section-title title-alpha';
        engTitle.innerHTML = `<i class="fas fa-book-open" style="color: #8b5cf6;"></i> 오늘의 그림 영단어 파닉스 (그림을 보고 영단어를 따라 써요)`;
        p2.appendChild(engTitle);

        const phonicsGrid = document.createElement('div');
        phonicsGrid.className = 'zombie-phonics-grid';
        pickedPhonics.forEach(item => {
            const card = document.createElement('div');
            card.className = 'zombie-phonics-card';
            card.innerHTML = `
                <div class="zombie-phonics-info">
                    <span class="zombie-phonics-emoji">${item.emoji}</span>
                    <div class="zombie-phonics-meta">
                        <span class="zombie-phonics-word">${item.word}</span>
                        <span class="zombie-phonics-ko">${item.ko}</span>
                        ${item.isReview ? reviewTag : ''}
                    </div>
                </div>
                <div class="zombie-phonics-4line${item.word.length >= 6 ? ' is-long' : ''}">
                    <span class="zombie-phonics-trace">${item.word}</span>
                    <span class="zombie-phonics-trace">${item.word}</span>
                </div>
            `;
            phonicsGrid.appendChild(card);
        });
        p2.appendChild(phonicsGrid);

        // 3) 10 가르기 (2문제) + 그림자 짝꿍 선 잇기 (1문제) + 수 크기 비교 (1문제)
        const bondTitle = document.createElement('div');
        bondTitle.className = 'child-section-title';
        bondTitle.style.borderColor = '#0ea5e9';
        bondTitle.innerHTML = `<i class="fas fa-code-branch" style="color: #0ea5e9;"></i> 오늘의 10 가르기 · 그림자 잇기 · 수 비교`;
        p2.appendChild(bondTitle);

        const bottomGrid = document.createElement('div');
        bottomGrid.className = 'k6-bottom-grid';

        const usedA = new Set();
        for (let i = 0; i < 2; i++) {
            let a;
            do {
                a = Math.floor(Math.random() * 9) + 1; // 1 ~ 9
            } while (usedA.has(a));
            usedA.add(a).add(10 - a); // 3·7 and 7·3 are the same question
            const b = 10 - a;
            const leftBlank = (i % 2 === 1);

            const card = document.createElement('div');
            card.className = 'zombie-bond-card k6-bond-card';
            card.innerHTML = `
                <div class="bond-type-badge is-split">10 가르기</div>
                <div class="bond-diagram">
                    <div class="bond-top-node is-filled">10</div>
                    <svg class="bond-lines-svg" viewBox="0 0 110 26" width="110" height="26">
                        <line x1="55" y1="2" x2="25" y2="24" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
                        <line x1="55" y1="2" x2="85" y2="24" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>
                    </svg>
                    <div class="bond-bottom-row">
                        <div class="bond-child-node ${leftBlank ? 'is-blank' : 'is-filled'}">${leftBlank ? '' : a}</div>
                        <div class="bond-child-node ${leftBlank ? 'is-filled' : 'is-blank'}">${leftBlank ? b : ''}</div>
                    </div>
                </div>
            `;
            bottomGrid.appendChild(card);
        }

        // Card 3: Shadow Matching (선 잇기)
        const shadowPool = ['🐶', '🚗', '🦋', '🌳', '🚀', '🐘', '🐢', '🍎', '☂️', '🐟', '🌸', '🐰'];
        const chosenShadows = [...shadowPool].sort(() => 0.5 - Math.random()).slice(0, 3);
        let rightShadows = [...chosenShadows].sort(() => 0.5 - Math.random());
        if (rightShadows.every((v, idx) => v === chosenShadows[idx])) {
            rightShadows = [rightShadows[1], rightShadows[2], rightShadows[0]];
        }
        const shadowCard = document.createElement('div');
        shadowCard.className = 'zombie-bond-card k6-bond-card k6-extra-card';
        shadowCard.innerHTML = `
            <div class="bond-type-badge k6-badge-shadow">그림자 잇기</div>
            <div class="k6-shadow-match">
                <div class="k6-shadow-col">
                    ${chosenShadows.map(em => `<div class="k6-sh-item"><span>${em}</span><i class="k6-sh-dot"></i></div>`).join('')}
                </div>
                <div class="k6-shadow-col right">
                    ${rightShadows.map(em => `<div class="k6-sh-item"><i class="k6-sh-dot"></i><span class="k6-silhouette">${em}</span></div>`).join('')}
                </div>
            </div>
        `;
        bottomGrid.appendChild(shadowCard);

        // Card 4: Number Comparison (>, =, <)
        // One "=" and two different pairs, in random order
        const cmpRows = shuffleFair([true, false, false]).map(isEqual => {
            const [x, other] = shuffleFair([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
            return `<div class="k6-cmp-row"><b>${x}</b><span class="k6-cmp-circle"></span><b>${isEqual ? x : other}</b></div>`;
        });
        const cmpCard = document.createElement('div');
        cmpCard.className = 'zombie-bond-card k6-bond-card k6-extra-card';
        cmpCard.innerHTML = `
            <div class="bond-type-badge k6-badge-cmp">&gt; = &lt; 비교</div>
            <div class="k6-cmp-list">${cmpRows.join('')}</div>
        `;
        bottomGrid.appendChild(cmpCard);

        p2.appendChild(bottomGrid);

        // 4) 심화 규칙 찾기 (긴 그림 패턴 빈칸 2개 + 숫자 뛰어세기 규칙)
        const patternTitle = document.createElement('div');
        patternTitle.className = 'child-section-title';
        patternTitle.style.borderColor = '#10b981';
        patternTitle.innerHTML = `<i class="fas fa-puzzle-piece" style="color: #10b981;"></i> 오늘의 생각 쑥쑥 규칙 찾기 (규칙을 찾아 빈칸을 채워 보세요)`;
        p2.appendChild(patternTitle);

        const advGrid = document.createElement('div');
        advGrid.className = 'k6-adv-pattern-grid';

        // Card 1: Kid-friendly Picture Pattern (Number Code Legend OR 3x3 Mini Picture Sudoku — no hard emoji drawing!)
        const advSets = [
            ['🍎', '🍌', '🍇'],
            ['⭐', '🌙', '☀️'],
            ['🐶', '🐱', '🐰'],
            ['🚗', '🚌', '🚀'],
            ['🌸', '🍀', '🌷'],
            ['🍓', '🍊', '🍉']
        ];
        const chosenSet = advSets[Math.floor(Math.random() * advSets.length)];
        const [pa, pb, pc] = chosenSet;
        const card1 = document.createElement('div');
        card1.className = 'k6-adv-card';

        if (Math.random() < 0.5) {
            // Format A: 어울리지 않는 하나 찾기 (분류 사고력)
            const oddCategories = [
                { hint: '과일이 아닌 것', items: ['🍎', '🍌', '🍇', '🍓'], odd: '🚗' },
                { hint: '탈것이 아닌 것', items: ['🚗', '🚌', '✈️', '🚢'], odd: '🐶' },
                { hint: '물속에 살지 않는 것', items: ['🐟', '🐳', '🦀', '🐙'], odd: '🐱' },
                { hint: '학용품이 아닌 것', items: ['✏️', '📒', '📏', '✂️'], odd: '🍔' },
                { hint: '동물이 아닌 것', items: ['🐶', '🐱', '🐰', '🐻'], odd: '🌸' },
                { hint: '음식이 아닌 것', items: ['🍕', '🍔', '🍣', '🍩'], odd: '⚽' },
                { hint: '날씨가 아닌 것', items: ['☀️', '🌧️', '❄️', '⚡'], odd: '🪑' },
                { hint: '옷·신발이 아닌 것', items: ['👕', '👖', '🧦', '👟'], odd: '🍌' },
                { hint: '꽃·식물이 아닌 것', items: ['🌸', '🌷', '🌻', '🍀'], odd: '🚀' },
                { hint: '악기가 아닌 것', items: ['🎹', '🎸', '🥁', '🎺'], odd: '🐢' }
            ];
            const pickedCat = oddCategories[Math.floor(Math.random() * oddCategories.length)];
            const mixedItems = [...pickedCat.items, pickedCat.odd].sort(() => 0.5 - Math.random());
            card1.innerHTML = `
                <div class="k6-adv-header">
                    <span class="zombie-think-badge pattern">1. 어울리지 않는 그림</span>
                    <span class="zombie-think-hint">다른 하나에 <b>X표</b> 해요!</span>
                </div>
                <div class="k6-odd-row">
                    ${mixedItems.map(em => `<span class="k6-odd-item">${em}</span>`).join('')}
                </div>
                <div class="k6-odd-tip">💡 나머지 4개와 <b>다른 종류</b>를 찾아보세요!</div>
            `;
        } else {
            // Format B: Legend-based Circle & Number Pattern (write ①/②/③ in (가),(나) blanks)
            const seqTemplates = [
                { seq: [0, 1, 2, 0, 1, 2, 0, 1, 2], blanks: [4, 8] },
                { seq: [0, 0, 1, 0, 0, 1, 0, 0, 1], blanks: [2, 7] },
                { seq: [0, 1, 2, 2, 0, 1, 2, 2], blanks: [3, 5] }
            ];
            const tpl = seqTemplates[Math.floor(Math.random() * seqTemplates.length)];
            const usedCount = Math.max(...tpl.seq) + 1;
            const blankLabels = ['가', '나'];
            let bIdx = 0;
            card1.innerHTML = `
                <div class="k6-adv-header">
                    <span class="zombie-think-badge pattern">1. 그림 번호 규칙</span>
                    <span class="zombie-think-hint">규칙을 찾아 <b>가·나</b>에 번호를 써요!</span>
                </div>
                <div class="k6-adv-seq">
                    ${tpl.seq.map((val, idx) => tpl.blanks.includes(idx)
                        ? `<span class="k6-adv-blank-box named">${blankLabels[bIdx++]}</span>`
                        : `<span class="k6-adv-emoji">${chosenSet[val]}</span>`).join('')}
                </div>
                <div class="k6-pic-code-bar">
                    ${chosenSet.slice(0, usedCount).map((em, i) => `<span class="k6-code-pill"><b>${i + 1}</b>=${em}</span>`).join('')}
                    <span class="k6-code-ans-group">가:<span class="k6-mini-write"></span> 나:<span class="k6-mini-write"></span></span>
                </div>
            `;
        }
        advGrid.appendChild(card1);

        // Card 2: Number Sequence Pattern (skip counting with 2 blanks)
        const np = buildKinder6NumberPattern();

        const card2 = document.createElement('div');
        card2.className = 'k6-adv-card';
        card2.innerHTML = `
            <div class="k6-adv-header">
                <span class="zombie-think-badge count">2. 수 규칙 찾기</span>
                <span class="zombie-think-hint">어떻게 변하는지 빈칸을 채워요!</span>
            </div>
            <div class="k6-num-seq-row">
                ${np.seq.map((val, idx) => np.blanks.includes(idx)
                    ? `<span class="k6-num-seq-blank"></span>`
                    : `<span class="k6-num-seq-item">${val}</span>`).join('<span class="k6-seq-arrow">→</span>')}
            </div>
            <div class="k6-num-seq-tip">💡 앞뒤 숫자의 차이를 먼저 살펴보세요!</div>
        `;
        advGrid.appendChild(card2);

        p2.appendChild(advGrid);
    }
}

// ============================================================================
// 초등3 일일학습 (2P 양면):
//   1P: 한자 4자 + 사자성어 2개 + 두뇌 연산 수학 2문제 (초등2와 동일 구조)
//   2P: 필수 영단어 4개(축소) + 예문 2줄 + 과학·수학 공식 탐구 3문제
// ============================================================================
function toggleAllElem3Eng(selectAll) {
    for (let i = 123; i <= 145; i++) {
        const chk = document.getElementById(`elem3-eng-${i}`);
        if (chk) chk.checked = selectAll;
    }
    updateElem3EngCountBadge();
    refreshContent();
}

// --- 복습 기록: printed items are kept in this browser, avoided for a while, then shown again ---
const REVIEW_DAYS = [3, 7, 14, 30]; // wait before the 1st, 2nd, 3rd and 4th review
const englishWordKey = x => String(x.word || '').trim().toLowerCase();
// Element ids are `${type}-review-on` and `${type}-history-status`
const REVIEW_SHEETS = {
    elem3: {
        name: '초등3',
        storageKey: 'study_elem3_history',
        keys: { hanja: x => x.character, gosa: x => x.hanja, english: englishWordKey },
        summary: n => `한자 ${n('hanja')}자 · 사자성어 ${n('gosa')}개 · 영단어 ${n('english')}개`
    },
    kinder6: {
        name: '유치6세',
        storageKey: 'study_kinder6_history',
        keys: { hangeul: x => x.word, english: englishWordKey, sentence: x => x.text },
        summary: n => `한글 ${n('hangeul')}개 · 영단어 ${n('english')}개 · 문장 ${n('sentence')}개`
    }
};
let reviewCurrentSheet = null; // { type, items: { kind: [...] } } of the sheet on screen

function getLocalDateString(d = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function daysSinceDate(dateStr) {
    return Math.round((Date.parse(getLocalDateString()) - Date.parse(dateStr)) / 86400000);
}

function loadReviewHistory(type) {
    const { storageKey, keys } = REVIEW_SHEETS[type];
    let saved = null;
    try {
        saved = JSON.parse(localStorage.getItem(storageKey));
    } catch (e) {}
    const empty = Object.fromEntries(Object.keys(keys).map(kind => [kind, {}]));
    return { ...empty, lastDate: '', ...(saved || {}) };
}

function isReviewOn(type) {
    return document.getElementById(`${type}-review-on`)?.checked ?? true;
}

/**
 * Picks items without repeats: one due review first, then items never printed,
 * then the ones printed longest ago. Without history every item is equally likely.
 * @param {'elem3'|'kinder6'} type
 * @param {string} kind one of the kinds in REVIEW_SHEETS[type].keys
 * @param {{weight: number, pool: object[]}[]} groups a group is drawn in proportion to its weight
 * @param {boolean} withReview false: only avoid recent items, never bring one back early
 */
function pickReviewItems(type, kind, groups, count, withReview = true) {
    const keyOf = REVIEW_SHEETS[type].keys[kind];
    const records = isReviewOn(type) ? loadReviewHistory(type)[kind] : {};
    const seenKeys = new Set();
    // Shuffling before removing duplicates also randomises which book a repeated word comes from
    const pools = groups.map(g => ({
        weight: g.weight,
        items: shuffleFair(g.pool).filter(x => {
            const key = keyOf(x);
            if (!key || seenKeys.has(key)) return false;
            seenKeys.add(key);
            return true;
        }).map(x => {
            const rec = records[keyOf(x)];
            return { item: x, rec, age: rec ? daysSinceDate(rec.last) : Infinity };
        })
    }));

    const picked = [];
    const take = (pool, entry) => {
        pool.items.splice(pool.items.indexOf(entry), 1);
        picked.push({ ...entry.item, isReview: !!entry.rec });
    };

    let due = null;
    if (withReview) pools.forEach(pool => pool.items.forEach(entry => {
        if (!entry.rec || entry.rec.n > REVIEW_DAYS.length) return;
        const overdue = entry.age - REVIEW_DAYS[entry.rec.n - 1];
        if (overdue >= 0 && (!due || overdue > due.overdue)) due = { pool, entry, overdue };
    }));
    if (due) take(due.pool, due.entry);

    while (picked.length < count) {
        const avail = pools.filter(p => p.items.length > 0);
        if (avail.length === 0) break;
        let r = Math.random() * avail.reduce((acc, p) => acc + p.weight, 0);
        const pool = avail.find(p => (r -= p.weight) < 0) || avail[avail.length - 1];
        // Items are already shuffled, so the first of the oldest is a random choice
        take(pool, pool.items.reduce((best, x) => (x.age > best.age ? x : best)));
    }
    return shuffleFair(picked);
}

function recordReviewPrint() {
    const type = reviewCurrentSheet?.type;
    if (!type || currentType !== type || !isReviewOn(type)) return;
    const { storageKey, keys } = REVIEW_SHEETS[type];
    const today = getLocalDateString();
    const history = loadReviewHistory(type);
    Object.keys(keys).forEach(kind => reviewCurrentSheet.items[kind].forEach(x => {
        const key = keys[kind](x);
        const rec = history[kind][key];
        if (rec && rec.last === today) return; // same sheet printed twice in a day
        history[kind][key] = { last: today, n: (rec?.n || 0) + 1 };
    }));
    history.lastDate = today;
    try {
        localStorage.setItem(storageKey, JSON.stringify(history));
    } catch (e) {}
    updateReviewStatus(type);
}
window.addEventListener('afterprint', recordReviewPrint);

function updateReviewStatus(type) {
    const box = document.getElementById(`${type}-history-status`);
    if (!box) return;
    const h = loadReviewHistory(type);
    box.textContent = h.lastDate
        ? `지금까지 ${REVIEW_SHEETS[type].summary(kind => Object.keys(h[kind]).length)} (마지막 인쇄 ${h.lastDate})`
        : '아직 기록이 없습니다. 인쇄하면 기록됩니다.';
}

function clearReviewHistory(type) {
    const { name, storageKey } = REVIEW_SHEETS[type];
    if (!confirm(`${name} 복습 기록을 모두 지울까요? 되돌릴 수 없습니다.`)) return;
    try {
        localStorage.removeItem(storageKey);
    } catch (e) {}
    refreshContent();
}

function createElem3StudySection(container) {
    container.innerHTML = '';

    const oldPage2 = document.getElementById('printable-area-page2');
    if (oldPage2) oldPage2.remove();
    document.querySelectorAll('.ws-answer-qr-badge').forEach(el => el.remove());

    // PAGE 1: Hanja (4, weighted by per-level ratio!) + Sajaseongeo (2) + Brain Math (2)
    const levelDefs3 = [
        ['8', typeof HANJA_8_DATA !== 'undefined' ? HANJA_8_DATA : null, '8급'],
        ['7', typeof HANJA_7_DATA !== 'undefined' ? HANJA_7_DATA : null, '7급'],
        ['6', typeof HANJA_6_DATA !== 'undefined' ? HANJA_6_DATA : null, '6급'],
        ['jun5', typeof HANJA_JUN5_DATA !== 'undefined' ? HANJA_JUN5_DATA : null, '준5급'],
        ['5', typeof HANJA_5_DATA !== 'undefined' ? HANJA_5_DATA : null, '5급'],
        ['jun4', typeof HANJA_JUN4_DATA !== 'undefined' ? HANJA_JUN4_DATA : null, '준4급'],
        ['4', typeof HANJA_4_DATA !== 'undefined' ? HANJA_4_DATA : null, '4급'],
        ['jun3', typeof HANJA_JUN3_DATA !== 'undefined' ? HANJA_JUN3_DATA : null, '준3급'],
        ['3', typeof HANJA_3_DATA !== 'undefined' ? HANJA_3_DATA : null, '3급']
    ];
    let activeGroups = [];
    levelDefs3.forEach(([key, arr, label]) => {
        if (document.getElementById(`elem3-hanja-${key}`)?.checked && Array.isArray(arr) && arr.length > 0) {
            const weight = Math.max(1, parseInt(document.getElementById(`elem3-hanja-w-${key}`)?.value || '1', 10));
            activeGroups.push({ weight, pool: arr.map(x => ({ ...x, levelLabel: label })) });
        }
    });
    if (activeGroups.length === 0) {
        const fallback = typeof HANJA_JUN5_DATA !== 'undefined' ? HANJA_JUN5_DATA : (typeof HANJA_8_DATA !== 'undefined' ? HANJA_8_DATA : []);
        const fallbackLabel = typeof HANJA_JUN5_DATA !== 'undefined' ? '준5급' : '8급';
        activeGroups.push({ weight: 1, pool: fallback.map(x => ({ ...x, levelLabel: fallbackLabel })) });
    }
    const randomHanja = pickReviewItems('elem3', 'hanja', activeGroups, 4)
        .map(x => x.isReview ? { ...x, levelLabel: `${x.levelLabel} · 복습` } : x);
    createHanjaLevelSection(container, randomHanja, 4);

    let allGosaData = [];
    if (document.getElementById('elem3-gosa-jun4')?.checked && typeof GOSA_JUN4_DATA !== 'undefined') allGosaData.push(...GOSA_JUN4_DATA);
    if (document.getElementById('elem3-gosa-4')?.checked && typeof GOSA_4_DATA !== 'undefined') allGosaData.push(...GOSA_4_DATA);

    if (allGosaData.length === 0) {
        if (typeof GOSA_JUN4_DATA !== 'undefined') allGosaData.push(...GOSA_JUN4_DATA);
        else if (typeof GOSA_4_DATA !== 'undefined') allGosaData.push(...GOSA_4_DATA);
        else if (typeof GOSA_DATA !== 'undefined') allGosaData.push(...GOSA_DATA);
    }

    const selectedGosaList = pickReviewItems('elem3', 'gosa', [{ weight: 1, pool: allGosaData.filter(x => x && x.hanja) }], 2);
    selectedGosaList.forEach(gosaItem => {
        const card = document.createElement('div');
        card.className = 'daily-gosa-card';
        card.style.marginTop = '6px';
        card.style.marginBottom = '6px';
        card.style.padding = '7px 12px 9px';

        const info = document.createElement('div');
        info.className = 'daily-gosa-info';
        info.style.paddingBottom = '5px';
        info.style.marginBottom = '6px';
        info.innerHTML = `
            <div class="daily-gosa-header">
                <span class="daily-gosa-hanja">${gosaItem.hanja}</span>
                <span class="daily-gosa-korean">(${gosaItem.korean})</span>
                ${gosaItem.isReview ? '<span class="elem3-review-tag">복습</span>' : ''}
            </div>
            <div class="daily-gosa-meaning">${gosaItem.meaning}</div>
        `;
        card.appendChild(info);

        const boxesWrap = document.createElement('div');
        boxesWrap.className = 'daily-gosa-boxes-wrap';

        const traceGroup = document.createElement('div');
        traceGroup.className = 'daily-gosa-box-group';
        for (let i = 0; i < 4; i++) {
            const ch = gosaItem.hanja[i] || '';
            const cell = document.createElement('div');
            cell.className = 'daily-gosa-cell stroke-guide';
            cell.style.width = '58px';
            cell.style.height = '58px';
            cell.innerHTML = `<span>${ch}</span>`;
            traceGroup.appendChild(cell);
        }
        boxesWrap.appendChild(traceGroup);

        const divider = document.createElement('div');
        divider.className = 'daily-gosa-divider';
        divider.innerHTML = '<i class="fas fa-arrow-right"></i>';
        boxesWrap.appendChild(divider);

        const blankGroup = document.createElement('div');
        blankGroup.className = 'daily-gosa-box-group';
        for (let i = 0; i < 4; i++) {
            const cell = document.createElement('div');
            cell.className = 'daily-gosa-cell blank';
            cell.style.width = '58px';
            cell.style.height = '58px';
            blankGroup.appendChild(cell);
        }
        boxesWrap.appendChild(blankGroup);

        card.appendChild(boxesWrap);
        container.appendChild(card);
    });

    createBrainMathSection(container, 2, 'elem3-math2-diff', 'elem3-math2-type');
    const elem3BrainMath = container.querySelector('.daily-brain-math-wrap');
    if (elem3BrainMath) elem3BrainMath.classList.add('elem3-brain-math');

    // PAGE 2: Compact English (4 words + 2 sentences) + Science & Math Formula Exploration (3 problems)
    let allEnglishData = [];
    for (let i = 123; i <= 145; i++) {
        const chk = document.getElementById(`elem3-eng-${i}`);
        const dataVar = window[`ENGLISH_JUNIOR${i}_DATA`];
        if (chk?.checked && Array.isArray(dataVar)) {
            allEnglishData.push(...dataVar);
        }
    }
    if (allEnglishData.length === 0) {
        for (let i = 123; i <= 145; i++) {
            const dataVar = window[`ENGLISH_JUNIOR${i}_DATA`];
            if (Array.isArray(dataVar) && dataVar.length > 0) allEnglishData.push(...dataVar);
        }
    }
    const randomEnglish = pickReviewItems('elem3', 'english', [{ weight: 1, pool: allEnglishData }], 4);

    // Remembered when the sheet is printed (see recordReviewPrint)
    reviewCurrentSheet = { type: 'elem3', items: { hanja: randomHanja, gosa: selectedGosaList, english: randomEnglish } };
    updateReviewStatus('elem3');

    const previewArea = document.querySelector('.preview-area');
    if (previewArea) {
        const page2Paper = document.createElement('div');
        page2Paper.className = 'paper elem3-page-2';
        page2Paper.id = 'printable-area-page2';

        page2Paper.innerHTML = `
            <div id="sheet-content-page2"></div>
        `;
        previewArea.appendChild(page2Paper);

        const page2Content = page2Paper.querySelector('#sheet-content-page2');

        // 1) Compact English Words (4 words in 2x2 grid)
        const engWrap = document.createElement('div');
        engWrap.className = 'elem3-eng-section';
        const engHeader = document.createElement('div');
        engHeader.className = 'elem3-sec-header';
        engHeader.innerHTML = `<i class="fas fa-book-open" style="color:#4f46e5;"></i> 오늘의 필수 영단어 &amp; 핵심 문장`;
        engWrap.appendChild(engHeader);

        const engGrid = document.createElement('div');
        engGrid.className = 'elem3-eng-grid';
        randomEnglish.forEach(item => {
            const card = document.createElement('div');
            card.className = 'elem3-eng-card';
            card.innerHTML = `
                <div class="elem3-eng-top">
                    <span class="elem3-eng-word">${item.word}${item.isReview ? ' <span class="elem3-review-tag">복습</span>' : ''}</span>
                    <span class="elem3-eng-meaning">${item.meaning}</span>
                </div>
                <div class="elem3-eng-trace-line"></div>
            `;
            engGrid.appendChild(card);
        });
        engWrap.appendChild(engGrid);

        // 4 example sentences (blank 4-line row, no gray trace text)
        const sentList = document.createElement('div');
        sentList.className = 'elem3-sent-list';
        randomEnglish.slice(0, 4).forEach((item, idx) => {
            const sentenceText = (item.sentence && item.sentence.trim()) ? item.sentence.trim() : `${item.word}`;
            const highlightedEn = highlightWordInExampleSentence(sentenceText, item.word);
            const row = document.createElement('div');
            row.className = 'elem3-sent-card';
            row.innerHTML = `
                <div class="elem3-sent-model">
                    <span class="elem3-sent-num">${idx + 1}</span>
                    <span class="elem3-sent-en">${highlightedEn}</span>
                    <span class="elem3-sent-ko">(${item.word}: ${item.meaning})</span>
                </div>
                <div class="elem3-sent-4line"></div>
            `;
            sentList.appendChild(row);
        });
        engWrap.appendChild(sentList);
        page2Content.appendChild(engWrap);

        // 2) Science & Math Formula Exploration (3 problems)
        const sciContainer = document.createElement('div');
        sciContainer.className = 'elem3-sci-section';
        page2Content.appendChild(sciContainer);
        renderElem3ScienceSection(sciContainer);

        // Put BOTH Answer QR Codes at the bottom of Page 2: left (1P) & right (2P) so camera never overlaps them
        const bmWrap3 = container.querySelector('.daily-brain-math-wrap');
        const qrFooter = document.createElement('div');
        qrFooter.className = 'ws-qr-footer-row';

        if (bmWrap3 && Array.isArray(bmWrap3._bmAnswers)) {
            qrFooter.appendChild(createQrBadgeElement({
                t: '3',
                s: [['1P 두뇌 수학', bmWrap3._bmAnswers.map((x, idx) => [`${idx + 1}`, compactQrAnswer(x.a)])]]
            }, '1P 정답 QR'));
        }
        if (Array.isArray(sciContainer._sciAnswers)) {
            qrFooter.appendChild(createQrBadgeElement({
                t: '3',
                s: [['2P 공식 탐구', sciContainer._sciAnswers.map((x, idx) => [`${idx + 1}`, compactQrAnswer(x.a)])]]
            }, '2P 정답 QR'));
        }
        page2Content.appendChild(qrFooter);
    }
}

// Korean particle by the number's final sound: 28을 / 32를, 6과 / 9와
function numJosa(n, withBatchim, withoutBatchim) {
    const last = Math.abs(Number(n)) % 10;
    return [0, 1, 3, 6, 7, 8].includes(last) ? withBatchim : withoutBatchim;
}

// Problems that need middle-school units (N, J, V, A, Ω) or concepts; the rest count as 초등 심화
const FORMULA_MID_KEYWORDS = [
    '뉴턴', '보일', '열량', '저항', '파동', '일정 성분비', '상대습도', '멘델',
    '피타고라스', '합차', '완전제곱', '기울기', '확률', '등비', '등차수열',
    '최소공배수', '정다각형', '뿔의', '중앙값', '최빈값', '범위', '가중',
    '위치에너지', '운동에너지', '일률', '가속도',
    '옴의 법칙', '전력량', '일(에너지)', '압력', '부력', '움직도르래'
];

function getFormulaLevel(cat) {
    const name = String(cat || '');
    if (name.startsWith('고등')) return 'high';
    return FORMULA_MID_KEYWORDS.some(k => name.includes(k)) ? 'mid' : 'elem';
}

function shuffleFair(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

/**
 * Picks `count` formula problems so every formula of the level is equally likely.
 * One problem per selected area comes first, then any formula; a formula repeats
 * (with different numbers) only after all formulas of the selection are used.
 * @param {string} level 'elem' | 'mid' | 'high' | 'all'
 * @param {string[]} areas any of physics, electric, earthchem, mathformula (empty = all)
 */
function pickFormulaProblems(level, areas, count) {
    const allAreas = ['physics', 'electric', 'earthchem', 'mathformula'];
    const useAreas = areas.length ? areas : allAreas;
    const sources = [];
    if (level !== 'high') sources.push(getElem3FormulaPools());
    if ((level === 'high' || level === 'all') && window.HIGH_SCHOOL_FORMULA_POOLS) {
        sources.push(window.HIGH_SCHOOL_FORMULA_POOLS);
    }

    // One generator may yield several formulas, so sample it and group the results by name
    const byCat = new Map();
    sources.forEach(pools => useAreas.forEach(area => pools[area].forEach(gen => {
        for (let i = 0; i < 24; i++) {
            const item = gen();
            if (level !== 'all' && getFormulaLevel(item.cat) !== level) continue;
            if (!byCat.has(item.cat)) byCat.set(item.cat, { area, items: [] });
            byCat.get(item.cat).items.push(item);
        }
    })));

    const chosen = [];
    const usedQuestions = new Set();
    const take = (cat) => {
        const item = byCat.get(cat).items.find(it => !usedQuestions.has(it.question));
        if (!item) return false;
        usedQuestions.add(item.question);
        chosen.push(item);
        return true;
    };

    const order = shuffleFair([...byCat.keys()]);
    const usedCats = new Set();
    for (const area of shuffleFair(useAreas)) {
        if (chosen.length >= count) break;
        const cat = order.find(c => byCat.get(c).area === area);
        if (cat && take(cat)) usedCats.add(cat);
    }
    for (const cat of order) {
        if (chosen.length >= count) break;
        if (!usedCats.has(cat)) take(cat);
    }
    let added = true;
    while (chosen.length < count && added) {
        added = false;
        for (const cat of shuffleFair(order)) {
            if (chosen.length >= count) break;
            if (take(cat)) added = true;
        }
    }
    return shuffleFair(chosen);
}

// 초등3 일일학습: 2 problems at 초등 심화 level
function generateElem3FormulaProblems() {
    const areas = ['physics', 'electric', 'earthchem', 'mathformula']
        .filter(area => document.getElementById(`elem3-sci-${area}`)?.checked ?? true);
    return pickFormulaProblems('elem', areas, 2);
}

// Battery picture with as many cells as the question says
function drawBatteries(count, isSeries) {
    const step = isSeries ? 14 : 13;
    const start = 52 - (count * step) / 2;
    const cells = Array.from({ length: count }, (_, i) => {
        const x = start + i * step;
        return isSeries
            ? `<rect x="${x}" y="20" width="10" height="14" rx="2" fill="#334155"/><rect x="${x + 10}" y="24" width="2" height="6" fill="#ca8a04"/>`
            : `<path d="M${x + 6} 8 L${x + 6} 44" stroke="#eab308" stroke-width="2"/><rect x="${x + 1}" y="19" width="10" height="15" rx="2" fill="#334155"/><rect x="${x + 4}" y="17" width="4" height="2" fill="#ca8a04"/>`;
    }).join('');
    const wires = isSeries ? 'M4 27 L100 27' : 'M4 8 L100 8 M4 44 L100 44';
    return `<svg viewBox="0 0 104 60" class="elem3-sci-svg">
        <path d="${wires}" stroke="#eab308" stroke-width="2"/>${cells}
        <text x="52" y="56" font-size="8" font-weight="700" text-anchor="middle" fill="#854d0e">1.5V ${count}개 ${isSeries ? '직렬' : '병렬'}</text>
    </svg>`;
}

function getElem3FormulaPools() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const pools = {
        physics: [
            // 1. 밀도
            () => {
                const vol = pick([10, 20, 25, 30, 40, 50]);
                const den = pick([0.4, 0.6, 0.8, 2, 3, 5]);
                const mass = Math.round(vol * den);
                const floats = den < 1;
                return {
                    cat: '물리 · 밀도',
                    badgeClass: 'cat-physics',
                    given: '물의 밀도 = 1 g/cm³',
                    formula: '밀도 = 질량(g) ÷ 부피(cm³)  |  물의 밀도 = 1 g/cm³',
                    question: `부피가 <b>${vol}cm³</b>이고 질량이 <b>${mass}g</b>인 블록이 있습니다. 이 블록의 밀도는 몇 g/cm³일까요? 또, 물에 넣으면 <b>뜰까요, 가라앉을까요?</b>`,
                    unit: 'g/cm³ / (뜨기·가라앉기)',
                    answer: `${den} g/cm³, ${floats ? '뜸' : '가라앉음'} (${mass} ÷ ${vol} = ${den} ${floats ? '<' : '>'} 1)`,
                    svg: `<svg viewBox="0 0 90 66" class="elem3-sci-svg">
                        <rect x="20" y="34" width="50" height="28" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
                        <path d="M21 43 Q35 39 45 43 T69 43 L69 61 L21 61 Z" fill="#bfdbfe"/>
                        <rect x="36" y="14" width="18" height="15" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
                        <text x="45" y="9" font-size="8" font-weight="700" text-anchor="middle" fill="#1d4ed8">${vol}cm³ / ${mass}g</text>
                    </svg>`
                };
            },
            // 2. 속력·거리·시간 (역산 포함)
            () => {
                const mode = pick(['speed', 'dist', 'time']);
                const speed = mode === 'speed' ? pick([150, 180, 200, 240, 250, 300]) : pick([50, 60, 70, 80, 90, 100]);
                const hours = mode === 'speed' ? pick([2, 3]) : pick([2, 3, 4, 5]);
                const dist = speed * hours;
                if (mode === 'speed') {
                    return {
                        cat: '물리 · 속력',
                        badgeClass: 'cat-physics',
                        formula: '속력 = 거리 ÷ 시간',
                        question: `고속열차가 <b>${hours}시간</b> 동안 쉬지 않고 <b>${dist}km</b>를 달렸습니다. 이 열차의 속력은 시속 몇 km일까요?`,
                        unit: 'km/h',
                        answer: `${speed} km/h (${dist} ÷ ${hours} = ${speed})`
                    };
                }
                if (mode === 'time') {
                    return {
                        cat: '물리 · 시간(속력)',
                        badgeClass: 'cat-physics',
                        formula: '시간 = 거리 ÷ 속력',
                        question: `시속 <b>${speed}km</b>로 달리는 자동차가 <b>${dist}km</b> 떨어진 곳에 가려면 몇 시간이 걸릴까요?`,
                        unit: '시간',
                        answer: `${hours}시간 (${dist} ÷ ${speed} = ${hours})`
                    };
                }
                const s = pick([20, 25, 30]);
                const t = pick([4, 5, 6, 8]);
                return {
                    cat: '물리 · 거리(속력)',
                    badgeClass: 'cat-physics',
                    formula: '거리 = 속력 × 시간',
                    question: `치타가 1초에 <b>${s}m</b>의 빠르기로 <b>${t}초</b> 동안 달렸습니다. 치타가 이동한 거리는 총 몇 m일까요?`,
                    unit: 'm',
                    answer: `${s * t} m (${s} × ${t} = ${s * t})`
                };
            },
            // 3. 지레(시소)
            () => {
                const pairs = [
                    { w1: 10, d1: 4, d2: 2 },
                    { w1: 15, d1: 4, d2: 3 },
                    { w1: 20, d1: 3, d2: 2 },
                    { w1: 12, d1: 5, d2: 3 },
                    { w1: 18, d1: 2, d2: 3 },
                    { w1: 24, d1: 2, d2: 4 }
                ];
                const p = pick(pairs);
                const w2 = (p.w1 * p.d1) / p.d2;
                return {
                    cat: '물리 · 지레(시소)',
                    badgeClass: 'cat-physics',
                    formula: '왼쪽 무게 × 왼쪽 거리 = 오른쪽 무게 × 오른쪽 거리',
                    question: `시소의 왼쪽 <b>${p.d1}칸</b> 위치에 <b>${p.w1}kg</b> 추를 놓았습니다. 오른쪽 <b>${p.d2}칸</b> 위치에 몇 kg 추를 놓아야 수평이 될까요?`,
                    unit: 'kg',
                    answer: `${w2} kg ((${p.w1} × ${p.d1}) ÷ ${p.d2} = ${w2})`,
                    svg: `<svg viewBox="0 0 110 64" class="elem3-sci-svg">
                        <polygon points="55,36 47,54 63,54" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
                        <line x1="12" y1="35" x2="98" y2="35" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
                        <rect x="20" y="19" width="22" height="14" rx="2" fill="#6366f1"/>
                        <text x="31" y="29" font-size="8" font-weight="700" text-anchor="middle" fill="#fff">${p.w1}kg</text>
                        <rect x="70" y="19" width="22" height="14" rx="2" fill="#ec4899"/>
                        <text x="81" y="29" font-size="8" font-weight="700" text-anchor="middle" fill="#fff">? kg</text>
                        <text x="31" y="47" font-size="7.5" text-anchor="middle" fill="#475569">${p.d1}칸</text>
                        <text x="81" y="47" font-size="7.5" text-anchor="middle" fill="#475569">${p.d2}칸</text>
                    </svg>`
                };
            },
            // 4. 압력
            () => {
                const area = pick([2, 4, 5, 6, 8]);
                const press = pick([3, 4, 5, 6, 10]);
                const force = area * press;
                return {
                    cat: '물리 · 압력',
                    badgeClass: 'cat-physics',
                    formula: '압력 = 누르는 힘 ÷ 닿는 넓이',
                    question: `바닥에 닿는 넓이가 <b>${area}cm²</b>인 상자를 <b>${force}N</b>의 힘으로 누르고 있습니다. 바닥이 받는 압력은 몇 N/cm²일까요?`,
                    unit: 'N/cm²',
                    answer: `${press} N/cm² (${force} ÷ ${area} = ${press})`
                };
            },
            // 5. 부력
            () => {
                const airW = pick([6, 7, 8, 9, 10, 12]);
                const buoy = pick([2, 3, 4, 5]);
                const waterW = airW - buoy;
                return {
                    cat: '물리 · 부력',
                    badgeClass: 'cat-physics',
                    formula: '물속 무게 = 원래 무게 - 부력',
                    question: `공기 중에서 무게가 <b>${airW}N</b>인 돌을 물속에 완전히 넣었더니 저울 눈금이 <b>${waterW}N</b>을 가리켰습니다. 물이 돌을 위로 떠받치는 힘(부력)은 몇 N일까요?`,
                    unit: 'N',
                    answer: `${buoy} N (${airW} - ${waterW} = ${buoy})`
                };
            },
            // 6. 움직도르래 (추가)
            () => {
                const weight = pick([40, 60, 80, 100, 120, 160]);
                const force = weight / 2;
                return {
                    cat: '물리 · 움직도르래',
                    badgeClass: 'cat-physics',
                    formula: '필요한 힘 = 물체 무게 ÷ 2',
                    question: `무게가 <b>${weight}N</b>인 상자를 <b>움직도르래 1개</b>를 이용해 들어 올리려고 합니다. 줄을 잡아당기는 데 필요한 최소 힘은 몇 N일까요?`,
                    unit: 'N',
                    answer: `${force} N (${weight} ÷ 2 = ${force})`,
                    svg: `<svg viewBox="0 0 92 64" class="elem3-sci-svg">
                        <line x1="20" y1="8" x2="72" y2="8" stroke="#475569" stroke-width="3"/>
                        <line x1="34" y1="8" x2="34" y2="34" stroke="#64748b" stroke-width="1.8"/>
                        <line x1="58" y1="10" x2="58" y2="34" stroke="#0284c7" stroke-width="1.8"/>
                        <polygon points="58,6 54,14 62,14" fill="#0284c7"/>
                        <circle cx="46" cy="34" r="12" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
                        <line x1="46" y1="34" x2="46" y2="46" stroke="#334155" stroke-width="1.5"/>
                        <rect x="31" y="46" width="30" height="14" rx="2" fill="#6366f1"/>
                        <text x="46" y="56" font-size="7.5" font-weight="700" text-anchor="middle" fill="#fff">${weight}N</text>
                    </svg>`
                };
            },
            // 7. 용수철 탄성 - 후크의 법칙 기초 (추가)
            () => {
                const baseW = pick([10, 20]);
                const baseLen = pick([2, 3, 4]);
                const mult = pick([2, 3, 4, 5]);
                const targetW = baseW * mult;
                const stretched = baseLen * mult;
                return {
                    cat: '물리 · 용수철 탄성',
                    badgeClass: 'cat-physics',
                    formula: '늘어난 길이 = 기준 길이 × (추 무게 ÷ 기준 무게)',
                    question: `<b>${baseW}g</b> 추를 달았을 때 <b>${baseLen}cm</b> 늘어나는 용수철이 있습니다. 이 용수철에 <b>${targetW}g</b> 추를 달면 몇 cm 늘어날까요?`,
                    unit: 'cm',
                    answer: `${stretched} cm (${baseLen} × (${targetW} ÷ ${baseW}) = ${stretched})`,
                    svg: `<svg viewBox="0 0 92 64" class="elem3-sci-svg">
                        <line x1="20" y1="8" x2="72" y2="8" stroke="#475569" stroke-width="3"/>
                        <path d="M46 8 L46 14 L38 18 L54 22 L38 26 L54 30 L38 34 L54 38 L46 42 L46 46" fill="none" stroke="#64748b" stroke-width="2"/>
                        <rect x="33" y="46" width="26" height="14" rx="2" fill="#f59e0b"/>
                        <text x="46" y="56" font-size="7.5" font-weight="700" text-anchor="middle" fill="#fff">${targetW}g</text>
                    </svg>`
                };
            },
            // 8. 일(J)의 양 (추가)
            () => {
                const force = pick([10, 15, 20, 25, 30, 40]);
                const dist = pick([3, 4, 5, 6, 8]);
                const work = force * dist;
                return {
                    cat: '물리 · 일(에너지)',
                    badgeClass: 'cat-physics',
                    formula: '일의 양(J) = 힘(N) × 이동 거리(m)',
                    question: `상자를 <b>${force}N</b>의 힘으로 힘의 방향으로 <b>${dist}m</b> 밀었습니다. 사람이 상자에 한 일의 양은 몇 J일까요?`,
                    unit: 'J',
                    answer: `${work} J (${force} × ${dist} = ${work})`
                };
            },
            // 9. 톱니바퀴 회전 수 (추가)
            () => {
                const pairs = [
                    { tA: 12, rA: 4, tB: 24 },
                    { tA: 20, rA: 3, tB: 15 },
                    { tA: 18, rA: 4, tB: 12 },
                    { tA: 30, rA: 2, tB: 20 },
                    { tA: 16, rA: 3, tB: 24 },
                    { tA: 24, rA: 5, tB: 20 }
                ];
                const g = pick(pairs);
                const rB = (g.tA * g.rA) / g.tB;
                return {
                    cat: '물리 · 톱니바퀴',
                    badgeClass: 'cat-physics',
                    formula: 'A 톱니 수 × A 회전 수 = B 톱니 수 × B 회전 수',
                    question: `톱니가 <b>${g.tA}개</b>인 A 톱니바퀴가 <b>${g.rA}바퀴</b> 돌았습니다. 맞물려 도는 톱니 <b>${g.tB}개</b>짜리 B 톱니바퀴는 몇 바퀴 돌까요?`,
                    unit: '바퀴',
                    answer: `${rB}바퀴 ((${g.tA} × ${g.rA}) ÷ ${g.tB} = ${rB})`
                };
            },
            // 34. 위치에너지 & 운동에너지 (중3)
            () => {
                if (Math.random() < 0.5) {
                    const m = pick([2, 3, 4, 5, 6]);
                    const h = pick([2, 3, 4, 5, 8]);
                    const pe = 10 * m * h;
                    return {
                        cat: '물리 · 위치에너지',
                        badgeClass: 'cat-physics',
                        given: '중력가속도 ≈ 10 m/s²',
                        formula: '위치에너지(J) = 10 × 질량(kg) × 높이(m)  (중력가속도 ≈ 10)',
                        question: `질량이 <b>${m}kg</b>인 공을 바닥에서 높이 <b>${h}m</b>인 선반 위에 올려두었습니다. 이 공의 위치에너지는 몇 J일까요?`,
                        unit: 'J',
                        answer: `${pe} J (10 × ${m} × ${h} = ${pe})`
                    };
                }
                const m = pick([2, 4, 6, 8]);
                const v = pick([2, 3, 4, 5, 6]);
                const ke = (m * v * v) / 2;
                return {
                    cat: '물리 · 운동에너지',
                    badgeClass: 'cat-physics',
                    formula: '운동에너지(J) = ½ × 질량(kg) × 속력²',
                    question: `질량이 <b>${m}kg</b>인 수레가 <b>${v}m/s</b>의 속력으로 달리고 있습니다. 이 수레의 운동에너지는 몇 J일까요?`,
                    unit: 'J',
                    answer: `${ke} J (½ × ${m} × ${v}² = ${ke})`
                };
            },
            // 35. 일률 (중3)
            () => {
                const sec = pick([2, 4, 5, 8, 10]);
                const watt = pick([10, 15, 20, 25, 30, 40]);
                const work = watt * sec;
                return {
                    cat: '물리 · 일률(W)',
                    badgeClass: 'cat-physics',
                    formula: '일률(W) = 한 일(J) ÷ 걸린 시간(초)',
                    question: `로봇이 <b>${sec}초</b> 동안 <b>${work}J</b>의 일을 했습니다. 이 로봇의 일률(1초당 한 일)은 몇 W일까요?`,
                    unit: 'W',
                    answer: `${watt} W (${work} ÷ ${sec} = ${watt})`
                };
            },
            // 36. 보일 법칙 (중1)
            () => {
                const pairs = [
                    { p1: 1, v1: 40, p2: 2 },
                    { p1: 1, v1: 60, p2: 3 },
                    { p1: 2, v1: 30, p2: 3 },
                    { p1: 2, v1: 20, p2: 4 },
                    { p1: 3, v1: 20, p2: 2 },
                    { p1: 1, v1: 50, p2: 5 }
                ];
                const b = pick(pairs);
                const v2 = (b.p1 * b.v1) / b.p2;
                return {
                    cat: '물리 · 보일 법칙',
                    badgeClass: 'cat-physics',
                    formula: '처음 압력 × 처음 부피 = 나중 압력 × 나중 부피',
                    question: `<b>${b.p1}기압</b>에서 부피가 <b>${b.v1}mL</b>인 풍선의 압력을 <b>${b.p2}기압</b>으로 바꾸면 부피는 몇 mL가 될까요?`,
                    unit: 'mL',
                    answer: `${v2} mL ((${b.p1} × ${b.v1}) ÷ ${b.p2} = ${v2})`
                };
            },
            // 37. 열량 (중2)
            () => {
                const m = pick([1, 2, 3, 4]);
                const dt = pick([5, 10, 15, 20, 25, 30]);
                const kcal = m * dt;
                return {
                    cat: '물리 · 열량 공식',
                    badgeClass: 'cat-physics',
                    formula: '열량(kcal) = 비열 × 질량(kg) × 온도 변화(℃)  |  물 비열 = 1',
                    question: `물 <b>${m}kg</b>의 온도를 <b>${dt}℃</b> 높이기 위해 필요한 열량은 몇 kcal일까요? (물의 비열 = 1)`,
                    unit: 'kcal',
                    answer: `${kcal} kcal (1 × ${m} × ${dt} = ${kcal})`
                };
            },
            // 49. 뉴턴 제2법칙 (F = ma)
            () => {
                const m = pick([2, 3, 4, 5, 6, 8]);
                const a = pick([2, 3, 4, 5]);
                const f = m * a;
                if (Math.random() < 0.4) {
                    return {
                        cat: '뉴턴 · 가속도 (a=F÷m)',
                        badgeClass: 'cat-physics',
                        formula: '가속도(m/s²) = 힘(N) ÷ 질량(kg)  (F = m × a)',
                        question: `질량이 <b>${m}kg</b>인 수레에 <b>${f}N</b>의 힘을 주었습니다. 이 수레의 가속도는 몇 m/s²일까요?`,
                        unit: 'm/s²',
                        answer: `${a} m/s² (${f} ÷ ${m} = ${a})`
                    };
                }
                return {
                    cat: '뉴턴 · 제2법칙 (F=ma)',
                    badgeClass: 'cat-physics',
                    formula: '힘(N) = 질량(kg) × 가속도(m/s²)',
                    question: `질량이 <b>${m}kg</b>인 물체를 <b>${a}m/s²</b>의 가속도로 움직이게 하려면 몇 N의 힘이 필요할까요?`,
                    unit: 'N',
                    answer: `${f} N (${m} × ${a} = ${f})`
                };
            },
            // 50. 가속도와 나중 속력
            () => {
                const v0 = pick([0, 2, 4, 5, 10]);
                const a = pick([2, 3, 4, 5]);
                const t = pick([3, 4, 5, 6]);
                const v = v0 + a * t;
                return {
                    cat: '물리 · 가속도와 속력',
                    badgeClass: 'cat-physics',
                    formula: '나중 속력 = 처음 속력 + (가속도 × 시간)',
                    question: `${v0 === 0 ? '정지해 있던' : `처음 속력 <b>${v0}m/s</b>로 가던`} 로켓이 1초에 <b>${a}m/s</b>씩 빨라집니다. <b>${t}초</b> 뒤 속력은 몇 m/s일까요?`,
                    unit: 'm/s',
                    answer: `${v} m/s (${v0} + ${a} × ${t} = ${v})`
                };
            },
            // 51. 자유낙하 속력 & 거리 (g ≈ 10)
            () => {
                const t = pick([2, 3, 4, 5, 6, 7, 8]);
                if (Math.random() < 0.5) {
                    const v = 10 * t;
                    return {
                        cat: '뉴턴 · 자유낙하 속력',
                        badgeClass: 'cat-physics',
                        given: '중력가속도 g ≈ 10 m/s²',
                        formula: '낙하 속력(m/s) = 10 × 시간(초)  (g ≈ 10)',
                        question: `높은 곳에서 공을 가만히 떨어뜨렸습니다. <b>${t}초</b> 뒤 공의 속력은 몇 m/s일까요?`,
                        unit: 'm/s',
                        answer: `${v} m/s (10 × ${t} = ${v})`
                    };
                }
                const d = 5 * t * t;
                return {
                    cat: '뉴턴 · 자유낙하 거리',
                    badgeClass: 'cat-physics',
                    given: '중력가속도 g ≈ 10 m/s²',
                    formula: '낙하 거리(m) = 5 × 시간²  (½ × 10 × t²)',
                    question: `높은 곳에서 돌을 가만히 놓았습니다. <b>${t}초</b> 동안 떨어진 거리는 몇 m일까요?`,
                    unit: 'm',
                    answer: `${d} m (5 × ${t}² = ${d})`
                };
            },
            // 52. 운동량 (p = m × v)
            () => {
                const m = pick([2, 3, 4, 5, 6]);
                const v = pick([3, 4, 5, 6, 8]);
                const p = m * v;
                return {
                    cat: '뉴턴 · 운동량 (p=mv)',
                    badgeClass: 'cat-physics',
                    formula: '운동량(kg·m/s) = 질량(kg) × 속력(m/s)',
                    question: `질량이 <b>${m}kg</b>인 볼링공이 <b>${v}m/s</b>의 속력으로 굴러갑니다. 이 공의 운동량은 얼마일까요?`,
                    unit: 'kg·m/s',
                    answer: `${p} kg·m/s (${m} × ${v} = ${p})`
                };
            },
            // 53. 알짜힘 (합력)
            () => {
                const f1 = pick([8, 10, 12, 15, 18, 20]);
                const f2 = pick([3, 4, 5, 6, 7]);
                const sameDir = Math.random() < 0.4;
                const net = sameDir ? (f1 + f2) : (f1 - f2);
                return {
                    cat: '뉴턴 · 알짜힘(합력)',
                    badgeClass: 'cat-physics',
                    formula: '같은 방향 = F₁ + F₂  |  반대 방향 = 큰 힘 - 작은 힘',
                    question: sameDir
                        ? `상자를 오른쪽으로 <b>${f1}N</b>과 <b>${f2}N</b> 두 힘으로 함께 밀었습니다. 알짜힘의 크기는 몇 N일까요?`
                        : `상자를 오른쪽으로 <b>${f1}N</b>, 왼쪽으로 <b>${f2}N</b>으로 동시에 당겼습니다. 알짜힘의 크기와 방향은?`,
                    unit: sameDir ? 'N' : 'N (방향)',
                    answer: sameDir ? `${net} N (${f1} + ${f2})` : `${net} N, 오른쪽 (${f1} - ${f2})`
                };
            }
        ],
        electric: [
            // 10. 옴의 법칙 (정방향/역산)
            () => {
                const amp = pick([2, 3, 4, 5]);
                const ohm = pick([3, 4, 5, 6, 8, 9]);
                const volt = amp * ohm;
                const findCurrent = Math.random() < 0.35;
                if (findCurrent) {
                    return {
                        cat: '전기 · 옴의 법칙',
                        badgeClass: 'cat-electric',
                        formula: '전류(A) = 전압(V) ÷ 저항(Ω)',
                        question: `전압이 <b>${volt}V</b>인 전지에 저항이 <b>${ohm}Ω</b>인 꼬마전구를 연결했습니다. 흐르는 전류는 몇 A일까요?`,
                        unit: 'A',
                        answer: `${amp} A (${volt} ÷ ${ohm} = ${amp})`,
                        svg: `<svg viewBox="0 0 100 62" class="elem3-sci-svg">
                            <rect x="14" y="14" width="72" height="36" rx="6" fill="none" stroke="#eab308" stroke-width="2"/>
                            <circle cx="50" cy="14" r="9" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
                            <text x="50" y="17" font-size="8" font-weight="700" text-anchor="middle" fill="#854d0e">${ohm}Ω</text>
                            <rect x="38" y="43" width="24" height="12" rx="2" fill="#334155"/>
                            <text x="50" y="52" font-size="7.5" font-weight="700" text-anchor="middle" fill="#fde047">${volt}V</text>
                        </svg>`
                    };
                }
                return {
                    cat: '전기 · 옴의 법칙',
                    badgeClass: 'cat-electric',
                    formula: '전압(V) = 전류(A) × 저항(Ω)',
                    question: `저항이 <b>${ohm}Ω</b>인 꼬마전구에 <b>${amp}A</b>의 전류가 흐르고 있습니다. 이 회로에 걸린 전압은 몇 V일까요?`,
                    unit: 'V',
                    answer: `${volt} V (${amp} × ${ohm} = ${volt})`,
                    svg: `<svg viewBox="0 0 100 62" class="elem3-sci-svg">
                        <rect x="14" y="14" width="72" height="36" rx="6" fill="none" stroke="#eab308" stroke-width="2"/>
                        <circle cx="50" cy="14" r="9" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
                        <text x="50" y="17" font-size="8" font-weight="700" text-anchor="middle" fill="#854d0e">${ohm}Ω</text>
                        <rect x="38" y="43" width="24" height="12" rx="2" fill="#334155"/>
                        <text x="50" y="52" font-size="7.5" font-weight="700" text-anchor="middle" fill="#fde047">? V</text>
                    </svg>`
                };
            },
            // 11. 전력량
            () => {
                const volt = pick([10, 12, 20, 24, 100]);
                const amp = pick([2, 3, 4, 5]);
                const hrs = pick([2, 3, 4]);
                const wh = volt * amp * hrs;
                return {
                    cat: '전기 · 전력량',
                    badgeClass: 'cat-electric',
                    formula: '전력(W) = 전압(V) × 전류(A)  |  사용량(Wh) = 전력 × 시간',
                    question: `전압 <b>${volt}V</b>에서 전류 <b>${amp}A</b>가 흐르는 소형 선풍기를 <b>${hrs}시간</b> 동안 사용했습니다. 소비한 전기 에너지(Wh)는 총 얼마일까요?`,
                    unit: 'Wh',
                    answer: `${wh} Wh (${volt} × ${amp} = ${volt * amp}W, ${volt * amp} × ${hrs} = ${wh}Wh)`
                };
            },
            // 12. 건전지 직렬·병렬 연결 전압 (추가)
            () => {
                const count = pick([2, 3, 4, 5, 6]);
                const isSeries = Math.random() < 0.65;
                const totalV = isSeries ? (1.5 * count) : 1.5;
                return {
                    cat: '전기 · 건전지 연결',
                    badgeClass: 'cat-electric',
                    formula: '직렬 = 1.5V × 개수  |  병렬 = 1.5V 그대로',
                    question: `1.5V 건전지 <b>${count}개</b>를 <b>${isSeries ? '직렬' : '병렬'}</b>로 연결했습니다. 꼬마전구에 걸리는 전체 전압은 몇 V일까요?`,
                    unit: 'V',
                    answer: isSeries ? `${totalV} V (1.5 × ${count} = ${totalV})` : `1.5 V (병렬은 개수와 상관없이 1.5V)`,
                    svg: drawBatteries(count, isSeries)
                };
            },
            // 13. 소리 · 번개·메아리
            () => {
                const isEcho = Math.random() < 0.5;
                if (isEcho) {
                    const sec = pick([2, 3, 4, 5, 6, 7, 8]);
                    const d = (340 * sec) / 2;
                    return {
                        cat: '소리 · 메아리',
                        badgeClass: 'cat-electric',
                        formula: '메아리 거리(m) = (340 × 왕복 시간) ÷ 2',
                        question: `절벽을 향해 "야호!"라고 소리쳤더니 <b>${sec}초</b> 뒤에 메아리가 돌아왔습니다. 소리가 1초에 340m 이동할 때, 절벽까지의 거리는 몇 m일까요?`,
                        unit: 'm',
                        answer: `${d} m ((340 × ${sec}) ÷ 2 = ${d})`
                    };
                }
                const sec = pick([2, 3, 4, 5, 6, 7, 8, 9]);
                const d = 340 * sec;
                return {
                    cat: '소리 · 번개와 천둥',
                    badgeClass: 'cat-electric',
                    formula: '거리(m) = 340 × 걸린 시간(초)',
                    question: `하늘에서 번개가 번쩍이고 <b>${sec}초</b> 뒤에 천둥소리가 들렸습니다. 소리가 1초에 340m 간다면 번개는 몇 m 떨어진 곳에서 쳤을까요?`,
                    unit: 'm',
                    answer: `${d} m (340 × ${sec} = ${d})`
                };
            },
            // 14. 수중 음파 바다 깊이 (추가)
            () => {
                const sec = pick([2, 3, 4, 5, 6, 7, 8]);
                const depth = (1500 * sec) / 2;
                return {
                    cat: '소리 · 바다 깊이(소나)',
                    badgeClass: 'cat-electric',
                    formula: '바다 깊이(m) = (1500 × 왕복 시간) ÷ 2',
                    question: `배에서 바닷속으로 보낸 초음파가 <b>${sec}초</b> 만에 되돌아왔습니다. 물속 소리의 속력이 1초에 1500m일 때, 이 바다의 깊이는 몇 m일까요?`,
                    unit: 'm',
                    answer: `${depth} m ((1500 × ${sec}) ÷ 2 = ${depth})`
                };
            },
            // 16. 빛의 속도와 우주 거리 (추가)
            () => {
                const sec = pick([2, 3, 4, 5, 8, 10]);
                const dist = 30 * sec;
                return {
                    cat: '빛 · 빛의 속도와 우주',
                    badgeClass: 'cat-electric',
                    formula: '거리(만 km) = 30만 km/s × 시간(초)',
                    question: `빛은 1초에 약 <b>30만 km</b>를 이동합니다. 어떤 별빛이 우주선까지 <b>${sec}초</b> 걸려 도착했다면, 거리는 약 몇 만 km일까요?`,
                    unit: '만 km',
                    answer: `${dist}만 km (30 × ${sec} = ${dist})`
                };
            },
            // 38. 저항 직렬·병렬 합성저항 (중2)
            () => {
                const isParallel = Math.random() < 0.6;
                if (isParallel) {
                    const pair = pick([[3, 6], [4, 4], [6, 6], [6, 12], [4, 12], [10, 10]]);
                    const [r1, r2] = pair;
                    const eq = (r1 * r2) / (r1 + r2);
                    return {
                        cat: '전기 · 병렬 합성저항',
                        badgeClass: 'cat-electric',
                        formula: '병렬 합성저항 = (R₁ × R₂) ÷ (R₁ + R₂)',
                        question: `저항 <b>${r1}Ω</b>과 <b>${r2}Ω</b>을 <b>병렬</b>로 연결했습니다. 전체 합성저항은 몇 Ω일까요?`,
                        unit: 'Ω',
                        answer: `${eq} Ω ((${r1}×${r2}) ÷ (${r1}+${r2}) = ${eq})`
                    };
                }
                const r1 = pick([2, 3, 4, 5, 6, 8]);
                const r2 = pick([3, 4, 5, 6, 7, 9]);
                return {
                    cat: '전기 · 직렬 합성저항',
                    badgeClass: 'cat-electric',
                    formula: '직렬 합성저항 = R₁ + R₂',
                    question: `저항 <b>${r1}Ω</b>과 <b>${r2}Ω</b>을 <b>직렬</b>로 연결했습니다. 전체 합성저항은 몇 Ω일까요?`,
                    unit: 'Ω',
                    answer: `${r1 + r2} Ω (${r1} + ${r2} = ${r1 + r2})`
                };
            },
            // 39. 파동 속력 = 파장 × 진동수 (중1)
            () => {
                const waveLen = pick([2, 3, 4, 5, 6]);
                const freq = pick([3, 4, 5, 6, 8, 10]);
                const speed = waveLen * freq;
                return {
                    cat: '파동 · 속력과 진동수',
                    badgeClass: 'cat-electric',
                    formula: '파동의 속력 = 파장 × 진동수',
                    question: `파장이 <b>${waveLen}m</b>이고 1초에 <b>${freq}번(Hz)</b> 흔들리는 물결파의 속력은 1초에 몇 m(m/s)일까요?`,
                    unit: 'm/s',
                    answer: `${speed} m/s (${waveLen} × ${freq} = ${speed})`
                };
            }
        ],
        earthchem: [
            // 17. 소금물 농도 (정방향/역산)
            () => {
                const total = pick([100, 200, 400, 500]);
                const pct = pick([5, 10, 15, 20, 25]);
                const salt = (total * pct) / 100;
                const water = total - salt;
                const findSalt = Math.random() < 0.35;
                if (findSalt) {
                    return {
                        cat: '화학 · 소금물(소금양)',
                        badgeClass: 'cat-earthchem',
                        formula: '소금 무게 = 소금물 전체 × 진하기(%) ÷ 100',
                        question: `진하기가 <b>${pct}%</b>인 소금물 <b>${total}g</b> 속에는 소금이 몇 g 녹아 있을까요?`,
                        unit: 'g',
                        answer: `${salt} g (${total} × ${pct} ÷ 100 = ${salt})`,
                        svg: `<svg viewBox="0 0 86 64" class="elem3-sci-svg">
                            <path d="M22 12 L22 52 Q22 56 26 56 L60 56 Q64 56 64 52 L64 12" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
                            <rect x="23" y="30" width="40" height="25" fill="#99f6e4"/>
                            <text x="43" y="45" font-size="8" font-weight="700" text-anchor="middle" fill="#115e59">${pct}% / ${total}g</text>
                        </svg>`
                    };
                }
                return {
                    cat: '화학 · 소금물 농도',
                    badgeClass: 'cat-earthchem',
                    formula: '진하기(%) = (소금 ÷ (물 + 소금)) × 100',
                    question: `물 <b>${water}g</b>에 소금 <b>${salt}g</b>을 모두 녹여 소금물을 만들었습니다. 이 소금물의 진하기는 몇 %일까요?`,
                    unit: '%',
                    answer: `${pct}% ((${salt} ÷ ${total}) × 100 = ${pct})`,
                    svg: `<svg viewBox="0 0 86 64" class="elem3-sci-svg">
                        <path d="M22 12 L22 52 Q22 56 26 56 L60 56 Q64 56 64 52 L64 12" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
                        <rect x="23" y="30" width="40" height="25" fill="#99f6e4"/>
                        <text x="43" y="45" font-size="7.5" font-weight="700" text-anchor="middle" fill="#115e59">${water}g + ${salt}g</text>
                    </svg>`
                };
            },
            // 18. 산과 기온
            () => {
                const height = pick([500, 1000, 1500, 2000]);
                const baseTemp = pick([20, 22, 24, 26, 28]);
                const drop = (height / 100) * 0.6;
                return {
                    cat: '지구 · 산과 기온',
                    badgeClass: 'cat-earthchem',
                    given: '100m 높아질 때마다 0.6℃씩 내려감',
                    formula: '내려가는 온도 = (높이 ÷ 100m) × 0.6℃',
                    question: `산 아래 땅의 기온이 <b>${baseTemp}℃</b>일 때, 높이 <b>${height}m</b>인 산 정상에 올라가면 기온은 몇 ℃가 될까요?`,
                    unit: '℃',
                    answer: `${baseTemp - drop}℃ (${baseTemp} - ${drop} = ${baseTemp - drop})`
                };
            },
            // 19. 달의 중력
            () => {
                const k = pick([4, 5, 6, 7, 8, 9, 10, 12]);
                const earthW = k * 6;
                return {
                    cat: '우주 · 달의 중력',
                    badgeClass: 'cat-earthchem',
                    given: '달의 중력 = 지구의 1/6',
                    formula: '달에서의 무게 = 지구 무게 ÷ 6',
                    question: `지구에서 몸무게가 <b>${earthW}kg</b>인 우주 비행사가 달에 도착해 저울에 올라갔습니다. 달에서의 무게는 몇 kg일까요?`,
                    unit: 'kg',
                    answer: `${k} kg (${earthW} ÷ 6 = ${k})`
                };
            },
            // 20. 물 섞기 온도
            () => {
                const t1 = pick([10, 12, 14, 16, 18]);
                const diff = pick([10, 12, 16, 20, 24]);
                const t2 = t1 + diff;
                const avg = (t1 + t2) / 2;
                return {
                    cat: '열 · 물 섞기 온도',
                    badgeClass: 'cat-earthchem',
                    formula: '혼합 온도 = (찬물 온도 + 뜨거운 물 온도) ÷ 2  (같은 양일 때)',
                    question: `<b>${t1}℃</b>의 찬물 200mL와 <b>${t2}℃</b>의 뜨거운 물 200mL를 똑같은 양으로 섞었습니다. 섞은 물의 온도는 몇 ℃가 될까요?`,
                    unit: '℃',
                    answer: `${avg}℃ ((${t1} + ${t2}) ÷ 2 = ${avg})`
                };
            },
            // 21. 섭씨(℃) → 화씨(℉) 변환 (추가)
            () => {
                const c = pick([0, 10, 15, 20, 25, 30, 35]);
                const f = Math.round(c * 1.8 + 32);
                return {
                    cat: '열 · 섭씨→화씨 변환',
                    badgeClass: 'cat-earthchem',
                    formula: '화씨(℉) = 섭씨(℃) × 1.8 + 32',
                    question: `오늘 우리나라의 기온이 섭씨 <b>${c}℃</b>입니다. 미국에서 쓰는 화씨(℉) 온도로 바꾸면 몇 ℉일까요?`,
                    unit: '℉',
                    answer: `${f}℉ (${c} × 1.8 + 32 = ${f})`
                };
            },
            // 22. 지구 자전 각도 (추가)
            () => {
                const hours = pick([2, 3, 4, 5, 6, 8]);
                const deg = hours * 15;
                return {
                    cat: '지구 · 자전 각도',
                    badgeClass: 'cat-earthchem',
                    formula: '자전 각도 = 15° × 지난 시간  (360° ÷ 24시간 = 15°)',
                    question: `지구는 하루(24시간)에 한 바퀴(360°) 자전합니다. <b>${hours}시간</b>이 지났을 때 지구는 몇 도(°) 회전했을까요?`,
                    unit: '°',
                    answer: `${deg}° (15 × ${hours} = ${deg})`,
                    svg: `<svg viewBox="0 0 86 64" class="elem3-sci-svg">
                        <circle cx="43" cy="32" r="21" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                        <path d="M27 25 Q35 20 42 26 T52 38" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
                        <path d="M20 12 A28 28 0 0 1 66 12" fill="none" stroke="#f59e0b" stroke-width="2"/>
                        <polygon points="66,12 60,8 61,15" fill="#f59e0b"/>
                        <text x="43" y="61" font-size="7" font-weight="700" text-anchor="middle" fill="#1d4ed8">15°/시간</text>
                    </svg>`
                };
            },
            // 23. 생물 · 인체 맥박 수 (추가)
            () => {
                const bpm = pick([70, 75, 80, 90, 100]);
                const mins = pick([3, 4, 5, 6, 10]);
                const total = bpm * mins;
                return {
                    cat: '생물 · 심장 박동 수',
                    badgeClass: 'cat-earthchem',
                    formula: '총 박동 수 = 1분 맥박 수 × 시간(분)',
                    question: `편안히 쉴 때 1분에 <b>${bpm}번</b> 뛰는 심장이 있습니다. <b>${mins}분</b> 동안 심장은 모두 몇 번 뛸까요?`,
                    unit: '번',
                    answer: `${total}번 (${bpm} × ${mins} = ${total})`
                };
            },
            // 40. 일정 성분비 법칙 (중3 화학)
            () => {
                const k = pick([2, 3, 4, 5, 6]);
                const h = k;
                const o = k * 8;
                const water = h + o;
                return {
                    cat: '화학 · 일정 성분비',
                    badgeClass: 'cat-earthchem',
                    formula: '물 생성 질량비 → 수소 : 산소 = 1 : 8  (물 = 수소 + 산소)',
                    question: `수소와 산소가 <b>1 : 8</b>의 질량비로 반응해 물을 만듭니다. 산소 <b>${o}g</b>이 모두 반응해 생기는 물은 몇 g일까요?`,
                    unit: 'g',
                    answer: `${water} g (수소 ${h}g + 산소 ${o}g = ${water}g)`
                };
            },
            // 41. 상대습도 (중3 지구)
            () => {
                const sat = pick([10, 20, 25, 40, 50]);
                const pct = pick([20, 40, 50, 60, 80]);
                const cur = (sat * pct) / 100;
                return {
                    cat: '지구 · 상대습도(%)',
                    badgeClass: 'cat-earthchem',
                    formula: '상대습도(%) = (현재 수증기량 ÷ 포화 수증기량) × 100',
                    question: `현재 공기에 수증기가 <b>${cur}g</b> 들어 있고, 포화 수증기량이 <b>${sat}g</b>일 때 상대습도는 몇 %일까요?`,
                    unit: '%',
                    answer: `${pct}% ((${cur} ÷ ${sat}) × 100 = ${pct}%)`
                };
            },
            // 42. 멘델의 유전 비율 (중3 생물)
            () => {
                const group = pick([20, 30, 40, 50, 80, 100]);
                const total = group * 4;
                const askDom = Math.random() < 0.5;
                const domCount = group * 3;
                const recCount = group;
                return {
                    cat: '생물 · 멘델의 유전',
                    badgeClass: 'cat-earthchem',
                    formula: '잡종(Rr×Rr) → 둥근 완두(우성) : 주름진 완두(열성) = 3 : 1',
                    question: `잡종 완두(Rr×Rr)를 교배해 총 <b>${total}개</b>의 씨앗을 얻었습니다. <b>${askDom ? '둥근 완두(우성)' : '주름진 완두(열성)'}</b>는 약 몇 개일까요?`,
                    unit: '개',
                    answer: askDom ? `${domCount}개 (${total} × 3/4 = ${domCount})` : `${recCount}개 (${total} × 1/4 = ${recCount})`
                };
            },
            // 54. 행성별 몸무게 비교 (화성·목성)
            () => {
                const isMars = Math.random() < 0.5;
                if (isMars) {
                    const earthW = pick([20, 25, 30, 35, 40, 45, 50]);
                    const marsW = earthW * 0.4;
                    return {
                        cat: '우주 · 화성에서의 무게',
                        badgeClass: 'cat-earthchem',
                        given: '화성의 중력 = 지구의 0.4배',
                        formula: '화성 무게 = 지구 무게 × 0.4',
                        question: `지구에서 몸무게가 <b>${earthW}kg</b>인 우주 비행사가 화성에 가면 무게가 몇 kg이 될까요?`,
                        unit: 'kg',
                        answer: `${marsW} kg (${earthW} × 0.4 = ${marsW})`
                    };
                }
                const earthW = pick([20, 24, 30, 36, 40]);
                const jupW = earthW * 2.5;
                return {
                    cat: '우주 · 목성에서의 무게',
                    badgeClass: 'cat-earthchem',
                    given: '목성의 중력 = 지구의 2.5배',
                    formula: '목성 무게 = 지구 무게 × 2.5',
                    question: `지구에서 몸무게가 <b>${earthW}kg</b>인 사람이 중력이 강한 목성에 가면 무게가 몇 kg이 될까요?`,
                    unit: 'kg',
                    answer: `${jupW} kg (${earthW} × 2.5 = ${jupW})`
                };
            },
            // 55. 인공위성 공전 거리
            () => {
                const sec = pick([5, 6, 8, 10, 12, 15]);
                const dist = 8 * sec;
                return {
                    cat: '우주 · 인공위성 이동거리',
                    badgeClass: 'cat-earthchem',
                    formula: '거리 = 속력 × 시간  (인공위성 ≈ 8 km/s)',
                    question: `지구 주위를 도는 인공위성이 1초에 <b>8km</b>씩 이동합니다. <b>${sec}초</b> 동안 날아간 거리는 몇 km일까요?`,
                    unit: 'km',
                    answer: `${dist} km (8 × ${sec} = ${dist})`
                };
            }
        ],
        mathformula: [
            // 24. 삼각형 넓이
            () => {
                const base = pick([6, 8, 10, 12, 14]);
                const height = pick([4, 5, 6, 8, 10]);
                const area = (base * height) / 2;
                return {
                    cat: '도형 · 삼각형 넓이',
                    badgeClass: 'cat-math',
                    formula: '삼각형 넓이 = (밑변 × 높이) ÷ 2',
                    question: `밑변의 길이가 <b>${base}cm</b>이고 높이가 <b>${height}cm</b>인 삼각형이 있습니다. 이 삼각형의 넓이는 몇 cm²일까요?`,
                    unit: 'cm²',
                    answer: `${area} cm² ((${base} × ${height}) ÷ 2 = ${area})`,
                    svg: `<svg viewBox="0 0 96 62" class="elem3-sci-svg">
                        <polygon points="8,50 60,50 38,14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
                        <path d="M38 14 L38 50 M42 14 L72 14 M64 50 L72 50" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3,2"/>
                        <line x1="70" y1="14" x2="70" y2="50" stroke="#7c3aed" stroke-width="1.2"/>
                        <text x="34" y="59" font-size="7.5" font-weight="700" text-anchor="middle" fill="#5b21b6">${base}cm</text>
                        <text x="73" y="35" font-size="7.5" font-weight="700" fill="#5b21b6">${height}cm</text>
                    </svg>`
                };
            },
            // 25. 사다리꼴 / 평행사변형 / 마름모 넓이 (추가)
            () => {
                const shape = pick(['trapezoid', 'parallelogram', 'rhombus']);
                if (shape === 'trapezoid') {
                    const top = pick([4, 6, 8]);
                    const bot = pick([10, 12, 14]);
                    const h = pick([4, 5, 6, 8]);
                    const area = ((top + bot) * h) / 2;
                    return {
                        cat: '도형 · 사다리꼴 넓이',
                        badgeClass: 'cat-math',
                        formula: '사다리꼴 넓이 = (윗변 + 아랫변) × 높이 ÷ 2',
                        question: `윗변 <b>${top}cm</b>, 아랫변 <b>${bot}cm</b>, 높이 <b>${h}cm</b>인 사다리꼴의 넓이는 몇 cm²일까요?`,
                        unit: 'cm²',
                        answer: `${area} cm² ((${top} + ${bot}) × ${h} ÷ 2 = ${area})`,
                        svg: `<svg viewBox="0 0 96 62" class="elem3-sci-svg">
                            <polygon points="28,16 68,16 82,48 14,48" fill="#fae8ff" stroke="#a21caf" stroke-width="2"/>
                            <text x="48" y="13" font-size="7" font-weight="700" text-anchor="middle" fill="#86198f">${top}cm</text>
                            <text x="48" y="58" font-size="7" font-weight="700" text-anchor="middle" fill="#86198f">${bot}cm</text>
                            <line x1="48" y1="16" x2="48" y2="48" stroke="#a21caf" stroke-width="1.2" stroke-dasharray="3,2"/>
                            <text x="58" y="35" font-size="7" font-weight="700" fill="#86198f">${h}cm</text>
                        </svg>`
                    };
                }
                if (shape === 'rhombus') {
                    const d1 = pick([6, 8, 10, 12]);
                    const d2 = pick([4, 6, 8, 10]);
                    const area = (d1 * d2) / 2;
                    return {
                        cat: '도형 · 마름모 넓이',
                        badgeClass: 'cat-math',
                        formula: '마름모 넓이 = (한 대각선 × 다른 대각선) ÷ 2',
                        question: `두 대각선의 길이가 각각 <b>${d1}cm</b>, <b>${d2}cm</b>인 마름모의 넓이는 몇 cm²일까요?`,
                        unit: 'cm²',
                        answer: `${area} cm² ((${d1} × ${d2}) ÷ 2 = ${area})`,
                        svg: `<svg viewBox="0 0 96 62" class="elem3-sci-svg">
                            <polygon points="48,10 82,31 48,52 14,31" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                            <line x1="48" y1="10" x2="48" y2="52" stroke="#db2777" stroke-width="1.2" stroke-dasharray="2,2"/>
                            <line x1="14" y1="31" x2="82" y2="31" stroke="#db2777" stroke-width="1.2" stroke-dasharray="2,2"/>
                            <text x="48" y="60" font-size="7" font-weight="700" text-anchor="middle" fill="#9d174d">${d1}cm × ${d2}cm</text>
                        </svg>`
                    };
                }
                const base = pick([6, 8, 9, 10, 12]);
                const h = pick([4, 5, 6, 7, 8]);
                return {
                    cat: '도형 · 평행사변형 넓이',
                    badgeClass: 'cat-math',
                    formula: '평행사변형 넓이 = 밑변 × 높이',
                    question: `밑변이 <b>${base}cm</b>이고 높이가 <b>${h}cm</b>인 평행사변형의 넓이는 몇 cm²일까요?`,
                    unit: 'cm²',
                    answer: `${base * h} cm² (${base} × ${h} = ${base * h})`,
                    svg: `<svg viewBox="0 0 96 62" class="elem3-sci-svg">
                        <polygon points="24,18 82,18 70,48 12,48" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
                        <line x1="24" y1="18" x2="24" y2="48" stroke="#6d28d9" stroke-width="1.2" stroke-dasharray="3,2"/>
                        <text x="41" y="58" font-size="7" font-weight="700" text-anchor="middle" fill="#5b21b6">${base}cm</text>
                        <text x="34" y="36" font-size="7" font-weight="700" fill="#5b21b6">${h}cm</text>
                    </svg>`
                };
            },
            // 26. 직육면체 부피 (역산 포함)
            () => {
                const w = pick([3, 4, 5, 6]);
                const d = pick([2, 3, 4, 5]);
                const h = pick([4, 5, 6, 8]);
                const vol = w * d * h;
                if (Math.random() < 0.35) {
                    return {
                        cat: '도형 · 직육면체(높이)',
                        badgeClass: 'cat-math',
                        formula: '높이 = 부피 ÷ (가로 × 세로)',
                        question: `부피가 <b>${vol}cm³</b>이고 가로 <b>${w}cm</b>, 세로 <b>${d}cm</b>인 직육면체 상자의 높이는 몇 cm일까요?`,
                        unit: 'cm',
                        answer: `${h} cm (${vol} ÷ (${w} × ${d}) = ${h})`,
                        svg: `<svg viewBox="0 0 96 64" class="elem3-sci-svg">
                            <rect x="18" y="22" width="44" height="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
                            <polygon points="18,22 34,10 78,10 62,22" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
                            <polygon points="62,22 78,10 78,40 62,52" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.8"/>
                            <text x="40" y="60" font-size="7" font-weight="700" text-anchor="middle" fill="#0369a1">${w}×${d}×?</text>
                        </svg>`
                    };
                }
                return {
                    cat: '도형 · 직육면체 부피',
                    badgeClass: 'cat-math',
                    formula: '부피 = 가로 × 세로 × 높이',
                    question: `가로 <b>${w}cm</b>, 세로 <b>${d}cm</b>, 높이 <b>${h}cm</b>인 직육면체 모양 상자의 부피는 몇 cm³일까요?`,
                    unit: 'cm³',
                    answer: `${vol} cm³ (${w} × ${d} × ${h} = ${vol})`,
                    svg: `<svg viewBox="0 0 96 64" class="elem3-sci-svg">
                        <rect x="18" y="22" width="44" height="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
                        <polygon points="18,22 34,10 78,10 62,22" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
                        <polygon points="62,22 78,10 78,40 62,52" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.8"/>
                        <text x="40" y="60" font-size="7" font-weight="700" text-anchor="middle" fill="#0369a1">${w}×${d}×${h}</text>
                    </svg>`
                };
            },
            // 27. 다각형 내각의 합 & 대각선 수 (추가)
            () => {
                const n = pick([5, 6, 7, 8, 9, 10]);
                const nameMap = { 5: '오각형', 6: '육각형', 7: '칠각형', 8: '팔각형', 9: '구각형', 10: '십각형' };
                const isDiag = Math.random() < 0.5;
                if (isDiag) {
                    const diag = (n * (n - 3)) / 2;
                    return {
                        cat: '도형 · 다각형 대각선',
                        badgeClass: 'cat-math',
                        formula: '대각선 수 = n × (n - 3) ÷ 2',
                        question: `<b>${nameMap[n]}(${n}각형)</b>의 꼭짓점을 이어 그을 수 있는 대각선은 모두 몇 개일까요?`,
                        unit: '개',
                        answer: `${diag}개 (${n} × (${n} - 3) ÷ 2 = ${diag})`
                    };
                }
                const angleSum = (n - 2) * 180;
                return {
                    cat: '도형 · 다각형 내각의 합',
                    badgeClass: 'cat-math',
                    formula: '내각의 합 = (꼭짓점 수 - 2) × 180°',
                    question: `<b>${nameMap[n]}(${n}각형)</b>의 안쪽 각(내각)을 모두 더하면 몇 도(°)일까요?`,
                    unit: '°',
                    answer: `${angleSum}° ((${n} - 2) × 180 = ${angleSum})`
                };
            },
            // 28. 가우스 덧셈
            () => {
                const n = pick([10, 12, 14, 16, 20, 24, 30]);
                const sum = ((1 + n) * n) / 2;
                return {
                    cat: '규칙 · 가우스 덧셈',
                    badgeClass: 'cat-math',
                    formula: '연속된 수의 합 = (첫째 수 + 끝 수) × 개수 ÷ 2',
                    question: `<b>1</b>부터 <b>${n}</b>까지 자연수를 빠짐없이 모두 더하면(1 + 2 + 3 + … + ${n}) 얼마가 될까요?`,
                    unit: '',
                    answer: `${sum} ((1 + ${n}) × ${n} ÷ 2 = ${sum})`
                };
            },
            // 29. 나무 심기 (직선)
            () => {
                const gap = pick([5, 10, 12, 15, 20]);
                const intervals = pick([6, 8, 9, 10, 12]);
                const len = gap * intervals;
                return {
                    cat: '규칙 · 나무 심기(직선)',
                    badgeClass: 'cat-math',
                    formula: '나무 수 = (전체 길이 ÷ 간격) + 1  (처음과 끝 포함)',
                    question: `길이가 <b>${len}m</b>인 곧은 도로 한쪽에 처음부터 끝까지 <b>${gap}m</b> 간격으로 나무를 심으려고 합니다. 나무는 모두 몇 그루 필요할까요?`,
                    unit: '그루',
                    answer: `${intervals + 1}그루 ((${len} ÷ ${gap}) + 1 = ${intervals + 1})`
                };
            },
            // 30. 둥근 연못 나무 심기 (추가)
            () => {
                const gap = pick([4, 5, 6, 8, 10]);
                const trees = pick([8, 10, 12, 15]);
                const peri = gap * trees;
                return {
                    cat: '규칙 · 나무 심기(연못)',
                    badgeClass: 'cat-math',
                    formula: '둥근 둘레 나무 수 = 둘레 ÷ 간격  (+1 없음!)',
                    question: `둘레가 <b>${peri}m</b>인 둥근 연못 주변에 <b>${gap}m</b> 간격으로 나무를 심으려고 합니다. 나무는 모두 몇 그루 필요할까요?`,
                    unit: '그루',
                    answer: `${trees}그루 (${peri} ÷ ${gap} = ${trees})`,
                    svg: `<svg viewBox="0 0 86 64" class="elem3-sci-svg">
                        <ellipse cx="43" cy="34" rx="26" ry="18" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
                        <circle cx="43" cy="14" r="4" fill="#22c55e"/>
                        <circle cx="69" cy="34" r="4" fill="#22c55e"/>
                        <circle cx="43" cy="54" r="4" fill="#22c55e"/>
                        <circle cx="17" cy="34" r="4" fill="#22c55e"/>
                        <text x="43" y="37" font-size="7" font-weight="700" text-anchor="middle" fill="#0369a1">${peri}m</text>
                    </svg>`
                };
            },
            // 31. 평균과 총합 역산 (추가)
            () => {
                const avg = pick([80, 82, 84, 85, 86, 88, 90]);
                const s1 = avg - pick([4, 6, 8]);
                const s2 = avg + pick([2, 4, 6]);
                const s3 = avg - pick([2, 3, 5]);
                const s4 = avg * 4 - (s1 + s2 + s3);
                return {
                    cat: '통계 · 평균과 총합 역산',
                    badgeClass: 'cat-math',
                    formula: '총합 = 평균 × 개수  →  남은 점수 = 총합 - 아는 점수 합',
                    question: `네 과목 시험의 평균이 <b>${avg}점</b>입니다. 국어 <b>${s1}점</b>, 영어 <b>${s2}점</b>, 과학 <b>${s3}점</b>일 때, 수학 점수는 몇 점일까요?`,
                    unit: '점',
                    answer: `${s4}점 (${avg}×4 - (${s1}+${s2}+${s3}) = ${s4})`
                };
            },
            // 32. 합과 차 공식 (추가)
            () => {
                const big = pick([18, 22, 24, 26, 28, 30, 34]);
                const diff = pick([4, 6, 8, 10, 12]);
                const small = big - diff;
                const sum = big + small;
                const askBig = Math.random() < 0.5;
                return {
                    cat: '규칙 · 합과 차 공식',
                    badgeClass: 'cat-math',
                    formula: '큰 수 = (합 + 차) ÷ 2  |  작은 수 = (합 - 차) ÷ 2',
                    question: `두 수의 합이 <b>${sum}</b>이고, 두 수의 차가 <b>${diff}</b>입니다. 두 수 중 <b>${askBig ? '큰 수' : '작은 수'}</b>는 얼마일까요?`,
                    unit: '',
                    answer: askBig ? `${big} ((${sum} + ${diff}) ÷ 2 = ${big})` : `${small} ((${sum} - ${diff}) ÷ 2 = ${small})`
                };
            },
            // 33. 악수 공식
            () => {
                const people = pick([5, 6, 7, 8, 9, 10]);
                const count = (people * (people - 1)) / 2;
                return {
                    cat: '경우의 수 · 악수 공식',
                    badgeClass: 'cat-math',
                    formula: '악수 횟수 = 사람 수 × (사람 수 - 1) ÷ 2',
                    question: `모임에 친구 <b>${people}명</b>이 모였습니다. 모든 친구가 서로 한 번씩만 악수를 한다면 악수는 총 몇 번 하게 될까요?`,
                    unit: '번',
                    answer: `${count}번 (${people} × ${people - 1} ÷ 2 = ${count})`
                };
            },
            // 43. 피타고라스 정리 (중3)
            () => {
                const triple = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
                const [a, b, c] = triple;
                return {
                    cat: '도형 · 피타고라스 정리',
                    badgeClass: 'cat-math',
                    formula: '직각삼각형: a² + b² = c²  (c는 가장 긴 빗변)',
                    question: `직각을 낀 두 변의 길이가 <b>${a}cm</b>, <b>${b}cm</b>인 직각삼각형에서 가장 긴 빗변의 길이는 몇 cm일까요?`,
                    unit: 'cm',
                    answer: `${c} cm (${a}² + ${b}² = ${a * a + b * b} = ${c}²)`,
                    svg: `<svg viewBox="0 0 96 62" class="elem3-sci-svg">
                        <polygon points="18,50 78,50 18,14" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
                        <rect x="18" y="42" width="8" height="8" fill="none" stroke="#6d28d9" stroke-width="1.3"/>
                        <text x="10" y="34" font-size="7.5" font-weight="700" fill="#5b21b6">${a}</text>
                        <text x="48" y="60" font-size="7.5" font-weight="700" text-anchor="middle" fill="#5b21b6">${b}</text>
                        <text x="53" y="29" font-size="8" font-weight="700" fill="#db2777">?</text>
                    </svg>`
                };
            },
            // 44. 곱셈공식 합차 암산 (중3)
            () => {
                const base = pick([20, 30, 40, 50]);
                const d = pick([1, 2, 3, 4]);
                const n1 = base + d;
                const n2 = base - d;
                const ans = base * base - d * d;
                return {
                    cat: '식 · 합차 곱셈공식',
                    badgeClass: 'cat-math',
                    formula: '(a + b)(a - b) = a² - b²',
                    question: `합차 공식을 써서 <b>${n1} × ${n2}</b>${numJosa(n2, '을', '를')} 빠르고 정확하게 계산해 보세요!`,
                    unit: '',
                    answer: `${ans} (${base}² - ${d}² = ${base * base} - ${d * d})`
                };
            },
            // 45. 뿔의 부피 (중1)
            () => {
                const baseArea = pick([12, 15, 18, 21, 24, 30]);
                const h = pick([4, 5, 6, 7, 8]);
                const vol = (baseArea * h) / 3;
                return {
                    cat: '도형 · 뿔의 부피',
                    badgeClass: 'cat-math',
                    formula: '뿔의 부피 = (밑넓이 × 높이) ÷ 3',
                    question: `밑넓이가 <b>${baseArea}cm²</b>이고 높이가 <b>${h}cm</b>인 사각뿔의 부피는 몇 cm³일까요?`,
                    unit: 'cm³',
                    answer: `${vol} cm³ ((${baseArea} × ${h}) ÷ 3 = ${vol})`,
                    svg: `<svg viewBox="0 0 92 64" class="elem3-sci-svg">
                        <polygon points="46,10 18,46 58,52" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
                        <polygon points="46,10 58,52 78,42" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
                        <line x1="46" y1="10" x2="46" y2="46" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="2,2"/>
                        <text x="48" y="61" font-size="7" font-weight="700" text-anchor="middle" fill="#0369a1">밑:${baseArea} / h:${h}</text>
                    </svg>`
                };
            },
            // 46. 정다각형 한 외각·한 내각 (중1)
            () => {
                const n = pick([5, 6, 8, 9, 10, 12]);
                const ext = 360 / n;
                const askExt = Math.random() < 0.5;
                const nameMap = { 5: '정오각형', 6: '정육각형', 8: '정팔각형', 9: '정구각형', 10: '정십각형', 12: '정십이각형' };
                return {
                    cat: '도형 · 정다각형 외각',
                    badgeClass: 'cat-math',
                    formula: '정n각형 한 외각 = 360° ÷ n  |  한 내각 = 180° - 한 외각',
                    question: `<b>${nameMap[n]}</b>의 <b>${askExt ? '한 외각' : '한 내각'}</b>의 크기는 몇 도(°)일까요?`,
                    unit: '°',
                    answer: askExt ? `${ext}° (360° ÷ ${n} = ${ext}°)` : `${180 - ext}° (180° - ${ext}° = ${180 - ext}°)`
                };
            },
            // 47. 일차함수 기울기 (중2)
            () => {
                const dx = pick([2, 3, 4, 5]);
                const slope = pick([2, 3, 4, 5]);
                const dy = dx * slope;
                return {
                    cat: '함수 · 기울기',
                    badgeClass: 'cat-math',
                    formula: '기울기 = y의 증가량 ÷ x의 증가량',
                    question: `어떤 직선에서 x의 값이 <b>${dx}</b>만큼 커질 때 y의 값이 <b>${dy}</b>만큼 커집니다. 이 직선의 기울기는 얼마일까요?`,
                    unit: '',
                    answer: `${slope} (${dy} ÷ ${dx} = ${slope})`
                };
            },
            // 48. 확률 기초 (중2)
            () => {
                const q = pick([
                    { text: '주사위 1개를 던질 때 <b>짝수</b> 눈이 나올 확률은?', ans: '1/2 (3/6 = 1/2)' },
                    { text: '주사위 1개를 던질 때 <b>3의 배수</b> 눈이 나올 확률은?', ans: '1/3 (2/6 = 1/3)' },
                    { text: '주사위 1개를 던질 때 <b>4 이하</b>의 눈이 나올 확률은?', ans: '2/3 (4/6 = 2/3)' },
                    { text: '빨간 공 2개, 파란 공 3개가 든 주머니에서 <b>빨간 공</b>을 꺼낼 확률은?', ans: '2/5' },
                    { text: '1부터 10까지 적힌 카드 중 <b>소수(2,3,5,7)</b>를 뽑을 확률은?', ans: '2/5 (4/10 = 2/5)' }
                ]);
                return {
                    cat: '확률 · 기초 확률',
                    badgeClass: 'cat-math',
                    formula: '확률 = 해당 경우의 수 ÷ 전체 경우의 수',
                    question: q.text,
                    unit: '(분수)',
                    answer: q.ans
                };
            },
            // 56. 원주 & 원의 넓이 (π ≈ 3)
            () => {
                const r = pick([2, 3, 4, 5, 6]);
                if (Math.random() < 0.5) {
                    const circum = 2 * r * 3;
                    return {
                        cat: '도형 · 원의 둘레(원주)',
                        badgeClass: 'cat-math',
                        formula: '원주 = 지름 × 3  (π ≈ 3 으로 계산)',
                        question: `반지름이 <b>${r}cm</b>인 원의 둘레(원주)는 몇 cm일까요? (원주율 ≈ 3)`,
                        unit: 'cm',
                        answer: `${circum} cm (${r * 2} × 3 = ${circum})`
                    };
                }
                const area = r * r * 3;
                return {
                    cat: '도형 · 원의 넓이',
                    badgeClass: 'cat-math',
                    formula: '원의 넓이 = 반지름 × 반지름 × 3  (π ≈ 3 으로 계산)',
                    question: `반지름이 <b>${r}cm</b>인 원의 넓이는 몇 cm²일까요? (원주율 ≈ 3)`,
                    unit: 'cm²',
                    answer: `${area} cm² (${r} × ${r} × 3 = ${area})`
                };
            },
            // 57. 완전제곱식 암산 (a+b)²
            () => {
                const a = pick([10, 20, 30, 40]);
                const b = pick([1, 2, 3]);
                const n = a + b;
                const ans = n * n;
                return {
                    cat: '식 · 완전제곱 암산',
                    badgeClass: 'cat-math',
                    formula: '(a + b)² = a² + 2ab + b²',
                    question: `완전제곱 공식을 이용해 <b>${n}²</b> (= ${n} × ${n})${numJosa(n, '을', '를')} 구해 보세요!`,
                    unit: '',
                    answer: `${ans} (${a}² + 2×${a}×${b} + ${b}² = ${a * a} + ${2 * a * b} + ${b * b})`
                };
            },
            // 58. 최대공약수 · 최소공배수 관계
            () => {
                const b1 = pick([4, 6, 8, 9, 10]);
                const b2 = pick([6, 8, 10, 12, 15]);
                const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
                if (b1 === b2) return {
                    cat: '수 · 최소공배수(버스)',
                    badgeClass: 'cat-math',
                    formula: '동시 출발 간격 = 두 수의 최소공배수(LCM)',
                    question: `A버스는 <b>6분</b>마다, B버스는 <b>8분</b>마다 출발합니다. 오전 9시에 동시에 출발했다면 몇 분 뒤에 다시 동시에 출발할까요?`,
                    unit: '분 뒤',
                    answer: `24분 뒤 (6과 8의 최소공배수 = 24)`
                };
                const lcm = (b1 * b2) / gcd(b1, b2);
                return {
                    cat: '수 · 최소공배수(버스)',
                    badgeClass: 'cat-math',
                    formula: '동시 출발 간격 = 두 수의 최소공배수(LCM)',
                    question: `A버스는 <b>${b1}분</b>마다, B버스는 <b>${b2}분</b>마다 출발합니다. 방금 동시에 출발했다면 몇 분 뒤에 다시 동시에 출발할까요?`,
                    unit: '분 뒤',
                    answer: `${lcm}분 뒤 (${b1}${numJosa(b1, '과', '와')} ${b2}의 최소공배수 = ${lcm})`
                };
            },
            // 59. 등차수열 n번째 항
            () => {
                const first = pick([2, 3, 4, 5, 7]);
                const d = pick([2, 3, 4, 5]);
                const n = pick([6, 7, 8, 9, 10]);
                const terms = [first, first + d, first + d * 2, first + d * 3];
                const ans = first + (n - 1) * d;
                return {
                    cat: '수열 · 등차수열 n번째 항',
                    badgeClass: 'cat-math',
                    formula: 'n번째 수 = 첫째 수 + (n - 1) × 늘어나는 수',
                    question: `<b>${terms.join(', ')}, …</b> 처럼 일정하게 커지는 수열에서 <b>${n}번째 수</b>는 얼마일까요?`,
                    unit: '',
                    answer: `${ans} (${first} + (${n}-1) × ${d} = ${ans})`
                };
            },
            // 60. 연속하는 홀수의 합 = n²
            () => {
                const n = pick([5, 6, 7, 8, 9, 10]);
                const lastOdd = n * 2 - 1;
                return {
                    cat: '수열 · 홀수의 합',
                    badgeClass: 'cat-math',
                    formula: '1부터 n개 홀수의 합 = n × n (n²)',
                    question: `1 + 3 + 5 + … + <b>${lastOdd}</b> 처럼 1부터 <b>${n}개의 홀수</b>를 차례대로 모두 더하면 얼마일까요?`,
                    unit: '',
                    answer: `${n * n} (${n}² = ${n * n})`
                };
            },
            // 61. 등비수열 (박테리아/종이접기 2배·3배)
            () => {
                const isDouble = Math.random() < 0.65;
                if (isDouble) {
                    const first = pick([1, 2, 3]);
                    const n = pick([4, 5, 6]);
                    const ans = first * Math.pow(2, n - 1);
                    return {
                        cat: '수열 · 등비수열 (2배)',
                        badgeClass: 'cat-math',
                        formula: 'n번째 값 = 첫째 수 × 2ⁿ⁻¹  (매번 2배)',
                        question: `처음에 <b>${first}마리</b> 있던 세균이 1시간마다 <b>2배</b>로 늘어납니다. 처음(1번째)부터 세어 <b>${n}번째(즉 ${n - 1}시간 뒤)</b>에는 몇 마리일까요?`,
                        unit: '마리',
                        answer: `${ans}마리 (${first} × 2^${n - 1} = ${ans})`
                    };
                }
                const n = pick([4, 5, 6]); // 1~3번째 수는 문제에 이미 보이므로 제외
                const first = pick([1, 2, 4, 5]);
                const ans = first * Math.pow(3, n - 1);
                return {
                    cat: '수열 · 등비수열 (3배)',
                    badgeClass: 'cat-math',
                    formula: 'n번째 수 = 첫째 수 × 3ⁿ⁻¹  (매번 3배)',
                    question: `<b>${first}, ${first * 3}, ${first * 9}, …</b> 처럼 앞 수에 3을 곱해 커지는 수열에서 <b>${n}번째 수</b>는 얼마일까요?`,
                    unit: '',
                    answer: `${ans} (${first} × 3^${n - 1} = ${ans})`
                };
            },
            // 62. 피보나치 수열
            () => {
                const shown = [pick([1, 2, 3, 4, 5]), pick([1, 2, 3, 4, 5, 6])];
                while (shown.length < 5) shown.push(shown[shown.length - 1] + shown[shown.length - 2]);
                const ans = shown[3] + shown[4];
                return {
                    cat: '수열 · 피보나치 수열',
                    badgeClass: 'cat-math',
                    formula: '다음 수 = 바로 앞 두 수의 합',
                    question: `피보나치 수열처럼 앞의 두 수를 더해 만든 수열 <b>${shown.join(', ')}, ( ? )</b> 에서 빈칸에 들어갈 수는 얼마일까요?`,
                    unit: '',
                    answer: `${ans} (${shown[shown.length - 2]} + ${shown[shown.length - 1]} = ${ans})`
                };
            },
            // 63. 통계 · 중앙값 / 최빈값 / 범위
            () => {
                const mode = pick(['median', 'mode', 'range']);
                if (mode === 'median') {
                    const nums = Array.from({ length: 5 }, () => Math.floor(Math.random() * 18) + 2);
                    const sorted = [...nums].sort((a, b) => a - b);
                    return {
                        cat: '통계 · 중앙값',
                        badgeClass: 'cat-math',
                        formula: '중앙값 = 크기순으로 줄 세웠을 때 한가운데 값',
                        question: `다섯 개의 자료 <b>${nums.join(', ')}</b> 의 <b>중앙값</b>은 얼마일까요?`,
                        unit: '',
                        answer: `${sorted[2]} (정렬: ${sorted.join(', ')})`
                    };
                }
                if (mode === 'mode') {
                    const frequent = pick([4, 6, 7, 8, 9, 10]);
                    const others = [2, 3, 5, 11, 12].filter(v => v !== frequent).sort(() => 0.5 - Math.random()).slice(0, 3);
                    const nums = [frequent, frequent, frequent, ...others].sort(() => 0.5 - Math.random());
                    return {
                        cat: '통계 · 최빈값',
                        badgeClass: 'cat-math',
                        formula: '최빈값 = 자료에서 가장 많이 나타난 값',
                        question: `자료 <b>${nums.join(', ')}</b> 에서 <b>최빈값</b>은 얼마일까요?`,
                        unit: '',
                        answer: `${frequent} (${frequent}${numJosa(frequent, '이', '가')} 3번으로 가장 많음)`
                    };
                }
                const nums = Array.from({ length: 5 }, () => Math.floor(Math.random() * 25) + 5);
                const maxV = Math.max(...nums);
                const minV = Math.min(...nums);
                return {
                    cat: '통계 · 자료의 범위',
                    badgeClass: 'cat-math',
                    formula: '범위 = 가장 큰 값 - 가장 작은 값',
                    question: `자료 <b>${nums.join(', ')}</b> 의 <b>범위</b>는 얼마일까요?`,
                    unit: '',
                    answer: `${maxV - minV} (${maxV} - ${minV} = ${maxV - minV})`
                };
            },
            // 64. 통계 · 두 모둠 합친 평균 (가중 평균 기초)
            () => {
                const nA = pick([10, 20]);
                const nB = nA * 2;
                const avgA = pick([70, 75, 80]);
                const avgB = avgA + pick([6, 9, 12, 15]);
                const totalAvg = (nA * avgA + nB * avgB) / (nA + nB);
                return {
                    cat: '통계 · 전체 평균(가중)',
                    badgeClass: 'cat-math',
                    formula: '전체 평균 = (전체 총점 합) ÷ (전체 인원수)',
                    question: `A반 <b>${nA}명</b>의 평균이 <b>${avgA}점</b>이고, B반 <b>${nB}명</b>의 평균이 <b>${avgB}점</b>입니다. 두 반 전체 평균은 몇 점일까요?`,
                    unit: '점',
                    answer: `${totalAvg}점 ((${nA * avgA} + ${nB * avgB}) ÷ ${nA + nB} = ${totalAvg})`
                };
            }
        ]
    };
    return pools;
}

function toggleElem3Answers(btn) {
    const section = btn.closest('.elem3-sci-section');
    if (!section) return;
    const isShown = section.classList.toggle('show-answers');
    btn.innerHTML = isShown
        ? '<i class="fas fa-eye-slash"></i> 정답 숨기기'
        : '<i class="fas fa-eye"></i> 정답 보기';
}

function renderElem3ScienceSection(target) {
    if (!target) return;
    target.innerHTML = '';
    target.classList.remove('show-answers');

    const header = document.createElement('div');
    header.className = 'elem3-sec-header';
    header.style.marginTop = '8px';
    header.innerHTML = `
        <div style="display:flex; align-items:center; gap:7px; flex:1; min-width:0;">
            <i class="fas fa-flask" style="color:#0284c7;"></i>
            <span>오늘의 과학·수학 공식 탐구</span>
            <span style="font-size:0.75rem; font-weight:600; color:#64748b;">(위 공식을 보고 식을 세워 답을 구해 보세요!)</span>
        </div>
        <button type="button" class="elem3-ans-toggle-btn no-print" onclick="toggleElem3Answers(this)">
            <i class="fas fa-eye"></i> 정답 보기
        </button>
    `;
    target.appendChild(header);

    const problems = generateElem3FormulaProblems();
    const list = document.createElement('div');
    list.className = 'elem3-sci-list';

    problems.forEach((p, idx) => {
        const card = document.createElement('div');
        card.className = 'elem3-sci-card';
        card.innerHTML = `
            <div class="elem3-sci-top">
                <span class="elem3-sci-num">${idx + 1}</span>
                <span class="elem3-sci-cat ${p.badgeClass}">${p.cat}</span>
                <span class="elem3-sci-formula"><i class="fas fa-lightbulb"></i> 공식: ${p.formula}</span>
            </div>
            <div class="elem3-sci-body">
                <div class="elem3-sci-qwrap">
                    <div class="elem3-sci-question">${p.question}</div>
                    <div class="elem3-sci-answer-row">
                        <span class="elem3-ans-label">식 &amp; 답:</span>
                        <span class="elem3-ans-line"></span>
                        ${p.unit ? `<span class="elem3-ans-unit">${p.unit}</span>` : ''}
                    </div>
                </div>
                ${p.svg ? `<div class="elem3-sci-diagram">${p.svg}</div>` : ''}
            </div>
            <div class="elem3-sci-answer-key no-print">
                <i class="fas fa-check-circle"></i> <b>정답:</b> ${p.answer || ''}
            </div>
        `;
        list.appendChild(card);
    });

    target._sciAnswers = problems.map((p, idx) => ({
        l: `${idx + 1}번 · ${p.cat}`,
        a: p.answer || ''
    }));
    target.appendChild(list);
}
