/**
 * High School (고1~고3) Science & Math Formula Problem Generators
 * Clean integer / simple ratio problems designed for printable worksheets with [정답 보기] & QR.
 */

(function() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    function fact(n) {
        let res = 1;
        for (let i = 2; i <= n; i++) res *= i;
        return res;
    }

    window.HIGH_SCHOOL_FORMULA_POOLS = {
        physics: [
            // 등가속도 직선 운동 s = v0*t + 1/2 * a * t^2
            () => {
                const v0 = pick([0, 2, 4, 5, 6]);
                const a = pick([2, 4, 6]);
                const t = pick([2, 3, 4, 5]);
                const s = v0 * t + (a * t * t) / 2;
                return {
                    cat: '고등 물리 · 등가속도 변위',
                    badgeClass: 'cat-physics',
                    formula: 's = v₀t + ½at²',
                    question: `처음 속력 <b>${v0}m/s</b>로 출발한 물체가 <b>${a}m/s²</b>의 일정한 가속도로 <b>${t}초</b> 동안 이동했습니다. 이동 거리 s는 몇 m일까요?`,
                    unit: 'm',
                    answer: `${s} m (${v0}×${t} + ½×${a}×${t}² = ${s})`
                };
            },
            // 만유인력 법칙 비율
            () => {
                const rMult = pick([2, 3, 4]);
                const mMult = pick([1, 2, 3, 4]);
                const factorNum = mMult;
                const factorDen = rMult * rMult;
                const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
                const g = gcd(factorNum, factorDen);
                const ansStr = (factorDen / g === 1) ? `${factorNum / g}배` : `${factorNum / g}/${factorDen / g}배`;
                return {
                    cat: '고등 물리 · 만유인력 비율',
                    badgeClass: 'cat-physics',
                    formula: 'F = G·(m₁m₂) ÷ r²',
                    question: `두 물체 사이의 거리가 <b>${rMult}배</b>로 멀어지고, 한 물체의 질량이 <b>${mMult}배</b>가 되었습니다. 만유인력은 처음의 몇 배가 될까요?`,
                    unit: '배',
                    answer: `${ansStr} (${mMult} ÷ ${rMult}² = ${ansStr})`
                };
            },
            // 충격량과 운동량 변화 I = F*dt = m*dv
            () => {
                const m = pick([2, 3, 4, 5]);
                const f = pick([6, 8, 10, 12, 15, 20]);
                const dt = pick([2, 3, 4]);
                const impulse = f * dt;
                if (Math.random() < 0.5) {
                    return {
                        cat: '고등 물리 · 충격량 (I=FΔt)',
                        badgeClass: 'cat-physics',
                        formula: '충격량 I = 힘(F) × 시간(Δt)',
                        question: `물체에 <b>${f}N</b>의 힘을 <b>${dt}초</b> 동안 작용했습니다. 물체가 받은 충격량의 크기는 몇 N·s일까요?`,
                        unit: 'N·s',
                        answer: `${impulse} N·s (${f} × ${dt} = ${impulse})`
                    };
                }
                const fClean = m * pick([2, 3, 4, 5]);
                const dv = (fClean * dt) / m;
                return {
                    cat: '고등 물리 · 운동량 변화',
                    badgeClass: 'cat-physics',
                    formula: 'F·Δt = m·Δv  (충격량 = 운동량 변화량)',
                    question: `정지해 있던 질량 <b>${m}kg</b> 물체에 <b>${fClean}N</b>의 힘을 <b>${dt}초</b> 동안 주었습니다. 나중 속력은 몇 m/s일까요?`,
                    unit: 'm/s',
                    answer: `${dv} m/s ((${fClean}×${dt}) ÷ ${m} = ${dv})`
                };
            },
            // 탄성 퍼텐셜 에너지 E = 1/2 * k * x^2
            () => {
                const k = pick([20, 40, 50, 100, 200]);
                const xCm = pick([10, 20, 30]);
                const xM = xCm / 100;
                const e = Math.round(0.5 * k * xM * xM * 100) / 100;
                return {
                    cat: '고등 물리 · 탄성 에너지',
                    badgeClass: 'cat-physics',
                    formula: 'E = ½kx²  (x는 m 단위로 변환!)',
                    question: `용수철 상수가 <b>k = ${k} N/m</b>인 용수철을 <b>${xCm}cm(${xM}m)</b>만큼 당겼을 때 저장된 탄성 퍼텐셜 에너지는 몇 J일까요?`,
                    unit: 'J',
                    answer: `${e} J (½ × ${k} × ${xM}² = ${e})`
                };
            },
            // 주기 & 진동수
            () => {
                const T = pick([0.2, 0.25, 0.5, 0.1, 0.05]);
                const f = Math.round(1 / T);
                return {
                    cat: '고등 물리 · 진동수와 주기',
                    badgeClass: 'cat-physics',
                    formula: '진동수(f) = 1 ÷ 주기(T)  |  단위: Hz',
                    question: `어떤 파동이 1회 진동하는 데 걸리는 시간(주기)이 <b>${T}초</b>입니다. 이 파동의 진동수는 몇 Hz일까요?`,
                    unit: 'Hz',
                    answer: `${f} Hz (1 ÷ ${T} = ${f})`
                };
            },
            // 1. 역학적 에너지 보존 v = sqrt(2gh)
            () => {
                const pair = pick([
                    { h: 1.8, v: 6 },
                    { h: 3.2, v: 8 },
                    { h: 5, v: 10 },
                    { h: 7.2, v: 12 },
                    { h: 20, v: 20 },
                    { h: 45, v: 30 },
                    { h: 80, v: 40 }
                ]);
                return {
                    cat: '고등 물리 · 역학적 에너지 보존',
                    badgeClass: 'cat-physics',
                    given: '중력가속도 g ≈ 10 m/s²',
                    formula: 'mgh = ½mv²  →  v = √(2gh)  (g ≈ 10)',
                    question: `높이 <b>${pair.h}m</b>인 레일에서 공이 가만히 굴러 내려옵니다. 마찰이 없을 때 바닥에서의 속력은 몇 m/s일까요?`,
                    unit: 'm/s',
                    answer: `${pair.v} m/s (√(2×10×${pair.h}) = √${pair.v * pair.v} = ${pair.v})`
                };
            },
            // 2. 연직 상방 최고점 높이 H = v0^2 / (2g)
            () => {
                const v0 = pick([10, 20, 30, 40]);
                const hMax = (v0 * v0) / 20;
                const tTop = v0 / 10;
                const askTime = Math.random() < 0.4;
                return {
                    cat: '고등 물리 · 연직 상방 운동',
                    badgeClass: 'cat-physics',
                    formula: '최고점 높이 H = v₀² ÷ 20  |  걸린 시간 t = v₀ ÷ 10',
                    question: `공을 똑바로 위로 <b>${v0}m/s</b> 속력으로 던져 올렸습니다. <b>${askTime ? '최고점에 도달하는 시간은' : '올라가는 최고 높이는'}</b> 얼마일까요? (g ≈ 10)`,
                    unit: askTime ? '초' : 'm',
                    answer: askTime ? `${tTop}초 (${v0} ÷ 10 = ${tTop})` : `${hMax} m (${v0}² ÷ 20 = ${hMax})`
                };
            },
            // 3. 등가속도 속도-변위 식 v^2 - v0^2 = 2as
            () => {
                const pair = pick([
                    { v0: 0, a: 2, s: 9, v: 6 },
                    { v0: 0, a: 2, s: 16, v: 8 },
                    { v0: 0, a: 4, s: 18, v: 12 },
                    { v0: 6, a: 2, s: 16, v: 10 },
                    { v0: 4, a: 3, s: 14, v: 10 }
                ]);
                return {
                    cat: '고등 물리 · 속도–변위 공식',
                    badgeClass: 'cat-physics',
                    formula: 'v² - v₀² = 2as',
                    question: `처음 속력 <b>${pair.v0}m/s</b>인 물체가 가속도 <b>${pair.a}m/s²</b>로 <b>${pair.s}m</b> 이동했습니다. 나중 속력 v는 몇 m/s일까요?`,
                    unit: 'm/s',
                    answer: `${pair.v} m/s (v² = ${pair.v0}² + 2×${pair.a}×${pair.s} = ${pair.v * pair.v})`
                };
            },
            // 4. 열역학 제1법칙 Q = dU + W
            () => {
                const q = pick([50, 80, 100, 120, 150, 200]);
                const w = pick([20, 30, 40, 50, 60].filter(v => v < q)); // ΔU > 0 ("증가량")
                const du = q - w;
                return {
                    cat: '고등 물리 · 열역학 제1법칙',
                    badgeClass: 'cat-physics',
                    formula: 'Q = ΔU + W  (흡수 열량 = 내부 에너지 변화 + 한 일)',
                    question: `기체가 외부에서 열량 <b>${q}J</b>을 흡수하고, 외부에 <b>${w}J</b>의 일을 했습니다. 기체의 내부 에너지 증가량(ΔU)은 몇 J일까요?`,
                    unit: 'J',
                    answer: `${du} J (${q} - ${w} = ${du})`
                };
            }
        ],
        electric: [
            // 쿨롱 법칙 비율
            () => {
                const q1 = pick([2, 3]);
                const q2 = pick([2, 3]);
                const r = pick([2, 3]);
                const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
                const num = q1 * q2, den = r * r;
                const g = gcd(num, den);
                const ans = (den / g === 1) ? `${num / g}배` : `${num / g}/${den / g}배`;
                return {
                    cat: '고등 물리 · 쿨롱 법칙 비율',
                    badgeClass: 'cat-electric',
                    formula: 'F = k·(q₁q₂) ÷ r²',
                    question: `두 전하의 크기가 각각 <b>${q1}배</b>, <b>${q2}배</b>가 되고 거리가 <b>${r}배</b>가 되었습니다. 전기력은 처음의 몇 배일까요?`,
                    unit: '배',
                    answer: `${ans} ((${q1}×${q2}) ÷ ${r}² = ${ans})`
                };
            },
            // 축전기 Q = CV, U = 1/2 CV^2
            () => {
                const C = pick([2, 4, 6, 8]);
                const V = pick([3, 4, 5, 10]);
                if (Math.random() < 0.5) {
                    return {
                        cat: '고등 물리 · 축전기 전기량',
                        badgeClass: 'cat-electric',
                        formula: 'Q = C × V  (전기량 = 전기용량 × 전압)',
                        question: `전기용량이 <b>${C}μF</b>인 축전기에 <b>${V}V</b>의 전압을 걸어 주었습니다. 저장된 전기량 Q는 몇 μC일까요?`,
                        unit: 'μC',
                        answer: `${C * V} μC (${C} × ${V} = ${C * V})`
                    };
                }
                const U = (C * V * V) / 2;
                return {
                    cat: '고등 물리 · 축전기 에너지',
                    badgeClass: 'cat-electric',
                    formula: 'U = ½ × C × V²',
                    question: `전기용량이 <b>${C}μF</b>인 축전기에 <b>${V}V</b>의 전압이 걸려 있습니다. 저장된 전기 에너지는 몇 μJ일까요?`,
                    unit: 'μJ',
                    answer: `${U} μJ (½ × ${C} × ${V}² = ${U})`
                };
            },
            // 변압기 전압·감은 수 비례
            () => {
                const n1 = pick([100, 200, 300, 500]);
                const ratio = pick([2, 3, 4, 5]);
                const n2 = n1 * ratio;
                const v1 = pick([10, 20, 50, 100]);
                const v2 = v1 * ratio;
                return {
                    cat: '고등 물리 · 변압기 원리',
                    badgeClass: 'cat-electric',
                    formula: 'V₁ : V₂ = N₁ : N₂  (감은 수에 비례)',
                    question: `1차 코일 감은 수가 <b>${n1}회</b>, 2차 코일이 <b>${n2}회</b>인 변압기가 있습니다. 1차 코일에 <b>${v1}V</b>를 걸면 2차 코일 전압은 몇 V일까요?`,
                    unit: 'V',
                    answer: `${v2} V (${v1} × (${n2} ÷ ${n1}) = ${v2})`
                };
            },
            // 광자 에너지 비례 E = hf
            () => {
                const fRatio = pick([2, 3, 4, 5]);
                const e1 = pick([2, 3, 4, 5]);
                return {
                    cat: '고등 물리 · 광자 에너지',
                    badgeClass: 'cat-electric',
                    formula: 'E = h·f  (빛 에너지는 진동수에 비례)',
                    question: `어떤 빛 A의 광자 에너지가 <b>${e1}eV</b>입니다. 진동수가 A의 <b>${fRatio}배</b>인 빛 B의 광자 에너지는 몇 eV일까요?`,
                    unit: 'eV',
                    answer: `${e1 * fRatio} eV (${e1} × ${fRatio} = ${e1 * fRatio})`
                };
            }
        ],
        earthchem: [
            // 몰농도 M = n / V
            () => {
                const v = pick([0.5, 1, 2, 4]);
                const m = pick([0.5, 1, 1.5, 2, 3]);
                const n = v * m;
                return {
                    cat: '고등 화학 · 몰농도 (M)',
                    badgeClass: 'cat-earthchem',
                    formula: '몰농도(M) = 용질의 몰수(n) ÷ 용액의 부피(L)',
                    question: `용질 <b>${n}몰(mol)</b>을 녹여 전체 부피가 <b>${v}L</b>인 수용액을 만들었습니다. 이 용액의 몰농도는 몇 M일까요?`,
                    unit: 'M',
                    answer: `${m} M (${n} ÷ ${v} = ${m})`
                };
            },
            // pH와 [H+] 농도 비
            () => {
                const pH1 = pick([1, 2, 3, 4]);
                const diff = pick([1, 2, 3, 4]);
                const pH2 = pH1 + diff;
                const ratio = Math.pow(10, diff);
                return {
                    cat: '고등 화학 · pH와 수소 이온',
                    badgeClass: 'cat-earthchem',
                    formula: 'pH = -log[H⁺]  (pH 1 차이 = 농도 10배)',
                    question: `<b>pH ${pH1}</b>인 수용액은 <b>pH ${pH2}</b>인 수용액보다 수소 이온 농도([H⁺])가 몇 배 더 높을까요?`,
                    unit: '배',
                    answer: `${ratio.toLocaleString()}배 (10^${diff} = ${ratio.toLocaleString()})`
                };
            },
            // 방사성 동위원소 반감기
            () => {
                const halfLives = pick([1, 2, 3, 4]);
                const mult = Math.pow(2, halfLives);
                const remain = pick([5, 10, 15, 20]);
                const initial = remain * mult;
                const period = pick([10, 20, 50, 100]);
                const elapsed = period * halfLives;
                return {
                    cat: '고등 지구 · 방사성 반감기',
                    badgeClass: 'cat-earthchem',
                    formula: '남은 양 = 처음 양 × (½)^(경과 시간 ÷ 반감기)',
                    question: `반감기가 <b>${period}년</b>인 방사성 원소가 처음 <b>${initial}g</b> 있었습니다. <b>${elapsed}년</b>이 지나면 몇 g이 남을까요?`,
                    unit: 'g',
                    answer: `${remain} g (반감기 ${halfLives}회: ${initial} ÷ ${mult} = ${remain})`
                };
            },
            // 케플러 제3법칙 T^2 = a^3
            () => {
                const pair = pick([
                    { a: 4, T: 8 },
                    { a: 9, T: 27 },
                    { a: 16, T: 64 },
                    { a: 25, T: 125 }
                ]);
                const askDistance = Math.random() < 0.5;
                return {
                    cat: '고등 지구 · 케플러 제3법칙',
                    badgeClass: 'cat-earthchem',
                    formula: 'T² = a³  (T: 공전 주기[년], a: 평균 거리[AU])',
                    question: askDistance
                        ? `태양을 도는 어떤 천체의 공전 주기가 <b>${pair.T}년</b>입니다. 케플러 제3법칙으로 구한 태양까지의 평균 거리 a는 몇 AU일까요?`
                        : `태양을 도는 어떤 천체의 평균 거리가 <b>${pair.a} AU</b>입니다. 케플러 제3법칙으로 구한 공전 주기 T는 몇 년일까요?`,
                    unit: askDistance ? 'AU' : '년',
                    answer: `${askDistance ? `${pair.a} AU` : `${pair.T}년`} (${pair.a}³ = ${Math.pow(pair.a, 3)} = ${pair.T}²)`
                };
            },
            // 5. 화학 몰수 계산 n = m / M
            () => {
                const sub = pick([
                    { name: '물(H₂O)', mw: 18 },
                    { name: '산소(O₂)', mw: 32 },
                    { name: '이산화탄소(CO₂)', mw: 44 },
                    { name: '메테인(CH₄)', mw: 16 }
                ]);
                const mol = pick([2, 3, 4, 5]);
                const mass = sub.mw * mol;
                return {
                    cat: '고등 화학 · 몰수 계산',
                    badgeClass: 'cat-earthchem',
                    formula: '몰수(mol) = 질량(g) ÷ 분자량(g/mol)',
                    question: `분자량이 <b>${sub.mw}</b>인 <b>${sub.name} ${mass}g</b>은 몇 몰(mol)일까요?`,
                    unit: 'mol',
                    answer: `${mol} mol (${mass} ÷ ${sub.mw} = ${mol})`
                };
            },
            // 6. 중화 반응 nMV = n'M'V'
            () => {
                const m1 = pick([0.1, 0.2, 0.3, 0.4]);
                const ratio = pick([1, 2, 3]);
                const v1 = pick([10, 20, 30, 40]);
                const m2 = Number((m1 * 2).toFixed(1));
                const v2 = (m1 * v1 * ratio) / m2;
                return {
                    cat: '고등 화학 · 중화 반응',
                    badgeClass: 'cat-earthchem',
                    formula: 'n·M·V = n\'·M\'·V\'  (산과 염기 H⁺·OH⁻ 몰수 같음)',
                    question: `<b>${m1}M</b> 묽은 염산(HCl) <b>${v1 * ratio}mL</b>를 완전히 중화시키려면 <b>${m2}M</b> 수산화나트륨(NaOH)이 몇 mL 필요할까요?`,
                    unit: 'mL',
                    answer: `${v2} mL ((${m1}×${v1 * ratio}) ÷ ${m2} = ${v2})`
                };
            },
            // 7. 이상기체 상태방정식 비율 PV/T = 일정
            () => {
                const p1 = pick([1, 2]);
                const v1 = pick([12, 24, 36]);
                const tMult = pick([2, 3]);
                const pMult = pick([2, 3, 4].filter(v => v !== tMult)); // 같으면 부피가 그대로라 제외
                const p2 = p1 * pMult;
                const v2 = (v1 * tMult) / pMult;
                return {
                    cat: '고등 화학 · 이상기체 비율',
                    badgeClass: 'cat-earthchem',
                    formula: 'P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂  (절대온도 T 기준)',
                    question: `기체의 압력이 <b>${p1}기압 → ${p2}기압</b>, 절대온도(K)가 <b>${tMult}배</b>가 되었습니다. 처음 부피가 <b>${v1}L</b>였다면 나중 부피는 몇 L일까요?`,
                    unit: 'L',
                    answer: `${v2} L (${v1} × ${tMult} ÷ ${pMult} = ${v2})`
                };
            },
            // 8. 허블 법칙 v = H * d
            () => {
                const H = 70;
                const d = pick([10, 20, 30, 40, 50]);
                const v = H * d;
                return {
                    cat: '고등 지구 · 허블 법칙',
                    badgeClass: 'cat-earthchem',
                    formula: 'v = H × d  (H = 70 km/s/Mpc)',
                    question: `우리 은하에서 거리가 <b>${d} Mpc</b> 떨어진 외부 은하의 후퇴 속도 v는 몇 km/s일까요? (허블 상수 H = 70)`,
                    unit: 'km/s',
                    answer: `${v.toLocaleString()} km/s (70 × ${d} = ${v})`
                };
            },
            // 9. 별의 거리와 겉보기 등급 (10배 거리 → +5등급)
            () => {
                const absM = pick([-2, 0, 1, 2, 3]);
                const factor = pick([1, 2]); // 10^factor * 10pc
                const dist = 10 * Math.pow(10, factor);
                const appM = absM + 5 * factor;
                return {
                    cat: '고등 지구 · 별의 등급과 거리',
                    badgeClass: 'cat-earthchem',
                    formula: '거리가 10배 멀어질 때마다 겉보기 등급 +5  (기준: 10pc)',
                    question: `절대등급(10pc 거리)이 <b>${absM}등급</b>인 별이 <b>${dist}pc</b> 떨어져 있다면, 지구에서 보이는 겉보기 등급은 몇 등급일까요?`,
                    unit: '등급',
                    answer: `${appM}등급 (${absM} + 5×${factor} = ${appM})`
                };
            },
            // 10. 하디-바인베르크 평형
            () => {
                const pair = pick([
                    { q2: 0.01, q: 0.1, p: 0.9, het: 0.18 },
                    { q2: 0.04, q: 0.2, p: 0.8, het: 0.32 },
                    { q2: 0.09, q: 0.3, p: 0.7, het: 0.42 },
                    { q2: 0.16, q: 0.4, p: 0.6, het: 0.48 },
                    { q2: 0.25, q: 0.5, p: 0.5, het: 0.50 }
                ]);
                return {
                    cat: '고등 생명 · 하디–바인베르크',
                    badgeClass: 'cat-earthchem',
                    formula: 'p + q = 1  |  p²(AA) + 2pq(Aa) + q²(aa) = 1',
                    question: `하디–바인베르크 평형 집단에서 열성(aa) 비율이 <b>${pair.q2} (${Math.round(pair.q2 * 100)}%)</b>일 때, 이형접합(Aa)의 비율(2pq)은 얼마일까요?`,
                    unit: '',
                    answer: `${pair.het} (${Math.round(pair.het * 100)}%) (q=${pair.q}, p=${pair.p}, 2pq=${pair.het})`
                };
            }
        ],
        mathformula: [
            // 시그마 제곱합 Σk^2
            () => {
                const n = pick([4, 5, 6, 7, 8]);
                const ans = (n * (n + 1) * (2 * n + 1)) / 6;
                return {
                    cat: '고등 수학 · 시그마 제곱합(Σk²)',
                    badgeClass: 'cat-math',
                    formula: '1² + 2² + … + n² = n(n+1)(2n+1) ÷ 6',
                    question: `<b>1² + 2² + 3² + … + ${n}²</b> 의 합을 공식을 이용해 구해 보세요!`,
                    unit: '',
                    answer: `${ans} (${n}×${n + 1}×${2 * n + 1} ÷ 6 = ${ans})`
                };
            },
            // 로그 계산 log_a b
            () => {
                const sets = [
                    { q: 'log₂ 8 + log₃ 9', a: 5, exp: '3 + 2 = 5' },
                    { q: 'log₂ 16 + log₅ 25', a: 6, exp: '4 + 2 = 6' },
                    { q: 'log₂ 32 - log₂ 4', a: 3, exp: '5 - 2 = 3' },
                    { q: 'log₃ 27 + log₂ 4', a: 5, exp: '3 + 2 = 5' },
                    { q: 'log₂ 64 - log₃ 9', a: 4, exp: '6 - 2 = 4' },
                    { q: 'log₁₀ 1000 + log₂ 8', a: 6, exp: '3 + 3 = 6' }
                ];
                const s = pick(sets);
                return {
                    cat: '고등 수학 · 로그(log) 계산',
                    badgeClass: 'cat-math',
                    formula: 'logₐ aⁿ = n  (밑을 몇 제곱해야 진수가 되는지)',
                    question: `다음 로그 식의 값을 구해 보세요: <b>${s.q}</b>`,
                    unit: '',
                    answer: `${s.a} (${s.exp})`
                };
            },
            // 순열 & 조합 nPr / nCr
            () => {
                const isComb = Math.random() < 0.55;
                if (isComb) {
                    const n = pick([5, 6, 7, 8]);
                    const r = pick([2, 3]);
                    const ans = fact(n) / (fact(r) * fact(n - r));
                    return {
                        cat: '고등 수학 · 조합 (nCr)',
                        badgeClass: 'cat-math',
                        formula: 'nCr = n! ÷ (r! × (n-r)!)  (순서 상관없이 뽑기)',
                        question: `서로 다른 <b>${n}명</b> 중 대표 <b>${r}명</b>을 뽑는 경우의 수(<sub>${n}</sub>C<sub>${r}</sub>)는 몇 가지일까요?`,
                        unit: '가지',
                        answer: `${ans}가지 (${n}C${r} = ${ans})`
                    };
                }
                const n = pick([4, 5, 6]);
                const r = pick([2, 3]);
                const ans = fact(n) / fact(n - r);
                return {
                    cat: '고등 수학 · 순열 (nPr)',
                    badgeClass: 'cat-math',
                    formula: 'nPr = n × (n-1) × …  (순서 있게 r개 나열)',
                    question: `서로 다른 <b>${n}개</b>의 숫자 중 <b>${r}개</b>를 골라 순서대로 줄 세우는 경우의 수(<sub>${n}</sub>P<sub>${r}</sub>)는?`,
                    unit: '가지',
                    answer: `${ans}가지 (${n}P${r} = ${ans})`
                };
            },
            // 이차방정식 근과 계수의 관계
            () => {
                const r1 = pick([1, 2, 3, 4]);
                const r2 = pick([2, 3, 4, 5, 6]);
                const sum = r1 + r2;
                const prod = r1 * r2;
                const sqSum = sum * sum - 2 * prod;
                return {
                    cat: '고등 수학 · 근과 계수 관계',
                    badgeClass: 'cat-math',
                    formula: 'α+β = -b/a, αβ = c/a  |  α²+β² = (α+β)² - 2αβ',
                    question: `이차방정식 <b>x² - ${sum}x + ${prod} = 0</b> 의 두 근을 α, β라 할 때, <b>α² + β²</b> 의 값은?`,
                    unit: '',
                    answer: `${sqSum} (${sum}² - 2×${prod} = ${sqSum})`
                };
            },
            // 다항함수 미분 f'(k)
            () => {
                const a = pick([1, 2]);
                const b = pick([2, 3, 4]);
                const c = pick([1, 2, 3, 5]);
                const k = pick([1, 2, 3]);
                const ans = 3 * a * k * k + 2 * b * k + c;
                const aStr = a === 1 ? 'x³' : `${a}x³`;
                return {
                    cat: '고등 미적분 · 다항함수 미분',
                    badgeClass: 'cat-math',
                    formula: '(xⁿ)\' = n·xⁿ⁻¹',
                    question: `함수 <b>f(x) = ${aStr} + ${b}x² + ${c}x</b> 일 때, 미분계수 <b>f'(${k})</b> 의 값은?`,
                    unit: '',
                    answer: `${ans} (f'(x)=${3 * a}x²+${2 * b}x+${c}, f'(${k})=${ans})`
                };
            },
            // 다항함수 정적분
            () => {
                const mode = pick(['sq', 'lin']);
                if (mode === 'sq') {
                    const a = pick([1, 2, 3]);
                    const ans = a * a * a;
                    return {
                        cat: '고등 미적분 · 정적분',
                        badgeClass: 'cat-math',
                        formula: '∫ xⁿ dx = xⁿ⁺¹ ÷ (n+1)  (위끝 - 아래끝)',
                        question: `정적분 <b>∫<sub>0</sub><sup>${a}</sup> 3x² dx</b> 의 값을 구해 보세요!`,
                        unit: '',
                        answer: `${ans} ([x³]₀^${a} = ${a}³ = ${ans})`
                    };
                }
                const a = pick([2, 3, 4, 5]);
                const ans = a * a;
                return {
                    cat: '고등 미적분 · 정적분',
                    badgeClass: 'cat-math',
                    formula: '∫ xⁿ dx = xⁿ⁺¹ ÷ (n+1)  (위끝 - 아래끝)',
                    question: `정적분 <b>∫<sub>0</sub><sup>${a}</sup> 2x dx</b> 의 값을 구해 보세요!`,
                    unit: '',
                    answer: `${ans} ([x²]₀^${a} = ${a}² = ${ans})`
                };
            },
            // 11. 등비수열의 합
            () => {
                const r = pick([2, 3]);
                const n = r === 2 ? pick([4, 5, 6]) : pick([3, 4]);
                const ans = (Math.pow(r, n) - 1) / (r - 1);
                const seq = Array.from({ length: n }, (_, i) => Math.pow(r, i)).join(' + ');
                return {
                    cat: '고등 수학 · 등비수열의 합',
                    badgeClass: 'cat-math',
                    formula: 'Sₙ = a(rⁿ - 1) ÷ (r - 1)',
                    question: `등비수열의 합 <b>${seq}</b> 을 공식으로 계산해 보세요!`,
                    unit: '',
                    answer: `${ans} ((${r}^${n} - 1) ÷ (${r} - 1) = ${ans})`
                };
            },
            // 12. 삼각함수 특수각
            () => {
                const q = pick([
                    { expr: '2·sin30° + tan45°', ans: '2', exp: '2×½ + 1 = 2' },
                    { expr: '4·cos60° + 3·tan45°', ans: '5', exp: '4×½ + 3 = 5' },
                    { expr: 'sin²30° + cos²30° + 2', ans: '3', exp: '1 + 2 = 3' },
                    { expr: '8·sin30° - tan45°', ans: '3', exp: '8×½ - 1 = 3' },
                    { expr: '2·cos60° + 5·tan45°', ans: '6', exp: '2×½ + 5 = 6' },
                    { expr: '6·sin30° + 2·cos60°', ans: '4', exp: '3 + 1 = 4' }
                ]);
                return {
                    cat: '고등 수학 · 삼각함수 특수각',
                    badgeClass: 'cat-math',
                    formula: 'sin30°=½, cos60°=½, tan45°=1, sin²θ+cos²θ=1',
                    question: `다음 식의 값을 구해 보세요: <b>${q.expr}</b>`,
                    unit: '',
                    answer: `${q.ans} (${q.exp})`
                };
            },
            // 13. 이차방정식 판별식 D = b^2 - 4ac
            () => {
                const a = pick([1, 2]);
                const b = pick([2, 4, 6]);
                const c = pick([1, 2, 3, 5, 6]);
                const D = b * b - 4 * a * c;
                const kind = D > 0 ? '서로 다른 두 실근' : (D === 0 ? '중근(1개)' : '서로 다른 두 허근');
                const aStr = a === 1 ? 'x²' : `${a}x²`;
                return {
                    cat: '고등 수학 · 이차방정식 판별식',
                    badgeClass: 'cat-math',
                    formula: 'D = b² - 4ac  (D>0: 실근 2개, D=0: 중근, D<0: 허근)',
                    question: `이차방정식 <b>${aStr} + ${b}x + ${c} = 0</b> 의 판별식 D 값과 근의 종류를 쓰세요!`,
                    unit: '',
                    answer: `D = ${D}, ${kind}`
                };
            },
            // 14. 두 점 사이의 거리
            () => {
                const tr = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
                const [dx, dy, dist] = tr;
                const x1 = pick([0, 1, 2]);
                const y1 = pick([0, 1, 2]);
                return {
                    cat: '고등 수학 · 두 점 사이 거리',
                    badgeClass: 'cat-math',
                    formula: 'd = √((x₂ - x₁)² + (y₂ - y₁)²)',
                    question: `좌표평면 위의 두 점 <b>A(${x1}, ${y1})</b>, <b>B(${x1 + dx}, ${y1 + dy})</b> 사이의 거리는?`,
                    unit: '',
                    answer: `${dist} (√(${dx}² + ${dy}²) = √${dist * dist} = ${dist})`
                };
            },
            // 15. 벡터의 내적
            () => {
                const x1 = pick([1, 2, 3, 4]);
                const y1 = pick([1, 2, 3, 4]);
                const x2 = pick([1, 2, 3, 5]);
                const y2 = pick([-2, -1, 1, 2, 3]);
                const dot = x1 * x2 + y1 * y2;
                return {
                    cat: '고등 기하 · 벡터의 내적',
                    badgeClass: 'cat-math',
                    formula: 'a · b = x₁x₂ + y₁y₂',
                    question: `두 벡터 <b>a = (${x1}, ${y1})</b>, <b>b = (${x2}, ${y2})</b> 의 내적 <b>a · b</b> 의 값은?`,
                    unit: '',
                    answer: `${dot} (${x1}×${x2} + ${y1}×(${y2}) = ${dot})`
                };
            },
            // 16. 함수의 극한 (인수분해형)
            () => {
                const a = pick([1, 2, 3, 4, 5]);
                const ans = 2 * a;
                return {
                    cat: '고등 미적분 · 함수의 극한',
                    badgeClass: 'cat-math',
                    formula: 'x² - a² = (x - a)(x + a) 로 약분 후 대입',
                    question: `다음 극한값을 구해 보세요: <b>lim<sub>x→${a}</sub> (x² - ${a * a}) ÷ (x - ${a})</b>`,
                    unit: '',
                    answer: `${ans} (x + ${a} 에 x=${a} 대입 → ${ans})`
                };
            },
            // 17. 중복조합 nHr
            () => {
                const pair = pick([
                    { n: 2, r: 3, ans: 4 },
                    { n: 3, r: 2, ans: 6 },
                    { n: 3, r: 3, ans: 10 },
                    { n: 4, r: 2, ans: 10 },
                    { n: 3, r: 4, ans: 15 }
                ]);
                return {
                    cat: '고등 확통 · 중복조합 (nHr)',
                    badgeClass: 'cat-math',
                    formula: 'nHr = (n + r - 1) C r  (중복 허용·순서 무관)',
                    question: `서로 다른 과일 <b>${pair.n}종류</b> 중에서 중복을 허용해 총 <b>${pair.r}개</b>를 고르는 방법의 수(<sub>${pair.n}</sub>H<sub>${pair.r}</sub>)는?`,
                    unit: '가지',
                    answer: `${pair.ans}가지 (${pair.n + pair.r - 1}C${pair.r} = ${pair.ans})`
                };
            }
        ]
    };
})();
