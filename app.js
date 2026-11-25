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

function openAIWorksheetConfig() {
    if (!document.getElementById('worksheet-container')) {
        location.href = 'study.html?type=ai_worksheet';
        return;
    }
    const urlParams = new URLSearchParams(window.location.search);
    currentSubCategory = urlParams.get('sub') || 'reading';
    setSubCategory('ai_worksheet', currentSubCategory);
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
    const aiWorksheetSidebar = document.getElementById('sidebar-ai-worksheet');
    
    content.innerHTML = ''; 
    const oldPage2 = document.getElementById('printable-area-page2');
    if (oldPage2) oldPage2.remove();
    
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
    if (aiWorksheetSidebar) aiWorksheetSidebar.style.display = type === 'ai_worksheet' ? 'block' : 'none';
    
    // Daily Study doesn't need a specific sidebar section for now
    const dailySidebar = document.getElementById('sidebar-daily');
    if (dailySidebar) dailySidebar.style.display = type === 'daily' ? 'block' : 'none';

    const zombieSidebar = document.getElementById('sidebar-zombie');
    if (zombieSidebar) zombieSidebar.style.display = (type === 'zombie' || type === 'wun') ? 'block' : 'none';

    const sidebarFooter = document.querySelector('.sidebar-footer');
    if (sidebarFooter) {
        sidebarFooter.style.display = (type === 'daily' || type === 'zombie' || type === 'wun') ? 'none' : 'block';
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
 
        case 'zombie':
            title.innerText = '유치5세 오늘의 일일학습';
            createZombieStudySection(content);
            break;

        case 'wun':
            title.innerText = '유치5세 오늘의 일일학습';
            createZombieStudySection(content);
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
            title.innerText = mazeSubNames[currentSubCategory] || '미로 찾기';
            const mazeTheme = document.getElementById('maze-theme-select')?.value || 'puppy';
            if (typeof createMazeSection !== 'undefined') {
                content.appendChild(createMazeSection(currentSubCategory, mazeTheme));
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

        case 'ai_worksheet':
            const aiSubNames = {
                reading: '✨ AI 문해력 동화 & 독해 퀴즈',
                math_story: '✨ AI 스토리텔링 서술형 수학 문장제',
                eng_theme: '✨ AI 테마별 맞춤 영단어 학습지',
                dictation: '✨ AI 맞춤 받아쓰기 10칸 깍두기'
            };
            title.innerText = aiSubNames[currentSubCategory] || '✨ AI 맞춤 학습지';
            const engViewItem = document.getElementById('ai-eng-view-item');
            if (engViewItem) {
                engViewItem.style.display = (currentSubCategory === 'eng_theme') ? 'block' : 'none';
            }
            if (typeof createAIWorksheetSection === 'function') {
                content.appendChild(createAIWorksheetSection(currentSubCategory));
            }
            break;
    }
}

function refreshContent() {
    if (currentType === 'daily') {
        saveDailyRangeSettings();
    }
    if (currentType) generateWorksheet(currentType);
}

const DAILY_RANGE_STORAGE_KEY = 'study_daily_range_settings';

function saveDailyRangeSettings() {
    const sidebar = document.getElementById('sidebar-daily');
    if (!sidebar) return;
    const checks = {};
    sidebar.querySelectorAll('input[type="checkbox"]').forEach(chk => {
        if (chk.id) checks[chk.id] = chk.checked;
    });
    const newsTopic = document.getElementById('daily-news-topic')?.value || '';
    const autoTopicEl = document.getElementById('daily-news-auto-topic');
    const newsAutoTopic = autoTopicEl ? autoTopicEl.checked : true;
    const math2Diff = document.getElementById('daily-math2-diff')?.value || '2';
    try {
        localStorage.setItem(DAILY_RANGE_STORAGE_KEY, JSON.stringify({ checks, newsTopic, newsAutoTopic, math2Diff }));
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
        const autoTopicEl = document.getElementById('daily-news-auto-topic');
        if (autoTopicEl && typeof saved.newsAutoTopic === 'boolean') {
            autoTopicEl.checked = saved.newsAutoTopic;
        }
        const topicEl = document.getElementById('daily-news-topic');
        if (topicEl && typeof saved.newsTopic === 'string' && saved.newsTopic.trim() !== '') {
            topicEl.value = saved.newsTopic;
        }
        const math2DiffEl = document.getElementById('daily-math2-diff');
        if (math2DiffEl && saved.math2Diff) {
            math2DiffEl.value = saved.math2Diff;
        }
    } catch (e) {}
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

    const apiKeyInput = document.getElementById('setting-gemini-api-key');
    if (apiKeyInput && typeof getGeminiApiKey === 'function') {
        apiKeyInput.value = getGeminiApiKey();
    }
    const statusEl = document.getElementById('gemini-key-test-status');
    if (statusEl) statusEl.innerHTML = '';
    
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

    const apiKeyInput = document.getElementById('setting-gemini-api-key');
    if (apiKeyInput && typeof saveGeminiApiKey === 'function') {
        saveGeminiApiKey(apiKeyInput.value);
    }
    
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
            case 'ai_worksheet': openAIWorksheetConfig(); break;
            case 'daily': openDailyStudy(); break;
            case 'zombie': openZombieStudy(); break;
            case 'wun': openWunStudy(); break;
            default: openMathConfig(); break;
        }
    } else {
        showDashboard();
    }
};
/**
 * Combined Daily Study Section (2-Page Duplex Printing Layout)
 * Page 1 (앞면): 한자 4글자 + 고사성어 2개 + 필수 영단어 4개
 * Page 2 (뒷면): 두뇌 연산 수학 2문제 + Gemini AI 최신 어린이 영어 뉴스(Article) 문장 따라쓰기
 */
