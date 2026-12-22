/* Mười bản khắc của mười tuần, giữ từ bản cũ của trang. */
(function () {
  'use strict';
  const f1 = n => Math.round(n * 10) / 10;
  const polar = (cx, cy, r, deg) => { const a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  function smooth(pts) {
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return d;
  }
  function blob(cx, cy, rx, ry, seed) {
    const pts = [];
    for (let k = 0; k < 10; k++) {
      const j = 1 + 0.09 * Math.sin(seed * 3.1 + k * 2.3) + 0.05 * Math.cos(seed + k * 4.1);
      const a = k * 36 * Math.PI / 180;
      pts.push([cx + rx * j * Math.cos(a), cy + ry * j * Math.sin(a) * (Math.sin(a) > 0 ? .8 : 1)]);
    }
    pts.push(pts[0], pts[1], pts[2]);
    return smooth(pts.slice(0, 12)) + 'Z';
  }

  const ILL = {
    /* 1 — mạch nguồn: giọt nước rơi, bốn vòng sóng lan ra */
    nguon() {
      const rock1 = 'M8 152 C 4 134, 20 118, 38 124 C 50 114, 64 128, 60 146 C 46 154, 22 156, 8 152Z';
      const rock2 = 'M146 150 C 144 136, 158 126, 172 130 C 188 126, 198 140, 194 152 C 178 156, 160 156, 146 150Z';
      return `<g filter="url(#inkEdge)">
        <circle class="son" cx="152" cy="42" r="15"/>
        <path class="n s1" d="M100 10 V38" stroke-dasharray="2 5"/>
        <g class="a-drop"><path class="ink" d="M100 42 C 93 55, 91 63, 100 70 C 109 63, 107 55, 100 42Z"/><path class="pap" d="M97 58 C 96 61, 97 64, 99 65" opacity=".7"/></g>
        <g class="a-rings">
          <ellipse class="n s" style="--i:0" cx="100" cy="128" rx="15" ry="4.5"/>
          <ellipse class="n s1" style="--i:1" cx="100" cy="128" rx="33" ry="9.5"/>
          <ellipse class="n s1" style="--i:2" cx="100" cy="128" rx="53" ry="15"/>
          <ellipse class="n sr" style="--i:3" cx="100" cy="128" rx="76" ry="21"/>
        </g>
        <path class="n s1" opacity=".55" d="M20 164 H70 M124 164 H182 M36 175 H94 M110 175 H160 M62 186 H138"/>
        <path class="h" d="${rock1}"/><path class="n s" d="${rock1}"/>
        <path class="h" d="${rock2}"/><path class="n s" d="${rock2}"/>
        <path class="n s1" d="M26 124 C 24 108, 20 98, 15 88 M33 121 C 34 104, 38 94, 44 84 M30 122 C 30 108, 30 96, 31 82"/>
        <path class="n s1" d="M180 128 C 182 116, 186 108, 190 100"/>
      </g>`;
    },
    /* 2 — ngọn đèn tự thắp */
    den() {
      let rays = '';
      [-160, -135, -110, -70, -45, -20, 0, 180].forEach(a => { const p = polar(100, 96, 70, a), q = polar(100, 96, 82, a); rays += `M${f1(p[0])} ${f1(p[1])} L${f1(q[0])} ${f1(q[1])} `; });
      return `<circle class="a-glow" cx="100" cy="94" r="66" fill="url(#glowG)"/>
        <g filter="url(#inkEdge)">
        <path class="a-rays n sn" d="${rays}" stroke-dasharray="3 4"/>
        <path class="pap s" d="M86 54 C 86 68, 70 78, 70 98 C 70 116, 82 124, 88 132 L112 132 C 118 124, 130 116, 130 98 C 130 78, 114 68, 114 54 Z"/>
        <path class="n s1" opacity=".45" d="M80 100 C 80 88, 85 80, 92 74"/>
        <rect class="ink" x="82" y="46" width="36" height="8" rx="2"/>
        <g class="a-flame"><path class="son" d="M100 76 C 90 92, 90 105, 100 113 C 110 105, 110 92, 100 76Z"/><path class="nghe" d="M100 93 C 96 101, 96 108, 100 111 C 104 108, 104 101, 100 93Z"/></g>
        <path class="n s1" d="M100 113 V122"/>
        <path class="ink" d="M84 132 H116 L121 141 H79Z"/>
        <path class="riv" d="M68 141 C 66 159, 82 171, 100 171 C 118 171, 134 159, 132 141Z"/>
        <path class="h" d="M68 141 C 66 159, 82 171, 100 171 C 118 171, 134 159, 132 141Z"/>
        <path class="n s" d="M68 141 C 66 159, 82 171, 100 171 C 118 171, 134 159, 132 141Z"/>
        <path class="n sp" d="M76 152 C 92 157, 108 157, 124 152" opacity=".8"/>
        <ellipse class="ink" cx="100" cy="177" rx="36" ry="5"/>
        <path class="n s1" opacity=".4" d="M30 186 H70 M130 186 H172"/>
        </g>`;
    },
    /* 3 — đoá hoa sáu cảm xúc */
    hoa() {
      const cols = ['#C9A23C', '#5F7F96', '#B4472A', '#3B433E', '#7E8A4A', '#D59A7E'];
      const names = ['vui', 'buồn', 'giận', 'sợ', 'ghê tởm', 'ngạc nhiên'];
      let petals = '', ticks = '', lbls = '';
      cols.forEach((c, k) => {
        petals += `<g transform="rotate(${k * 60} 100 100)"><g class="petal"><path d="M100 98 C 84 80, 86 54, 100 38 C 114 54, 116 80, 100 98Z" style="fill:${c}"/>${k === 3 ? '<path class="h" d="M100 98 C 84 80, 86 54, 100 38 C 114 54, 116 80, 100 98Z"/>' : ''}<path class="n s" d="M100 98 C 84 80, 86 54, 100 38 C 114 54, 116 80, 100 98Z"/><path class="n sp" d="M100 92 V48" opacity=".7"/></g></g>`;
        const t1 = polar(100, 100, 80, k * 60 - 90), t2 = polar(100, 100, 88, k * 60 - 90);
        ticks += `M${f1(t1[0])} ${f1(t1[1])} L${f1(t2[0])} ${f1(t2[1])} `;
        const l = polar(100, 100, 93, k * 60 - 90);
        lbls += `<text class="lbl" x="${f1(l[0])}" y="${f1(l[1] + 2.5)}">${names[k]}</text>`;
      });
      let minor = '';
      for (let k = 0; k < 36; k++) { if (k % 6 === 0) continue; const a = polar(100, 100, 80, k * 10 - 90), b = polar(100, 100, 83.5, k * 10 - 90); minor += `M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])} `; }
      return `<g filter="url(#inkEdge)">
        <g class="a-dial"><circle class="n s1" cx="100" cy="100" r="80"/><path class="n s" d="${ticks}"/><path class="n s1" d="${minor}" opacity=".6"/></g>
        <g class="a-spin">${petals}</g>
        <circle class="ink" cx="100" cy="100" r="9"/><circle class="nghe" cx="100" cy="100" r="3.5"/>
        </g>${lbls}`;
    },
    /* 4 — vòng tay ôm lấy cơn giận */
    om() {
      const ang = 'M99 80 L104 96 L117 86 L113 101 L130 102 L116 111 L126 125 L109 121 L106 140 L98 126 L86 137 L88 121 L71 120 L84 110 L74 95 L91 99 Z';
      return `<circle class="a-halo" cx="100" cy="112" r="48" fill="url(#haloR)"/>
        <g filter="url(#inkEdge)">
        <g class="a-breath"><path class="n s1" style="--i:0" d="M84 44 C 89 36, 79 30, 84 20"/><path class="n s1" style="--i:1" d="M100 40 C 105 32, 95 26, 100 16"/><path class="n s1" style="--i:2" d="M116 44 C 121 36, 111 30, 116 20"/></g>
        <circle class="n sr" cx="100" cy="112" r="36" stroke-dasharray="2 5"/>
        <g class="a-anger"><path class="son" d="${ang}"/><path class="hs" d="${ang}"/><path class="n s1" d="${ang}"/></g>
        <g class="a-calm"><circle class="son" cx="100" cy="112" r="15"/><circle class="nghe" cx="100" cy="112" r="6.5"/><circle class="n s1" cx="100" cy="112" r="15"/></g>
        <g class="a-armL"><path class="n" style="stroke:var(--ink);stroke-width:10;stroke-linecap:round" d="M66 56 C 36 84, 38 140, 84 162"/><path class="n sp" d="M60 66 C 42 90, 44 132, 78 152" opacity=".55"/><path class="n s" d="M84 162 C 90 168, 96 168, 100 166"/></g>
        <g class="a-armR"><path class="n" style="stroke:var(--ink);stroke-width:10;stroke-linecap:round" d="M134 56 C 164 84, 162 140, 116 162"/><path class="n sp" d="M140 66 C 158 90, 156 132, 122 152" opacity=".55"/><path class="n s" d="M116 162 C 110 168, 104 168, 100 166"/></g>
        <path class="n s1" opacity=".45" d="M40 186 H160"/>
        </g>`;
    },
    /* 5 — con mắt mang cả một vùng trời */
    mat() {
      let lashes = '';
      [[46, 82, 38, 72], [64, 72, 58, 60], [82, 67, 80, 54], [100, 66, 100, 52], [118, 67, 120, 54], [136, 72, 142, 60], [154, 82, 162, 72]].forEach(l => lashes += `M${l[0]} ${l[1]} L${l[2]} ${l[3]} `);
      return `<g filter="url(#inkEdge)">
        <g class="a-lid">
          <path class="pap2" d="M24 100 C 56 58, 144 58, 176 100 C 144 142, 56 142, 24 100Z"/>
          <g clip-path="url(#cpEye)"><g clip-path="url(#cpIris)">
            <rect class="pap" x="64" y="64" width="72" height="72"/>
            <g class="a-sun"><circle class="son" cx="112" cy="100" r="10"/></g>
            <circle class="a-halo2 n" style="stroke:var(--son);stroke-width:1;stroke-dasharray:1 3" cx="112" cy="86" r="16"/>
            <path class="ink" d="M64 118 L80 98 L90 107 L106 88 L136 116 V136 H64Z"/>
            <path class="h" d="M64 118 L80 98 L90 107 L106 88 L136 116 V136 H64Z" style="opacity:.4"/>
            <path class="riv" d="M64 120 H136 V136 H64Z"/>
            <path class="n sp" d="M70 125 H90 M98 127 H124 M78 131 H112"/>
          </g></g>
          <circle class="n s" cx="100" cy="100" r="33"/>
          <circle class="pap" cx="88" cy="88" r="4"/>
          <path class="n s3" d="M24 100 C 56 58, 144 58, 176 100"/>
          <path class="n s" d="M24 100 C 56 142, 144 142, 176 100"/>
          <path class="n s1" d="${lashes}"/>
        </g>
        <path class="n s1" opacity=".5" d="M36 120 C 60 150, 140 150, 164 120" stroke-dasharray="2 5"/>
        <path class="n s1" opacity=".45" d="M30 178 H170 M58 188 H142"/>
        </g>`;
    },
    /* 6 — vỏ ốc nghe tiếng biển */
    oc() {
      const pts = [];
      for (let t = 0; t <= 920; t += 14) { const r = 3 + 44 * (t / 920); pts.push(polar(122, 102, r, t + 210)); }
      const spiral = smooth(pts);
      let ridges = '';
      for (let k = 0; k < 9; k++) { const a = 210 + 920 - k * 26, p = polar(122, 102, 34 + k * .3, a), q = polar(122, 102, 47, a); ridges += `M${f1(p[0])} ${f1(p[1])} L${f1(q[0])} ${f1(q[1])} `; }
      const arc = (R, i) => { const p = polar(122, 102, R, 148), q = polar(122, 102, R, 212); return `<path class="n sr" style="--i:${i}" d="M${f1(p[0])} ${f1(p[1])} A${R} ${R} 0 0 1 ${f1(q[0])} ${f1(q[1])}"/>`; };
      return `<g filter="url(#inkEdge)">
        <circle class="pap2" cx="122" cy="102" r="50"/>
        <path class="dot" d="M122 52 A50 50 0 0 1 172 102 A50 50 0 0 1 122 152 Z" opacity=".6"/>
        <g class="a-spiral"><path class="n s" d="${spiral}"/><path class="n s1" d="${ridges}" opacity=".7"/></g>
        <path class="n s" d="M80 128 C 92 150, 128 160, 156 140"/>
        <g class="a-wave">${arc(64, 0)}${arc(78, 1)}${arc(92, 2)}</g>
        <path class="n sr" d="M14 172 C 40 164, 64 180, 92 172 S 150 164, 186 172"/>
        <path class="n s1" opacity=".5" d="M30 184 C 56 178, 80 190, 106 184 S 154 178, 176 184"/>
        <circle class="son" cx="40" cy="44" r="6"/>
        </g>`;
    },
    /* 7 — hoa đăng thả trôi, vòng sáng lan ra */
    hoadang() {
      const lantern = (x, y, s, i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="a-bob" style="--i:${i}">
        <ellipse class="ink" cx="0" cy="2" rx="21" ry="3.2" opacity=".85"/>
        <path class="son" d="M-18 0 Q -17 -12 -8 -6 Q -5 -18 0 -21 Q 5 -18 8 -6 Q 17 -12 18 0 Z"/>
        <path class="hs" d="M-18 0 Q -17 -12 -8 -6 Q -5 -18 0 -21 Q 5 -18 8 -6 Q 17 -12 18 0 Z"/>
        <path class="n s1" d="M-18 0 Q -17 -12 -8 -6 Q -5 -18 0 -21 Q 5 -18 8 -6 Q 17 -12 18 0 Z"/>
        <path class="nghe" d="M0 -22 C -4 -28, -3 -34, 0 -39 C 3 -34, 4 -28, 0 -22Z"/></g></g>`;
      return `<g filter="url(#inkEdge)">
        <circle class="pap2" cx="54" cy="48" r="22"/><circle class="n s1" cx="54" cy="48" r="22"/>
        <g class="a-spark"><circle class="nghe" style="--i:0" cx="96" cy="70" r="2"/><circle class="nghe" style="--i:1" cx="118" cy="58" r="1.6"/><circle class="nghe" style="--i:2" cx="140" cy="76" r="2"/><circle class="nghe" style="--i:3" cx="84" cy="52" r="1.4"/><circle class="nghe" style="--i:4" cx="158" cy="50" r="1.5"/></g>
        <g class="a-rings">
          <ellipse class="n sr" style="--i:0" cx="100" cy="146" rx="26" ry="5"/>
          <ellipse class="n sr" style="--i:1" cx="100" cy="146" rx="46" ry="9"/>
          <ellipse class="n s1" style="--i:2" cx="100" cy="146" rx="70" ry="14"/>
        </g>
        <path class="n s1" opacity=".55" d="M10 126 H44 M156 122 H192 M8 168 H60 M140 168 H194 M40 182 H160"/>
        ${lantern(48, 126, .62, 1)}${lantern(156, 120, .55, 2)}${lantern(100, 144, 1.15, 0)}
        </g>`;
    },
    /* 8 — sen bốn cánh: Từ, Bi, Hỷ, Xả */
    sen() {
      const oL = 'M100 134 C 72 130, 50 110, 46 82 C 68 86, 92 104, 100 134Z';
      const oR = 'M100 134 C 128 130, 150 110, 154 82 C 132 86, 108 104, 100 134Z';
      const iL = 'M100 134 C 82 122, 76 92, 86 60 C 98 78, 104 108, 100 134Z';
      const iR = 'M100 134 C 118 122, 124 92, 114 60 C 102 78, 96 108, 100 134Z';
      return `<g filter="url(#inkEdge)">
        <path class="n sr" d="M10 170 C 40 164, 70 176, 100 170 S 160 164, 190 170"/>
        <path class="n s1" opacity=".5" d="M24 184 H90 M110 184 H176"/>
        <path class="hr" d="M30 168 C 30 158, 92 158, 94 168 C 70 174, 50 174, 30 168Z"/><path class="n s1" d="M30 168 C 30 158, 92 158, 94 168 C 70 174, 50 174, 30 168Z"/>
        <path class="n s" d="M100 134 C 98 148, 103 158, 100 170"/>
        <g class="a-pl a-oL"><path class="pap" d="${oL}"/><path class="hs" d="${oL}" opacity=".55"/><path class="n s" d="${oL}"/></g>
        <g class="a-pl a-oR"><path class="pap" d="${oR}"/><path class="hs" d="${oR}" opacity=".55"/><path class="n s" d="${oR}"/></g>
        <g class="a-pl a-iL"><path class="son" d="${iL}"/><path class="n s" d="${iL}"/><path class="n sp" d="M98 128 C 92 108, 90 88, 88 70" opacity=".6"/></g>
        <g class="a-pl a-iR"><path class="son" d="${iR}" opacity=".88"/><path class="n s" d="${iR}"/><path class="n sp" d="M102 128 C 108 108, 110 88, 112 70" opacity=".6"/></g>
        <g class="a-pod"><path class="nghe" d="M92 104 C 92 98, 108 98, 108 104 L104 114 H96 Z"/><path class="n s1" d="M92 104 C 92 98, 108 98, 108 104 L104 114 H96 Z"/><circle class="ink" cx="97" cy="103" r="1.1"/><circle class="ink" cx="103" cy="103" r="1.1"/><circle class="ink" cx="100" cy="107" r="1.1"/></g>
        <circle class="son" cx="160" cy="36" r="9"/>
        </g>
        <text class="lbl" x="82" y="52">từ</text><text class="lbl" x="118" y="52">bi</text><text class="lbl" x="38" y="76">hỷ</text><text class="lbl" x="162" y="76">xả</text>`;
    },
    /* 9 — đám mây trong tờ giấy */
    may() {
      const cloud = 'M62 84 C 54 72, 68 60, 82 66 C 86 52, 110 50, 116 64 C 130 58, 146 70, 136 84 Z';
      const canopy = 'M100 114 C 84 114, 80 128, 90 134 C 92 142, 110 142, 112 134 C 122 128, 116 114, 100 114Z';
      return `<g filter="url(#inkEdge)">
        <path class="a-trail n s1" d="M60 82 C 40 86, 26 72, 10 76" opacity=".6"/>
        <path class="a-trail n s1" d="M138 82 C 158 88, 176 78, 194 84" opacity=".5"/>
        <g transform="rotate(-4 100 104)">
          <path class="pap s" d="M44 30 H146 L160 44 V176 H44 Z"/>
          <path class="pap2" d="M146 30 V44 H160 Z"/><path class="n s1" d="M146 30 V44 H160"/>
          <path class="n s1" opacity=".14" d="M54 104 H150 M54 112 H150 M54 150 H150 M54 158 H150 M54 166 H150"/>
          <circle class="son" cx="134" cy="56" r="8"/>
          <g class="a-cloud"><path class="pap2" d="${cloud}"/><path class="hr" d="${cloud}" opacity=".7"/><path class="n s" d="${cloud}"/></g>
          <g class="a-rain"><path class="n sr" d="M74 92 L70 106 M88 92 L84 106 M102 92 L98 106 M116 92 L112 106 M128 92 L124 106"/></g>
          <g class="a-tree"><path class="n s" d="M100 162 V136"/><path class="riv" d="${canopy}"/><path class="h" d="${canopy}" opacity=".5"/><path class="n s1" d="${canopy}"/></g>
          <path class="n s1" d="M58 162 H142"/>
        </g>
        </g>`;
    },
    /* 10 — dòng sông vòng qua đá */
    song() {
      const stones = [[72, 78, 22, 14, 1], [130, 120, 26, 16, 2], [62, 150, 17, 11, 3]];
      let lines = '';
      for (let base = 24, li = 0; base <= 188; base += 10, li++) {
        const pts = [];
        for (let x = -4; x <= 204; x += 8) {
          let y = base;
          stones.forEach(([sx, sy, rx, ry]) => {
            const dy = base - sy, reach = ry + 7;
            if (Math.abs(dy) < reach * 2) {
              const g = Math.exp(-((x - sx) ** 2) / (2 * (rx * 1.15) ** 2));
              const sign = dy >= 0 ? 1 : -1;
              const target = sign * (reach + Math.abs(dy) * .5);
              y += (target - dy) * g;
            }
          });
          y += 1.6 * Math.sin(x / 19 + li);
          pts.push([x, y]);
        }
        lines += `<path class="n ${li % 3 === 1 ? 'sr' : 's1'}" style="--o:${-((li * 23) % 54)}" d="${smooth(pts)}"/>`;
      }
      let rocks = '', eddies = '';
      stones.forEach(([sx, sy, rx, ry, sd]) => {
        const d = blob(sx, sy, rx, ry, sd);
        rocks += `<path class="pap3" d="${d}"/><path class="h" d="${d}"/><path class="n s" d="${d}"/>`;
        eddies += `M${sx + rx + 4} ${sy - 3} c 7 -3, 10 5, 4 8 M${sx + rx + 10} ${sy + 4} c 5 -2, 7 4, 2 6 `;
      });
      return `<g filter="url(#inkEdge)">
        <rect class="pap" x="0" y="14" width="200" height="180" opacity="0"/>
        <g class="a-flow">${lines}</g>
        ${rocks}
        <path class="n s1" d="${eddies}"/>
        <g class="a-leaf"><path class="son" d="M22 106 C 28 98, 40 98, 44 104 C 38 110, 28 112, 22 106Z"/><path class="n s1" d="M22 106 L44 104"/></g>
        </g>`;
    }
  };

  document.body.insertAdjacentHTML('afterbegin', `<svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs><filter id="inkEdge" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.15" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <pattern id="hatch" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="4.5" stroke="#13231F" stroke-width="1.05" opacity=".62"/></pattern>
    <pattern id="hatchSon" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><line x1="0" y1="0" x2="0" y2="4" stroke="#B4472A" stroke-width="1.1" opacity=".75"/></pattern>
    <pattern id="hatchRiver" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><line x1="0" y1="0" x2="0" y2="4" stroke="#1F6B5E" stroke-width="1" opacity=".7"/></pattern>
    <pattern id="stipple" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="#13231F" opacity=".5"/><circle cx="4.5" cy="4.5" r=".7" fill="#13231F" opacity=".4"/></pattern>
    <radialGradient id="glowG"><stop offset="0" stop-color="#E7B95C" stop-opacity=".75"/><stop offset=".55" stop-color="#D19A2E" stop-opacity=".2"/><stop offset="1" stop-color="#D19A2E" stop-opacity="0"/></radialGradient>
    <radialGradient id="haloR"><stop offset="0" stop-color="#7FA79B" stop-opacity=".5"/><stop offset="1" stop-color="#7FA79B" stop-opacity="0"/></radialGradient>
    <clipPath id="cpEye"><path d="M24 100 C 56 58, 144 58, 176 100 C 144 142, 56 142, 24 100Z"/></clipPath>
    <clipPath id="cpIris"><circle cx="100" cy="100" r="33"/></clipPath>
  </defs></svg>`);
  window.PRINT = key => `<svg class="ill ill-${key}" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${ILL[key]()}</svg>`;
})();
