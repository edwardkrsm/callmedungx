/* Quyển sổ biết ơn: trang giấy cong khi lật, kéo được bằng tay, mỗi ngày một hình khắc. */
(function () {
  'use strict';
  /* ---------- 30 hình, khung 240 x 170. i = nét, p = giấy, a b c = ba màu phụ ---------- */
  const o = (d, w) => `<path d="${d}" fill="none" stroke="var(--i)" stroke-width="${w || 3.2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const f = (c, d, n) => `<path d="${d}" fill="var(--${c})"${n ? '' : ' stroke="var(--i)" stroke-width="3.2" stroke-linejoin="round"'}/>`;
  const e = (c, x, y, r, q, n) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${q || r}" fill="${c ? `var(--${c})` : 'none'}"${n ? '' : ' stroke="var(--i)" stroke-width="3.2"'}/>`;
  const r = (c, x, y, w, h, q, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q || 0}" fill="var(--${c})" stroke="var(--i)" stroke-width="3.2"${t ? ` transform="${t}"` : ''}/>`;
  const tx = (s, x, y, z, c, t) => `<text x="${x}" y="${y}" font-family="Phudu,sans-serif" font-weight="800" font-size="${z}" text-anchor="middle" fill="var(--${c || 'i'})"${t ? ` transform="${t}"` : ''}>${s}</text>`;
  const ART = {
    cua: () => f('a', 'M84 152 L18 168 H176 L150 152Z', 1) + f('a', 'M84 18 H150 V152 H84Z') + f('c', 'M150 18 L198 32 V166 L150 152Z') + e('b', 188, 100, 4) + o('M8 152 H84 M198 152 H232') + o('M100 40 V64 M117 34 V74 M134 40 V64', 2.4),
    trang: () => e('a', 166, 62, 46) + e('p', 150, 50, 6, 6, 1) + e('p', 182, 76, 9, 9, 1) + e('p', 176, 42, 4, 4, 1) + f('b', 'M18 140 V116 Q20 108 36 106 L54 84 H102 L122 106 Q142 108 142 122 V140Z') + f('p', 'M60 91 H76 V106 H48Z M83 91 H99 L112 106 H83Z') + e('p', 50, 142, 12) + e('p', 112, 142, 12) + o('M4 156 H236 M150 134 H172 M150 122 H164', 2.6),
    ship: () => r('a', 24, 54, 56, 48, 4) + o('M24 72 H80') + f('b', 'M40 108 H98 Q108 108 112 122 H150 L168 74 H182 L196 134 Q180 116 160 134 H96 Q82 112 58 126Z') + o('M168 74 L160 54 H142') + e('p', 66, 142, 18) + e('p', 184, 142, 18) + e('i', 66, 142, 4, 4, 1) + e('i', 184, 142, 4, 4, 1) + o('M2 112 H18 M0 128 H26 M6 162 H234', 2.6),
    o: () => f('a', 'M26 92 A94 76 0 0 1 214 92 Q199 78 183 92 Q167 78 152 92 Q136 78 120 92 Q104 78 88 92 Q73 78 57 92 Q41 78 26 92Z') + o('M120 16 V8 M88 92 Q94 40 120 16 Q146 40 152 92 M120 92 V146 Q120 162 134 162 Q148 162 148 148') + o('M30 116 L24 134 M62 112 L54 136 M92 122 L86 140 M176 116 L170 134 M206 112 L198 138 M44 148 L40 160 M196 152 L192 164', 2.8),
    co: () => e('a', 178, 52, 28) + f('c', 'M116 158 Q112 84 78 34 Q138 74 134 158Z') + f('c', 'M94 158 Q88 104 40 82 Q104 90 112 158Z') + f('c', 'M136 158 Q136 104 188 88 Q150 112 154 158Z') + f('b', 'M76 158 Q66 128 36 122 Q80 122 92 158Z') + o('M12 158 H228 M170 158 V146 M184 158 V140 M198 158 V148'),
    ghe: () => f('a', 'M34 28 H46 V88 H96 V100 H92 V156 H82 V102 H46 V156 H34Z') + f('c', 'M206 28 H194 V88 H144 V100 H148 V156 H158 V102 H194 V156 H206Z') + o('M14 158 H226') + o('M106 48 Q120 36 134 48 M100 34 Q120 16 140 34', 2.8) + e('i', 120, 62, 4, 4, 1),
    tai: () => e('b', 78, 52, 26) + r('b', 78, 52, 20, 78, 10) + e('i', 66, 50, 6, 11, 1) + e('b', 162, 52, 26) + r('b', 142, 52, 20, 78, 10) + e('i', 174, 50, 6, 11, 1) + o('M36 30 Q20 52 36 76 M20 18 Q-2 52 20 88 M204 30 Q220 52 204 76 M220 18 Q242 52 220 88') + `<path d="M6 154 Q26 136 46 154 T86 154 T126 154 T166 154 T206 154 T240 150" fill="none" stroke="var(--a)" stroke-width="5" stroke-linecap="round"/>`,
    diem: () => r('b', 44, 14, 152, 140, 6, 'rotate(-4 120 84)') + tx('8.5', 120, 108, 82, 'x', 'rotate(-4 120 84)') + `<path d="M66 128 L170 121" stroke="var(--a)" stroke-width="6" stroke-linecap="round"/>` + f('a', 'M196 116 L204 134 L224 136 L209 149 L214 168 L196 158 L178 168 L183 149 L168 136 L188 134Z'),
    do: () => f('b', 'M120 40 Q94 22 62 32 V98 Q94 88 120 104 Q146 88 178 98 V32 Q146 22 120 40Z') + o('M120 40 V104 M76 50 Q92 46 106 54 M76 66 Q92 62 106 70 M134 54 Q148 46 164 50 M134 70 Q148 62 164 66', 2.6) + f('a', 'M22 110 H218 Q200 146 164 146 H76 Q40 146 22 110Z') + o('M194 66 L228 158') + o('M4 156 Q22 146 40 156 T76 156 T112 156 T148 156 T184 156 T220 156', 2.8),
    suon: () => e('b', 120, 122, 104, 34) + e('p', 120, 116, 78, 22) + [[78, 92, -16], [120, 84, 4], [160, 94, 18]].map(a => `<g transform="translate(${a[0]} ${a[1]}) rotate(${a[2]})">${e('b', -5, -38, 6)}${e('b', 5, -38, 6)}${r('b', -5, -36, 10, 26, 2)}${r('a', -16, -16, 32, 40, 12)}${o('M-6 -4 V10 M5 -2 V12', 2.4)}</g>`).join('') + o('M56 40 Q48 28 56 18 T56 -2 M186 40 Q178 28 186 18 T186 -2', 2.8),
    thung: () => f('a', 'M120 50 L208 74 L120 100 L32 74Z') + f('b', 'M32 74 L120 100 V166 L32 138Z') + f('c', 'M208 74 L120 100 V166 L208 138Z') + f('p', 'M66 60 L84 65 L172 90 L172 112 L154 117 V95Z') + tx('MẸ GỬI', 76, 128, 21, 'x', 'skewY(17) translate(0 -23)') + f('a', 'M120 34 Q106 14 94 24 Q86 36 120 48 Q154 36 146 24 Q134 14 120 34Z'),
    but: () => r('b', 26, 26, 128, 124, 4, 'rotate(-5 90 90)') + o('M46 60 L130 53 M48 80 L132 73 M50 100 L100 96', 2.8) + `<g transform="translate(118 116) rotate(-48)">${f('a', 'M22 -11 H112 V11 H22Z')}${f('p', 'M22 -11 L0 0 L22 11Z')}${f('i', 'M8 -4 L0 0 L8 4Z', 1)}${f('c', 'M112 -11 H126 Q132 0 126 11 H112Z')}${o('M34 0 H106', 2.2)}</g>` + `<path d="M50 118 Q62 108 72 118 T94 118 T116 116" fill="none" stroke="var(--a)" stroke-width="4" stroke-linecap="round"/>`,
    tay: () => f('b', 'M92 170 V96 Q78 84 68 70 Q64 58 76 60 L94 76 V34 Q94 24 102 24 Q110 24 110 34 V22 Q110 12 118 12 Q126 12 126 22 V32 Q126 24 134 24 Q142 24 142 34 V46 Q142 38 149 38 Q156 38 156 48 V98 Q156 116 148 124 V170Z') + o('M110 34 V64 M126 32 V64 M142 46 V68', 2.8) + [[32, 44], [30, 122], [204, 34], [212, 104]].map((a, i) => f('p', `M${a[0] - 22} ${a[1]} Q${a[0]} ${a[1] - 20} ${a[0] + 22} ${a[1]} Q${a[0]} ${a[1] + 20} ${a[0] - 22} ${a[1]}Z`) + e(i % 2 ? 'a' : 'c', a[0] + (a[0] < 120 ? 6 : -6), a[1], 7)).join(''),
    dong: () => e('b', 176, 56, 38) + o('M20 168 Q60 128 78 80 Q86 50 80 12 M70 104 Q104 86 146 96 M126 93 Q140 82 142 66 M80 60 Q100 50 108 28 M62 122 Q44 104 22 104 M82 40 Q66 34 58 18', 4.4) + f('a', 'M190 118 Q206 106 218 120 Q208 138 192 132Z') + o('M186 140 Q196 128 210 120', 2.4) + f('a', 'M146 96 Q160 88 170 100 Q160 114 148 108Z') + o('M150 150 Q168 142 184 152 T220 152', 2.8),
    ga: () => `<g transform="rotate(-34 120 90)">${e('b', 206, 80, 12)}${e('b', 206, 100, 12)}${r('b', 150, 82, 54, 16, 4)}${f('a', 'M34 90 Q34 40 88 40 Q132 42 160 78 Q166 90 160 102 Q132 138 88 140 Q34 140 34 90Z')}${o('M56 78 Q66 60 86 58 M60 104 Q66 98 70 104 M92 84 Q98 78 102 84 M96 112 Q102 106 108 112', 2.8)}</g>` + o('M28 38 L16 26 M44 24 L38 8 M190 130 L206 140 M176 146 L184 160', 3),
    le: () => f('c', 'M120 8 Q86 58 86 82 Q86 114 120 114 Q154 114 154 82 Q154 58 120 8Z') + `<path d="M102 82 Q102 98 116 101" fill="none" stroke="var(--p)" stroke-width="5" stroke-linecap="round"/>` + e('', 120, 142, 34, 8) + e('', 120, 142, 70, 16) + e('', 120, 142, 108, 25),
    den: () => e('a', 120, 62, 58, 58, 1) + f('b', 'M120 14 Q96 48 100 68 Q104 86 120 86 Q136 86 140 68 Q144 48 120 14Z') + f('p', 'M120 48 Q110 64 112 74 Q114 82 120 82 Q126 82 128 74 Q130 64 120 48Z') + o('M120 86 V98') + r('c', 98, 98, 44, 56, 5) + o('M98 112 Q106 124 112 112') + f('b', 'M62 154 H178 Q170 168 150 168 H90 Q70 168 62 154Z') + o('M40 62 H52 M188 62 H200 M60 16 L68 24 M180 16 L172 24'),
    mong: () => [[34, 66], [72, 38], [110, 30], [148, 44]].map((a, i) => f('b', `M${a[0]} 170 V${a[1] + 17} A17 17 0 0 1 ${a[0] + 34} ${a[1] + 17} V170`) + r(i % 2 ? 'c' : 'a', a[0] + 7, a[1] + 6, 20, 30, 10)).join('') + `<g transform="translate(208 84) rotate(14)">${r('a', -18, 20, 36, 42, 6)}${r('i', -9, -30, 18, 50, 4)}${o('M-10 34 H4', 2.4)}</g>`,
    chuyen: () => f('a', 'M18 22 H138 V92 H74 L48 118 V92 H18Z') + f('b', 'M96 66 H222 V132 H196 V158 L168 132 H96Z') + o('M36 44 H118 M36 60 H82', 3.4) + e('i', 134, 99, 5, 5, 1) + e('i', 158, 99, 5, 5, 1) + e('i', 182, 99, 5, 5, 1),
    gio: () => e('a', 74, 34, 22) + e('a', 166, 34, 22) + o('M78 146 L62 164 M162 146 L178 164', 5) + e('b', 120, 92, 64) + o('M120 92 V52 M120 92 L148 106', 5) + e('i', 120, 92, 6, 6, 1) + o('M120 36 V42 M120 142 V148 M64 92 H70 M170 92 H176', 3) + o('M24 78 L8 70 M20 100 H2 M216 78 L232 70 M220 100 H238', 3),
    loa: () => f('a', 'M58 66 L160 22 V134 L58 98Z') + f('b', 'M30 66 H58 V98 H30 Q20 82 30 66Z') + f('c', 'M70 102 L96 110 L104 152 H82Z') + e('p', 160, 78, 13, 56) + o('M190 50 L218 34 M196 78 H230 M190 106 L218 122', 4),
    ao: () => o('M120 34 V26 Q120 14 130 14 Q140 14 138 24 M120 34 L70 56 M120 34 L170 56') + f('c', 'M88 44 Q120 70 152 44 L194 62 L212 104 L182 114 L174 98 V162 H66 V98 L58 114 L28 104 L46 62Z') + tx('?', 120, 136, 58, 'a'),
    rao: () => [18, 66, 114, 162].map((x, i) => f(i === 2 ? 'a' : 'b', `M${x} 160 V54 L${x + 17} 34 L${x + 34} 54 V160Z`)).join('') + f('c', 'M6 76 H220 V90 H6Z') + f('c', 'M6 122 H220 V136 H6Z') + e('i', 35, 60, 4, 4, 1) + e('i', 83, 106, 4, 4, 1) + e('i', 179, 60, 4, 4, 1) + o('M214 160 Q210 122 218 98') + [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a} 218 88)">${e('a', 218, 76, 7, 10)}</g>`).join('') + e('b', 218, 88, 6),
    nhac: () => f('b', 'M22 0 L-10 170 H70Z', 1) + f('c', 'M206 0 L160 170 H250Z', 1) + `<g transform="rotate(-9 120 92)">${f('a', 'M30 50 H210 V78 A14 14 0 0 0 210 106 V134 H30 V106 A14 14 0 0 0 30 78Z')}${o('M160 58 V126', 2.6)}${tx('CONCERT', 94, 104, 30, 't')}${tx('01', 185, 104, 26, 't')}</g>`,
    ban: () => r('c', 34, 10, 172, 150, 8) + e('a', 120, 85, 20) + e('', 120, 85, 40) + e('', 120, 85, 62) + e('b', 160, 85, 8) + e('b', 92, 57, 7) + e('a', 74, 126, 9) + e('p', 164, 42, 9) + e('p', 118, 147, 6) + `<g transform="rotate(14 208 142)">${r('b', 188, 122, 38, 38, 6)}${e('i', 199, 133, 3.4, 3.4, 1)}${e('i', 207, 141, 3.4, 3.4, 1)}${e('i', 215, 149, 3.4, 3.4, 1)}</g>`,
    mic: () => `<g transform="rotate(24 120 90)">${r('c', 104, 78, 32, 88, 8)}${r('b', 84, 6, 72, 76, 34)}${o('M86 34 H154 M84 52 H156 M106 8 V80 M134 8 V80', 2.4)}${r('a', 92, 72, 56, 16, 5)}</g>` + tx('HA', 34, 62, 30, 'a', 'rotate(-14 34 62)') + tx('HA', 42, 108, 24, 'i', 'rotate(8 42 108)') + tx('HA', 206, 112, 24, 'i', 'rotate(12 206 112)'),
    may: () => r('c', 32, 14, 84, 146, 14) + r('p', 42, 24, 26, 34, 8) + e('i', 55, 34, 4, 4, 1) + e('i', 55, 48, 4, 4, 1) + o('M66 142 H82') + f('b', 'M132 100 H228 Q226 150 194 154 H166 Q134 150 132 100Z') + f('p', 'M138 100 Q146 70 180 70 Q214 70 222 100Z') + o('M158 88 L162 84 M176 84 L181 80 M196 90 L201 86', 2.6) + o('M166 56 Q158 44 166 34 M194 56 Q186 44 194 34', 2.8),
    nang: () => e('a', 92, 84, 42) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a} 92 84)">${o('M92 30 V14', 5)}</g>`).join('') + f('c', 'M186 24 L206 122 Q186 134 166 122Z') + o('M186 24 V12 M186 24 V126 M186 128 V150 Q186 162 198 162 Q208 162 208 152') + `<ellipse cx="178" cy="164" rx="30" ry="4" fill="var(--b)"/>`,
    nha: () => o('M104 72 L78 40 M112 72 L104 30 M120 72 L132 34 M126 72 L160 48', 2.2) + e('a', 74, 28, 17, 20) + e('b', 104, 18, 16, 19) + e('c', 136, 22, 17, 20) + e('a', 166, 38, 16, 19) + f('b', 'M70 104 L116 70 L162 104Z') + f('p', 'M80 104 H152 V148 H80Z') + r('a', 106, 118, 20, 30, 2) + o('M90 116 H100 V126 H90Z M134 116 H144 V126 H134Z', 2.6) + o('M8 140 Q20 130 32 140 T58 140 M178 128 Q190 118 202 128 T230 128 M14 164 H92 M130 164 H210', 2.8),
    song: () => e('a', 182, 40, 28) + f('c', 'M104 34 Q168 60 112 84 Q30 112 60 170 H190 Q120 128 172 92 Q212 62 132 34Z') + o('M120 48 Q150 62 124 78 M104 108 Q78 128 88 156 M134 104 Q112 128 132 158', 2.6) + e('b', 74, 110, 17, 11) + e('b', 178, 128, 20, 13) + e('b', 130, 122, 13, 9) + o('M6 34 H232 M8 62 Q28 44 46 62 M200 74 H232', 2.8)
  };
  const G = { sheet: 0, nghe: 0, ngoc: 0, son: 0, cham: 0, sage: 0, blush: 0 };
  const GR = 'sheet son nghe ngoc blush cham sage nghe sheet ngoc son sage cham blush nghe cham ngoc sheet son nghe sage sheet ngoc cham blush son sheet nghe sage ngoc'.split(' ');
  const svg = k => `<svg viewBox="0 0 240 170" aria-hidden="true">${ART[k] ? ART[k]() : ''}</svg>`;

  function init(root, data, h) {
    const N = 10, last = 31, days = data.days, reduce = h.reduce;
    const count = t => days.reduce((n, d) => n + [...(d.tag || '')].filter(c => c === t).length, 0), total = days.reduce((n, d) => n + d.items.filter(Boolean).length, 0);
    const line = t => h.esc(t.replace(/^Mình biết ơn /, ''));
    function face(n) {
      if (n === 'cover') return `<div class="pg cv"><p>Sổ<br>biết<br>ơn</p><span>30 ngày, ${total} điều<br>Hoàng Mạnh Dũng</span></div>`;
      if (n === 'blank') return '<div class="pg g-sheet bl"></div>';
      if (n === 0) return `<div class="pg g-sheet in"><h3>Trước khi lật</h3>${h.prose(data.intro)}</div>`;
      if (n === last) return `<div class="pg g-sheet ct"><h3>Đếm lại ${total} dòng</h3>${[['p', `dòng có mặt một người khác: mẹ, bạn bè, cô giáo, cả anh shipper. Đúng như bài tương tức ở ${h.ref('w', 9)}.`], ['m', `dòng là việc tự mình làm được. Hôm đầu ngồi trước Padlet, mình còn chẳng nghĩ ra nổi một điểm mạnh ${h.ref('w', 1)}.`], ['n', `dòng là chuyện rất nhỏ: ngủ nướng, tắm sớm, trời tạnh mưa. Mấy thứ này làm đầy chiếc cốc ở ${h.ref('w', 2)}.`]].map(a => `<div class="t-${a[0]}"><b>${count(a[0])}</b><i aria-hidden="true">${'<s></s>'.repeat(count(a[0]))}</i><p>${a[1]}</p></div>`).join('')}</div>`;
      const d = days[n - 1];
      return `<div class="pg day g-${GR[n - 1]} v${n % 3}"><header><h3><span>Ngày </span>${n}</h3>${d.date ? `<time>${h.esc(d.date)}</time>` : ''}</header><div class="art">${svg(d.pic)}</div><div class="tx"><p>Mình biết ơn</p><ul>${d.items.filter(Boolean).map(t => `<li>${line(t)}</li>`).join('')}</ul></div></div>`;
    }
    root.innerHTML = `<div class="bk-stage" id="bkStage"><div class="bk3 closed" id="bk3"><div class="board"></div><i class="stk l"></i><i class="stk r"></i><i class="rib"></i><div class="half l" id="bkL"></div><div class="half r" id="bkR"></div><div class="flies" id="bkF" aria-hidden="true"></div></div></div>
      <div class="bk-nav"><button type="button" id="bkPrev" aria-label="Lật về trước">←</button><p id="bkAt" aria-live="polite"></p><button type="button" id="bkNext" aria-label="Lật trang sau">→</button></div>
      <div class="thumbs" role="group" aria-label="Chọn ngày">${days.map((d, i) => `<button type="button" class="g-${GR[i]}" data-d="${i + 1}" aria-label="Ngày ${i + 1}">${svg(d.pic)}<b>${i + 1}</b></button>`).join('')}</div>`;
    const $ = q => root.querySelector(q), bk = $('#bk3'), Lh = $('#bkL'), Rh = $('#bkR'), F = $('#bkF'), stage = $('#bkStage');
    let single = matchMedia('(max-width:900px)').matches, s = -1, pw = 500, busy = 0, flies = [];
    const max = () => single ? last : 15, lf = k => k < 0 ? null : single ? null : 2 * k, rt = k => k < 0 ? 'cover' : single ? k : 2 * k + 1, bf = k => single ? 'blank' : 2 * k;
    const set = (el, n) => { el.innerHTML = n == null ? '' : face(n); };
    function size() {
      const vw = document.documentElement.clientWidth, vh = Math.max(innerHeight, 560); let ph;
      if (single) { pw = Math.floor(Math.min(vw - 44, 470) / N) * N; ph = Math.max(520, Math.min(pw * 1.55, 660)); }
      else { ph = Math.min(720, Math.max(530, vh * .8)); pw = Math.floor(Math.min(ph * .78, (vw - 150) / 2) / N) * N; }
      root.style.setProperty('--pw', pw + 'px'); root.style.setProperty('--ph', Math.round(ph) + 'px');
    }
    function label() {
      const a = s < 0 ? 'Bấm vào bìa để mở sổ' : single ? (s === 0 ? 'Trang đầu' : s === last ? 'Trang cuối' : `Ngày ${s} trên 30`) : s === 0 ? 'Ngày 1' : s === 15 ? 'Ngày 30' : `Ngày ${2 * s} và ${2 * s + 1}`; $('#bkAt').textContent = a;
      $('#bkPrev').disabled = s < 0; $('#bkNext').disabled = s >= max(); const on = single ? [s] : [2 * s, 2 * s + 1];
      root.querySelectorAll('.thumbs button').forEach(b => b.setAttribute('aria-pressed', s >= 0 && on.includes(+b.dataset.d)));
      const q = Math.max(0, s) / max(); bk.style.setProperty('--sl', (2 + q * 10).toFixed(1) + 'px'); bk.style.setProperty('--sr', (12 - q * 10).toFixed(1) + 'px');
    }
    function rest() { set(Lh, lf(s)); set(Rh, rt(s)); bk.classList.toggle('closed', s < 0); label(); }
    /* một tờ giấy đang bay: 10 dải lồng nhau, mỗi dải xoay thêm một chút nên tờ giấy cong thật */
    function leaf(front, back) {
      const w = pw / N, A = face(front), B = face(back), el = document.createElement('div'); el.className = 'fly'; let par = el; const seg = [];
      for (let i = 0; i < N; i++) {
        const g = document.createElement('div'); g.className = 'sg'; g.style.cssText = `width:${w}px;left:${i ? w : 0}px`;
        g.innerHTML = `<div class="fc" style="width:${w + .7}px"><div style="left:${-i * w}px">${A}</div><u></u></div><div class="fc bb" style="width:${w + .7}px"><div style="left:${-(N - 1 - i) * w}px">${B}</div><u></u></div>`;
        par.appendChild(g); par = g; seg.push({ g, u: g.querySelectorAll(':scope>.fc>u') });
      }
      F.appendChild(el); const X = { el, front, back, t: 0, draw(t) { X.t = t; const c = 40 * Math.sin(Math.PI * t), a0 = 180 * t - c, dl = 2 * c / (N - 1); let a = a0; seg.forEach((q, i) => { if (i) a += dl; q.g.style.transform = `rotateY(${-(i ? dl : a0)}deg)`; const k = Math.sin(Math.min(180, Math.max(0, a)) * Math.PI / 180); const n = Math.sin(Math.min(180, Math.max(0, a + dl)) * Math.PI / 180), z = (x, y, m, d) => `linear-gradient(${d}deg,rgba(19,35,31,${(x * m).toFixed(3)}),rgba(19,35,31,${(y * m).toFixed(3)}))`; q.u[0].style.background = z(k, n, .4, 90); q.u[1].style.background = z(k, n, .28, 270); }); el.style.setProperty('--sh', Math.sin(Math.PI * t).toFixed(3)); } };
      return X;
    }
    const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    function run(X, to, ms, done) { const from = X.t, t0 = performance.now(), lin = from > .001 && from < .999; (function fr(n) { const k = Math.min(1, Math.max(0, (n - t0) / ms)); X.draw(from + (to - from) * (lin ? 1 - Math.pow(1 - k, 3) : ease(k))); k < 1 ? requestAnimationFrame(fr) : done(); })(t0); }
    /* bắt đầu lật một tờ từ s sang s + dir, trả về tờ giấy để kéo tay hoặc cho chạy */
    function begin(dir, target) {
      const from = s, to = target; let X;
      if (dir > 0) { X = leaf(rt(from), bf(to)); X.draw(0); set(Rh, rt(to)); if (to >= 0) bk.classList.remove('closed'); }
      else { X = leaf(rt(to), bf(from)); X.draw(1); set(Lh, lf(to)); if (to < 0) bk.classList.add('closed'); }
      return X;
    }
    function go(to) {
      to = Math.max(-1, Math.min(max(), to)); if (busy || to === s) return; const dir = to > s ? 1 : -1;
      if (reduce.matches) { s = to; rest(); return; }
      busy = 1; const far = Math.abs(to - s), n = far > 5 ? 4 : far > 2 ? 3 : far; const st = [s]; for (let i = 1; i <= n; i++) st.push(i === n ? to : s + dir * Math.round(far * i / n));
      if (dir > 0) set(Rh, rt(to)); let left = n;
      const land = (k, X) => { if (dir > 0) set(Lh, lf(st[k + 1])); else set(Rh, rt(st[k + 1])); X.el.remove(); if (!--left) { s = to; busy = 0; rest(); } };
      if (dir > 0) bk.classList.remove('closed'); else { set(Lh, lf(to)); if (to < 0) bk.classList.add('closed'); }
      const L = []; for (let i = 0; i < n; i++) { const X = dir > 0 ? leaf(rt(st[i]), bf(st[i + 1])) : leaf(rt(st[i + 1]), bf(st[i])); X.draw(dir > 0 ? .0005 * (n - i) : 1 - .0005 * (n - i)); X.t = dir > 0 ? 0 : 1; L.push(X); }
      L.forEach((X, i) => setTimeout(() => run(X, dir > 0 ? 1 : 0, n > 1 ? 720 : s < 0 || to < 0 ? 1150 : 860, () => land(i, X)), i * 110));
    }
    /* kéo bằng chuột hoặc ngón tay */
    let dr = null;
    stage.addEventListener('pointerdown', ev => { if (busy || ev.button || ev.target.closest('a,button')) return; const b = Rh.getBoundingClientRect(); dr = { x: ev.clientX, y: ev.clientY, dir: ev.clientX > b.left ? 1 : -1, any: single || s < 0, X: null, v: 0, lx: ev.clientX }; });
    addEventListener('pointermove', ev => {
      if (!dr) return; const dx = ev.clientX - dr.x;
      if (!dr.X) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(ev.clientY - dr.y) || reduce.matches) return; dr.dir = dx < 0 ? 1 : -1; const to = s + dr.dir; if (to < -1 || to > max()) { dr = null; return; } dr.to = to; busy = 1; dr.X = begin(dr.dir, to); bk.classList.add('drag'); }
      dr.v = ev.clientX - dr.lx; dr.lx = ev.clientX; const q = Math.min(1, Math.abs(Math.min(0, dx * dr.dir)) / (pw * (single ? .95 : 1.7))); dr.X.draw(dr.dir > 0 ? q : 1 - q); getSelection().removeAllRanges();
    });
    const up = ev => {
      if (!dr) return; const d = dr; dr = null; bk.classList.remove('drag');
      if (!d.X) { if (ev.type !== 'pointerup' || Math.abs(ev.clientX - d.x) > 8 || Math.abs(ev.clientY - d.y) > 8 || String(getSelection())) return; go(s + (d.any && s < 0 ? 1 : single ? (ev.clientX - Rh.getBoundingClientRect().left < pw * .28 ? -1 : 1) : d.dir)); return; }
      const q = d.dir > 0 ? d.X.t : 1 - d.X.t, ok = ev.type === 'pointerup' && (q > .32 || d.v * d.dir < -5);
      run(d.X, (d.dir > 0) === ok ? 1 : 0, 420, () => { d.X.el.remove(); if (ok) s = d.to; busy = 0; rest(); });
    };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    $('#bkPrev').onclick = () => go(s - 1); $('#bkNext').onclick = () => go(s + 1);
    root.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { ev.preventDefault(); go(s + 1); } if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(s - 1); } });
    $('.thumbs').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; const d = +b.dataset.d; go(single ? d : Math.floor(d / 2)); const y = stage.getBoundingClientRect(); if (y.top < 0) scrollBy({ top: y.top - 80, behavior: reduce.matches ? 'auto' : 'smooth' }); });
    addEventListener('resize', () => { const m = matchMedia('(max-width:900px)').matches; if (m !== single && s >= 0 && !busy) { s = m ? 2 * s : Math.min(15, Math.floor(s / 2)); } single = m; size(); if (!busy) rest(); });
    size(); rest();
    if (reduce.matches) { s = 0; rest(); } else new IntersectionObserver((es, ob) => es.forEach(x => { if (x.isIntersecting) { ob.disconnect(); setTimeout(() => { if (s < 0 && !busy && !dr) go(0); }, 450); } }), { threshold: .55 }).observe(stage);
    root._go = go; window.BOOK.face = face;
  }
  window.BOOK = { init, svg, ground: GR, kit: { o, f, e, r, tx } };
})();