let DAILY_KIDS_NEWS_CACHE = {
    headline: "Tiny Robot Explorer Discovers Sparkling Ice on the Moon!",
    topicBadge: "SPACE & SCIENCE NEWS",
    sentences: [
        {
            en: "A small robot landed on the south pole of the Moon.",
            ko: "작은 로봇 한 대가 달의 남극에 착륙했습니다."
        },
        {
            en: "It found clean ice hiding inside a dark crater.",
            ko: "로봇은 어두운 분화구 안에 숨어 있는 깨끗한 얼음을 발견했어요."
        },
        {
            en: "Scientists say astronauts can use this water in the future.",
            ko: "과학자들은 미래에 우주비행사들이 이 물을 사용할 수 있다고 말합니다."
        },
        {
            en: "Space exploration helps us learn new secrets every day.",
            ko: "우주 탐사는 우리가 매일 새로운 비밀을 배울 수 있게 도와줍니다."
        }
    ]
};

let CURRENT_DAILY_ENG_WORDS = [];
let lastDailyNewsWordsKey = '';
let dailyNewsAutoFetchedOnce = false;

function createDailyStudySection(container) {
    container.innerHTML = '';

    // Remove existing Page 2 if any
    const oldPage2 = document.getElementById('printable-area-page2');
    if (oldPage2) oldPage2.remove();

    // ====================================================
    // PAGE 1 (앞면): 한자 4자 + 사자성어 2개 + 두뇌 연산 수학 2문제
    // ====================================================

    // 1. Hanja Section (4 random from checked levels)
    let allHanjaData = [];
    if (document.getElementById('daily-hanja-8')?.checked && typeof HANJA_8_DATA !== 'undefined') allHanjaData.push(...HANJA_8_DATA);
    if (document.getElementById('daily-hanja-7')?.checked && typeof HANJA_7_DATA !== 'undefined') allHanjaData.push(...HANJA_7_DATA);
    if (document.getElementById('daily-hanja-6')?.checked && typeof HANJA_6_DATA !== 'undefined') allHanjaData.push(...HANJA_6_DATA);
    if (document.getElementById('daily-hanja-jun5')?.checked && typeof HANJA_JUN5_DATA !== 'undefined') allHanjaData.push(...HANJA_JUN5_DATA);
    if (document.getElementById('daily-hanja-5')?.checked && typeof HANJA_5_DATA !== 'undefined') allHanjaData.push(...HANJA_5_DATA);
    if (document.getElementById('daily-hanja-jun4')?.checked && typeof HANJA_JUN4_DATA !== 'undefined') allHanjaData.push(...HANJA_JUN4_DATA);
    if (document.getElementById('daily-hanja-4')?.checked && typeof HANJA_4_DATA !== 'undefined') allHanjaData.push(...HANJA_4_DATA);
    if (document.getElementById('daily-hanja-jun3')?.checked && typeof HANJA_JUN3_DATA !== 'undefined') allHanjaData.push(...HANJA_JUN3_DATA);
    if (document.getElementById('daily-hanja-3')?.checked && typeof HANJA_3_DATA !== 'undefined') allHanjaData.push(...HANJA_3_DATA);

    if (allHanjaData.length === 0) {
        allHanjaData = [...(typeof HANJA_8_DATA !== 'undefined' ? HANJA_8_DATA : [])];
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
    createBrainMathSection(container, 2);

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
    CURRENT_DAILY_ENG_WORDS = randomEnglish;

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

        // 2) AI Kids English Newspaper Article Section (using the 4 words above)
        const newsContainer = document.createElement('div');
        newsContainer.id = 'daily-page2-news-container';
        page2Content.appendChild(newsContainer);

        renderDailyKidsNewsSection(newsContainer, DAILY_KIDS_NEWS_CACHE, CURRENT_DAILY_ENG_WORDS);

        // Auto-fetch fresh newspaper article using these 4 words when words change
        const wordsKey = CURRENT_DAILY_ENG_WORDS.map(w => w.word).join('|');
        if (typeof callGeminiJSON === 'function' && (!dailyNewsAutoFetchedOnce || wordsKey !== lastDailyNewsWordsKey)) {
            dailyNewsAutoFetchedOnce = true;
            lastDailyNewsWordsKey = wordsKey;
            fetchDailyKidsNewsWithAI(true);
        }
    }
}

