/* Hình bìa của 12 cuốn sách, bộ phim và các cảnh minh họa trong Final Reflection.
   Cùng nét với quyển sổ biết ơn: i = nét, p = nền, w = trắng giấy, a b c = ba màu phụ. */
(function () {
  'use strict';
  const { o, f, e, r, tx } = BOOK.kit;
  const pts = (n, R, q, x, y, t) => Array.from({ length: n * 2 }, (_, i) => { const a = (i * 180 / n - 90 + (t || 0)) * Math.PI / 180, z = i % 2 ? q : R; return `${i ? 'L' : 'M'}${(x + z * Math.cos(a)).toFixed(1)} ${(y + z * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z';

  /* ---------- 12 bìa, khung 240 x 180 ---------- */
  const COVER = {
    /* Inside Out: những viên ký ức, viên lớn pha hai màu */
    1: () => o('M8 158 H232', 4) + e('c', 40, 134, 22) + e('a', 200, 134, 22) + e('w', 34, 60, 18) + e('c', 206, 58, 18) + e('a', 120, 92, 62) + `<path d="M59.2 104 Q90 86 120 104 T180.8 104 A62 62 0 0 1 59.2 104Z" fill="var(--b)" stroke="var(--i)" stroke-width="3.2"/>` + o('M80 72 Q86 54 102 48', 4) + e('i', 100, 82, 4, 6, 1) + e('i', 142, 82, 4, 6, 1) + o('M102 122 Q120 136 138 122', 3.4),
    /* Nếu biết trăm năm là hữu hạn: đồng hồ cát */
    2: () => r('a', 66, 6, 108, 16, 4) + r('a', 66, 158, 108, 16, 4) + f('w', 'M80 22 H160 Q160 62 128 90 Q160 118 160 158 H80 Q80 118 112 90 Q80 62 80 22Z') + f('b', 'M89 50 H151 Q144 70 122 87 H118 Q96 70 89 50Z', 1) + f('b', 'M84 156 Q92 132 120 126 Q148 132 156 156Z', 1) + o('M120 88 V126', 3) + o('M89 50 H151', 2.6) + o('M40 60 V120 M200 60 V120', 2.6),
    /* Hiểu về trái tim: trái tim có cửa sổ mở */
    3: () => f('a', 'M120 170 Q22 104 34 54 Q46 14 86 20 Q110 24 120 46 Q130 24 154 20 Q194 14 206 54 Q218 104 120 170Z') + r('w', 92, 62, 56, 56, 4) + f('b', 'M92 62 L68 52 V114 L92 118Z') + f('b', 'M148 62 L172 52 V114 L148 118Z') + o('M120 62 V118 M92 90 H148', 2.6),
    /* Wonder: chiếc mũ phi hành gia */
    4: () => e('w', 120, 88, 78, 74) + e('i', 120, 90, 56, 48, 1) + e('b', 120, 90, 56, 48) + f('p', pts(5, 16, 7, 102, 78), 1) + f('p', pts(5, 8, 3.6, 142, 104), 1) + e('p', 146, 70, 3, 3, 1) + r('a', 28, 70, 18, 42, 7) + r('a', 194, 70, 18, 42, 7) + f('c', 'M66 148 H174 L186 176 H54Z') + o('M82 58 Q92 48 106 48', 4),
    /* Yêu những điều không hoàn hảo: cái bát mẻ được vá lại */
    5: () => f('w', 'M30 60 H96 L106 76 L118 60 H210 Q206 140 150 150 H90 Q34 140 30 60Z') + r('a', 88, 150, 64, 16, 4) + `<path d="M106 76 L98 98 L116 112 L104 134 M98 98 L74 104 M116 112 L144 118 L150 136" fill="none" stroke="var(--b)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + f('w', 'M98 50 L118 42 L112 58Z') + o('M170 36 V18 M188 40 L198 26 M150 40 L142 26', 3) + o('M178 80 Q176 104 162 120', 3),
    /* Good Will Hunting: bảng đen và bài toán */
    6: () => r('a', 18, 10, 204, 124, 5) + f('p', 'M28 20 H212 V124 H28Z') + o('M60 96 L88 46 L124 92 L160 42 L186 88 M88 46 L160 42 M60 96 L124 92 L186 88', 3) + [[60, 96], [88, 46], [124, 92], [160, 42], [186, 88]].map((p, i) => e(i === 2 ? 'b' : 'w', p[0], p[1], 7)).join('') + r('w', 150, 128, 26, 8, 3) + o('M44 134 L30 174 M196 134 L210 174', 5),
    /* Turning Red: gấu trúc đỏ */
    7: () => f('b', 'M44 70 Q26 26 40 12 Q72 14 86 40Z') + f('b', 'M196 70 Q214 26 200 12 Q168 14 154 40Z') + f('b', 'M120 28 Q196 28 206 96 Q204 160 120 166 Q36 160 34 96 Q44 28 120 28Z') + f('w', 'M52 104 Q46 74 74 70 Q92 72 90 92 Q82 118 60 124Z') + f('w', 'M188 104 Q194 74 166 70 Q148 72 150 92 Q158 118 180 124Z') + f('w', 'M88 128 Q92 108 120 108 Q148 108 152 128 Q148 154 120 156 Q92 154 88 128Z') + e('i', 80, 92, 6, 8, 1) + e('i', 160, 92, 6, 8, 1) + f('i', 'M110 116 H130 L120 126Z', 1) + o('M120 126 V134 Q110 144 102 138 M120 134 Q130 144 138 138', 3) + o('M16 46 L4 38 M224 46 L236 38', 4),
    /* Nhân sinh đại sự: pháo hoa và ngôi sao */
    8: () => [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => `<g transform="rotate(${a} 120 78)">${o(`M120 ${i % 2 ? 32 : 22} V${i % 2 ? 18 : 4}`, 4)}</g>`).join('') + f('a', pts(5, 48, 21, 120, 80)) + o('M120 128 V174', 3) + e('b', 40, 132, 12) + f('c', 'M28 174 Q28 146 40 146 Q52 146 52 174Z') + e('w', 72, 146, 8) + f('b', 'M63 174 Q63 156 72 156 Q81 156 81 174Z') + o('M8 175 H232', 3.4),
    /* Bước chậm lại: con ốc sên */
    9: () => f('w', 'M20 152 Q60 144 84 146 H176 Q196 142 194 112 Q190 90 204 82 Q224 82 222 108 Q222 160 180 162 H30 Q16 160 20 152Z') + e('a', 112, 88, 62) + e('b', 116, 92, 42) + e('a', 112, 96, 24) + e('b', 114, 98, 9) + o('M204 84 L196 56 M212 84 L222 58', 3.4) + e('i', 196, 54, 4, 4, 1) + e('i', 222, 56, 4, 4, 1) + o('M4 170 H236', 3.4),
    /* Up: ngôi nhà bay */
    10: () => o('M106 92 L70 50 M112 90 L100 42 M118 90 L130 40 M124 92 L164 52 M116 90 L116 30', 2.2) + e('a', 62, 38, 20, 23) + e('b', 170, 40, 20, 23) + e('w', 92, 26, 19, 22) + e('c', 142, 26, 20, 23) + e('a', 116, 20, 17, 19) + f('b', 'M66 124 L114 88 L162 124Z') + f('w', 'M76 124 H152 V168 H76Z') + r('c', 104, 138, 20, 30, 2) + r('a', 84, 134, 12, 12, 1) + r('a', 132, 134, 12, 12, 1) + o('M10 150 Q24 138 38 150 T66 150 M174 140 Q188 128 202 140 T230 140', 3),
    /* Cây cam ngọt của tôi */
    11: () => f('b', 'M108 174 Q114 130 104 104 L120 112 L138 100 Q128 132 136 174Z') + f('c', 'M120 8 Q160 0 178 28 Q214 36 206 70 Q210 104 170 106 Q148 124 120 112 Q92 124 70 106 Q30 104 34 70 Q26 36 62 28 Q80 0 120 8Z') + [[74, 58], [116, 38], [160, 62], [98, 88], [142, 92]].map(p => e('a', p[0], p[1], 13)).join('') + o('M20 175 H220', 3.4) + e('a', 186, 162, 12),
    /* The Boy and the Heron: chim diệc dưới trăng */
    12: () => e('a', 172, 54, 42) + f('w', 'M72 118 Q60 84 96 74 Q148 66 176 112 Q142 134 104 132 Q80 130 72 118Z') + f('w', 'M80 92 Q44 92 60 58 Q70 42 58 30 Q46 22 38 34 L36 42 Q48 40 50 48 Q36 72 48 96 Q58 112 76 114Z') + f('b', 'M38 32 L4 40 L38 44Z') + e('i', 48, 34, 3, 3, 1) + o('M58 26 Q76 20 88 30', 3.4) + o('M106 90 Q136 88 158 110 M104 104 Q124 102 140 116', 3) + o('M104 132 V166 M126 132 V166', 4) + o('M10 168 Q30 158 50 168 T90 168 T130 168 T170 168 T210 168 T236 166', 3.4)
  };
  const cover = n => `<svg viewBox="0 0 240 180" aria-hidden="true">${COVER[n] ? COVER[n]() : ''}</svg>`;

  /* ---------- hàng rào Tuần 4: nhổ đinh thì lỗ vẫn còn ---------- */
  function fence() {
    const N = [[318, 150], [402, 214], [420, 118], [508, 176], [588, 120], [604, 232], [694, 160], [780, 208], [232, 222], [860, 130]];
    let s = '';
    for (let i = 0; i < 12; i++) { const x = 6 + i * 91; s += `<path d="M${x} 330 V78 L${x + 38} 44 L${x + 76} 78 V330Z" fill="${i % 3 === 1 ? '#EBD9B4' : '#F6EBD3'}" stroke="#13231F" stroke-width="4" stroke-linejoin="round"/><path d="M${x + 20} ${110 + i % 4 * 16} V${190 + i % 3 * 22} M${x + 56} ${210 - i % 3 * 18} V${290 - i % 4 * 9}" stroke="#C9AE7C" stroke-width="3" stroke-linecap="round" fill="none"/>`; }
    s = `<path d="M0 262 H1096 V290 H0Z M0 104 H1096 V130 H0Z" fill="#C98F3C" stroke="#13231F" stroke-width="4"/>` + s;
    s += N.map(n => `<g transform="translate(${n[0]} ${n[1]})"><path class="crk" fill="none" d="M-3 -13 L2 -28 L-3 -38 M10 7 L26 12 M-10 7 L-21 20" stroke="#13231F" stroke-width="2.6" stroke-linecap="round"/><ellipse rx="10" ry="11" fill="#13231F"/></g>`).join('');
    s += N.map((n, i) => `<g transform="translate(${n[0]} ${n[1]})"><g class="nail" style="--k:${i}"><circle r="17" fill="#8A9A98" stroke="#13231F" stroke-width="4"/><path d="M-9 -4 Q-5 -11 4 -11" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M3 10 Q10 7 11 0" stroke="#4C5B58" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>`).join('');
    return `<svg viewBox="0 0 1096 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`;
  }
  /* ---------- chiếc cốc Tuần 2: mực nước theo ba mức ---------- */
  function cup(l) { const y = [0, 72, 46, 20][l]; return `<svg viewBox="0 0 100 110" aria-hidden="true"><clipPath id="cp${l}"><path d="M12 6 H88 L78 104 H22Z"/></clipPath><path d="M12 6 H88 L78 104 H22Z" fill="#fff"/><g clip-path="url(#cp${l})"><path class="wv" d="M-60 ${y} q10 -7 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V110 H-60Z" fill="var(--wt)"/></g><path d="M12 6 H88 L78 104 H22Z" fill="none" stroke="#13231F" stroke-width="4" stroke-linejoin="round"/></svg>`; }
  const phone = () => `<svg viewBox="0 0 240 170" aria-hidden="true">${r('c', 76, 6, 88, 158, 14)}${r('p', 84, 20, 72, 126, 5)}${f('a', 'M108 58 L142 82 L108 106Z')}${o('M110 156 H130')}${o('M52 50 Q40 68 52 86 M36 38 Q18 68 36 98 M188 50 Q200 68 188 86 M204 38 Q222 68 204 98')}</svg>`;
  window.ART = { cover, fence, cup, phone };
})();