/**
 * Highlights the 4 target vocabulary words inside the English news sentence
 */
function highlightNewsKeyWords(sentence, wordsList) {
    if (!sentence || !Array.isArray(wordsList) || wordsList.length === 0) return sentence;
    let html = sentence;
    wordsList.forEach(item => {
        if (!item.word) return;
        const clean = item.word.trim();
        const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`\\b(${escaped}[a-z]*)\\b`, 'gi');
        html = html.replace(regex, '<span class="news-keyword-highlight">$1</span>');
    });
    return html;
}

/**
 * Renders the Kids English Newspaper Sentences & 4-Line Sentence Tracing on Page 2
 * (Masthead removed to give generous vertical writing space)
 */
function renderDailyKidsNewsSection(target, newsData, keyWords = CURRENT_DAILY_ENG_WORDS) {
    if (!target) return;
    target.innerHTML = '';

    const wrap = document.createElement('div');
    wrap.className = 'daily-news-section daily-newspaper-box';

    const list = document.createElement('div');
    list.className = 'daily-news-sentences-list';

    (newsData.sentences || []).slice(0, 4).forEach((item, idx) => {
        const block = document.createElement('div');
        block.className = 'daily-news-sentence-card';
        const highlightedEn = highlightNewsKeyWords(item.en, keyWords);

        block.innerHTML = `
            <div class="daily-news-model-row">
                <span class="daily-news-qnum">${idx + 1}</span>
                <div class="daily-news-text-group">
                    <div class="daily-news-en">${highlightedEn}</div>
                    <div class="daily-news-ko">${item.ko}</div>
                </div>
            </div>
            <div class="daily-news-4line trace-row">
                <span class="daily-news-trace-text">${item.en}</span>
            </div>
            <div class="daily-news-4line blank-row"></div>
        `;
        list.appendChild(block);
    });

    wrap.appendChild(list);
    target.appendChild(wrap);
}

let aiProgressTimer = null;

/**
 * Shows a centered loading popup with an animated progress bar while AI generates sentences
 */
function showAILoadingModal(titleText, subText) {
    let modal = document.getElementById('ai-loading-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'ai-loading-modal';
        modal.className = 'ai-loading-overlay';
        modal.innerHTML = `
            <div class="ai-loading-card">
                <div class="ai-loading-icon"><i class="fas fa-robot fa-bounce"></i></div>
                <h3 id="ai-loading-title" class="ai-loading-title"></h3>
                <p id="ai-loading-sub" class="ai-loading-sub"></p>
                <div class="ai-progress-track">
                    <div id="ai-progress-bar" class="ai-progress-fill" style="width: 8%;"></div>
                </div>
                <div class="ai-loading-foot">
                    <span id="ai-progress-percent">8%</span>
                    <span>인쇄 전 잠시만 기다려 주세요...</span>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    const titleEl = document.getElementById('ai-loading-title');
    const subEl = document.getElementById('ai-loading-sub');
    const barEl = document.getElementById('ai-progress-bar');
    const pctEl = document.getElementById('ai-progress-percent');

    if (titleEl) titleEl.innerText = titleText || '✨ AI가 영어 뉴스를 만들고 있어요!';
    if (subEl) subEl.innerText = subText || '잠시만 기다려 주세요...';
    if (barEl) barEl.style.width = '8%';
    if (pctEl) pctEl.innerText = '8%';

    modal.style.display = 'flex';

    // Temporarily disable print button while AI is generating
    const printBtn = document.querySelector('.nav-menu .btn-primary');
    if (printBtn) printBtn.disabled = true;

    if (aiProgressTimer) clearInterval(aiProgressTimer);
    let pct = 8;
    aiProgressTimer = setInterval(() => {
        if (pct < 88) {
            pct += Math.max(1, Math.round((90 - pct) * 0.14));
            if (pct > 88) pct = 88;
            if (barEl) barEl.style.width = `${pct}%`;
            if (pctEl) pctEl.innerText = `${pct}%`;
        }
    }, 220);
}

/**
 * Completes progress bar to 100% and hides the AI loading popup
 */
function hideAILoadingModal() {
    if (aiProgressTimer) {
        clearInterval(aiProgressTimer);
        aiProgressTimer = null;
    }
    const modal = document.getElementById('ai-loading-modal');
    const barEl = document.getElementById('ai-progress-bar');
    const pctEl = document.getElementById('ai-progress-percent');

    if (barEl) barEl.style.width = '100%';
    if (pctEl) pctEl.innerText = '100%';

    const printBtn = document.querySelector('.nav-menu .btn-primary');
    if (printBtn) printBtn.disabled = false;

    if (modal) {
        setTimeout(() => {
            modal.style.display = 'none';
        }, 260);
    }
}

const DAILY_NEWS_AUTO_TOPICS = [
    '우주 탐사와 화성·달 탐험',
    '신기한 바다 생물과 산호초',
    '공룡 화석과 고대 생물 발견',
    '미래 로봇과 인공지능 발명품',
    '지구 환경 보호와 재활용 아이디어',
    '기발한 어린이 과학 실험과 발명',
    '귀여운 야생 동물과 숲속 친구들',
    '신비한 곤충과 나비의 세계',
    '세계 여러 나라의 음식과 축제',
    '신나는 스포츠와 올림픽 이야기',
    '사계절 날씨와 무지개·구름의 비밀',
    '건강한 식습관과 우리 몸의 신비',
    '미래의 친환경 자동차와 기차',
    '아름다운 음악·미술과 악기 이야기',
    '도서관과 책 읽기의 즐거움',
    '반려동물 강아지·고양이와 함께 살기'
];

/**
 * Picks a new topic different from the current one
 */
function pickNextDailyNewsTopic() {
    const topicEl = document.getElementById('daily-news-topic');
    const current = topicEl?.value?.trim() || '';
    const candidates = DAILY_NEWS_AUTO_TOPICS.filter(t => t !== current);
    const picked = candidates[Math.floor(Math.random() * candidates.length)] || DAILY_NEWS_AUTO_TOPICS[0];
    if (topicEl) {
        topicEl.value = picked;
    }
    return picked;
}

/**
 * Uses Gemini API to generate a fresh, kid-friendly English news article (4 sentences)
 */
async function fetchDailyKidsNewsWithAI(isSilent = false) {
    if (typeof callGeminiJSON !== 'function') return;

    const autoTopicChecked = document.getElementById('daily-news-auto-topic')?.checked ?? true;
    const topicInput = autoTopicChecked
        ? pickNextDailyNewsTopic()
        : (document.getElementById('daily-news-topic')?.value?.trim() || pickNextDailyNewsTopic());

    const btn = document.getElementById('btn-daily-news-ai');
    const statusEl = document.getElementById('daily-news-status');

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> AI 영어뉴스 가져오는 중...';
    }
    if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.style.color = '#4f46e5';
        statusEl.innerText = `✨ [${topicInput}] 주제로 AI 영어 뉴스를 작성 중입니다...`;
    }

    showAILoadingModal(
        '✨ AI가 영어 뉴스 문장을 만들고 있어요!',
        `주제: ${topicInput} · 위 영단어 4개를 활용해 기사를 작성 중입니다.`
    );

    const prevHeadline = DAILY_KIDS_NEWS_CACHE?.headline || '';
    const wordsListText = (CURRENT_DAILY_ENG_WORDS || []).map((w, idx) => `${idx + 1}. "${w.word}" (${w.meaning})`).join(', ');
    const prompt = `
당신은 초등학교 저학년(초등 2~3학년) 어린이를 위한 영자신문(KIDS DAILY TIMES) 에디터입니다.
주제 분야: ${topicInput}
필수 포함 영단어 4개: ${wordsListText || 'robot, ice, future, secret'}
참고: 이전 기사("${prevHeadline}")와는 완전히 다른 새로운 내용으로 작성해 주세요.

위 [필수 포함 영단어 4개]를 **모두** 자연스럽게 문장 속에 녹여 넣어서, 실제 어린이 신문 기사처럼 흥미롭고 교육적인 영어 뉴스 기사 1편을 작성해 주세요.
(단, 4개의 단어를 4개의 문장에 골고루 1개씩 이상 배치해 주세요. 단어가 숙어/동사구라면 자연스러운 문맥으로 사용해 주세요.)
기사는 이어지는 4개의 영어 문장으로 구성하며, 각 문장은 A4 4선 노트에 한 줄로 따라 쓰기 좋게 7~10단어(공백 포함 42~58자 이내)로 작성해 주세요.
반드시 아래 JSON 스키마로만 응답해 주세요:
{
  "topicBadge": "영문 카테고리 (예: SPACE & SCIENCE NEWS)",
  "headline": "흥미로운 영문 뉴스 헤드라인 제목",
  "sentences": [
    {"en": "첫 번째 영어 뉴스 문장 (42~58자 이내).", "ko": "자연스러운 한국어 해석"},
    {"en": "두 번째 영어 뉴스 문장 (42~58자 이내).", "ko": "자연스러운 한국어 해석"},
    {"en": "세 번째 영어 뉴스 문장 (42~58자 이내).", "ko": "자연스러운 한국어 해석"},
    {"en": "네 번째 영어 뉴스 문장 (42~58자 이내).", "ko": "자연스러운 한국어 해석"}
  ]
}`;

    try {
        saveDailyRangeSettings();
        const result = await callGeminiJSON(prompt);
        if (result && Array.isArray(result.sentences) && result.sentences.length > 0) {
            DAILY_KIDS_NEWS_CACHE = result;
            const newsContainer = document.getElementById('daily-page2-news-container');
            if (newsContainer) {
                renderDailyKidsNewsSection(newsContainer, DAILY_KIDS_NEWS_CACHE, CURRENT_DAILY_ENG_WORDS);
            }
            if (statusEl) {
                statusEl.style.color = '#059669';
                statusEl.innerText = '✅ 최신 AI 어린이 영어 뉴스가 2페이지에 적용되었습니다!';
            }
            if (!isSilent && typeof showSettingsToast === 'function') {
                showSettingsToast('✨ 2페이지에 새로운 AI 어린이 영어 뉴스가 반영되었습니다!');
            }
        }
    } catch (err) {
        if (statusEl) {
            statusEl.style.color = '#dc2626';
            statusEl.innerText = '⚠️ 뉴스 생성 오류: ' + (err.message || 'API 확인 필요');
        }
    } finally {
        hideAILoadingModal();
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-magic"></i> ✨ AI 최신 영어뉴스 새로 받기';
        }
    }
}

function toggleAllDailyEng(selectAll) {
    for (let i = 123; i <= 145; i++) {
        const chk = document.getElementById(`daily-eng-${i}`);
        if (chk) chk.checked = selectAll;
    }
    refreshContent();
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
    
    if (wrapLeft) {
        leftAns = `(${leftAns})`;
    }
    if (wrapRight) {
        rightAns = `(${rightAns})`;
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
function buildBrainMath5Puzzle(difficulty = 2) {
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
        if (state.powCount < 1 && left.value >= 2 && left.value <= 5 && right.value >= 2 && right.value <= 3) {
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
            return makeLeaf(true, state);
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
            if (hasAdvanced && distinctOps >= 3) {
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

/**
 * Brain Math Section for Daily Study
 * Problem 1: 4 numbers, fill in +, -, ×, ÷ in circles to match target
 * Problem 2: 4 or 5 numbers + used operators (+, -, ×, ÷, √, ^, !) + parentheses allowed -> build expression for target
 */
function createBrainMathSection(container, problemCount = 2) {
    const math2Diff = parseInt(document.getElementById('daily-math2-diff')?.value || '2', 10);
    const numCount = (math2Diff === 1) ? 4 : 5;
    const orderText = (math2Diff === 2) ? '순서대로' : '순서 자유';

    const sectionWrap = document.createElement('div');
    sectionWrap.className = 'daily-brain-math-wrap';

    const header = document.createElement('div');
    header.className = 'daily-sec-header';
    header.innerHTML = `<i class="fas fa-calculator" style="color:#2563eb;"></i> 두뇌 회전 연산 퀴즈 <span style="font-size:0.78rem; font-weight:600; color:#64748b; margin-left:6px;">(1번: 기호 넣기 / 2번 난이도 ${math2Diff}: 숫자 ${numCount}개 ${orderText} + 기호·괄호로 목표 수 만들기)</span>`;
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
            let opSet = new Set(getMathOps(tree));
            if (opSet.size >= 2 && (opSet.has('×') || opSet.has('÷'))) {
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

    // --- Problem 2: 4 or 5 numbers + used operators (+, -, ×, ÷, √, ^, !) + parentheses ---
    if (problemCount >= 2) {
        const puzzle2 = buildBrainMath5Puzzle(math2Diff);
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
            <div class="bm5-answer-row">
                <span class="bm5-eq-label">식:</span>
                <div class="bm5-write-line"></div>
                <span class="bm5-eq-sign">=</span>
                <span class="bm5-target-badge">${puzzle2.target}</span>
            </div>
        `;
        problemsContainer.appendChild(row2);
    }

    sectionWrap.appendChild(problemsContainer);
    container.appendChild(sectionWrap);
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
    { word: '팬더', emoji: '🐼' },
    { word: '늑대', emoji: '🐺' },
    { word: '펭귄', emoji: '🐧' },
    { word: '참새', emoji: '🐦' },
    { word: '제비', emoji: '🐦' },
    { word: '까치', emoji: '🐧' },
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
    { word: '햇님', emoji: '☀️' },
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
    { word: '연못', emoji: '🪵' },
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
    { word: '수건', emoji: '🧼' },
    { word: '장갑', emoji: '🧤' },
    { word: '양말', emoji: '🧦' },
    { word: '바지', emoji: '👖' },
    { word: '치마', emoji: '👗' },
    { word: '단추', emoji: '🔘' },
    { word: '침대', emoji: '🛏️' },
    { word: '책상', emoji: '🛋️' },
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
            charText = `${letter}${letter.toLowerCase()}`;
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
        wordPool = CHILD_HANGEUL_WORDS.filter(w => ['바다','하늘','구름','햇님','달님','별빛','나무','꽃밭','바람','새싹','단풍','잔디','숲속','모래','엄마','아빠','아기','친구','사랑','행복'].includes(w.word));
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
    { letter: 'M', word: 'Mount', ko: '산', emoji: '⛰️' },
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
        let emojisHTML = '';
        for (let k = 0; k < targetCount; k++) {
            emojisHTML += `<span class="count-emoji-item">${targetItem.emoji}</span>`;
        }

        const card = document.createElement('div');
        card.className = 'zombie-think-card';
        card.innerHTML = `
            <div class="zombie-think-header">
                <span class="zombie-think-badge count">2. 개수 세기</span>
                <span class="zombie-think-hint">${targetItem.name}는 모두 몇 개일까요?</span>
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
    { word: '잠자리', emoji: '🪰' },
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
    { word: '도너츠', emoji: '🍩' },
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
    { word: '손수건', emoji: '🧻' },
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
