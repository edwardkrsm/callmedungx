(function () {
  'use strict';
  const D = window.SONG, $ = s => document.querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0'), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const NAMES = { w: n => 'Tuần ' + n, r: n => (n === 12 ? 'The Boy and the Heron' : 'Review nhóm ' + n), p: n => 'Pitch nhóm ' + n };
  const ROUTE = { w: 'tuan', r: 'tac-pham', p: 'pitch' };
  const ref = (k, n) => `<a class="ref" href="#${ROUTE[k]}-${n}">${NAMES[k](n)}</a>`;
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/ ?\[\[([wrp])(\d+)\]\]/g, (m, k, n) => ' ' + ref(k, +n));
  const prose = t => String(t || '').trim().split(/\n\s*\n/).map(p => `<p>${inl(p.trim())}</p>`).join('');
  const words = t => String(t || '').replace(/\[\[\w+\]\]|[*]/g, ' ').trim().split(/\s+/).length;
  const cap = s => { s = s.trim(); s = s[0].toUpperCase() + s.slice(1); return /[.!?"]$/.test(s) ? s : s + '.'; };
  const C = D.course, S = D.student;

  /* ---------- lời ngỏ ---------- */
  $('#who').innerHTML = [['Sinh viên', S.name], ['MSSV', S.id], ['Giảng viên', C.lecturer], ['Học kỳ', 'I, 2026–2027']].map(a => `<div><dt>${a[0]}</dt><dd>${esc(a[1])}</dd></div>`).join('');
  $('#intro').innerHTML = prose(D.intro);


  /* ---------- mục lục bằng hình ---------- */
  $('#muc-luc').innerHTML = [['muoi-tuan', 'ngoc a', 'Mười tuần', '10 buổi lý thuyết, 10 bài chiêm nghiệm', PRINT('song')], ['biet-on', 'nghe b', 'Ba mươi ngày biết ơn', 'Quyển sổ 90 điều', BOOK.svg('trang')], ['tac-pham', 'sheet c', 'Sách và phim', '5 cuốn sách, 7 bộ phim', ART.cover(9)], ['final-pitch', 'blush d', 'Final Pitch', '11 sản phẩm của lớp', BOOK.svg('ban')], ['final-reflection', 'cham e', 'Final Reflection', 'Nhìn lại cả học kỳ', '<b class="say">"Mình ổn"</b>']].map(t => `<a class="g-${t[1].split(' ')[0]} t-${t[1].split(' ')[1]}" href="#${t[0]}"><span class="pic">${t[4]}</span><strong>${t[2]}</strong><small>${t[3]}</small></a>`).join('');

  /* ---------- mười tuần ---------- */
  const WG = ['', 'ngoc', 'nghe', 'sheet', 'son', 'sage', 'blush', 'cham', 'son', 'nghe', 'ngoc'];
  $('#stages').innerHTML = D.modules.map((m, i) => `<section class="stage s${i}">
    <header class="wrap"><p>${esc(m.stage)}</p><h3>${esc(m.title)}</h3><p class="sub">${esc(m.subtitle)}</p></header>
    <ol class="wrap wks">${D.weeks.filter(w => w.module === i).map((w, k) => `<li><i class="rv" style="top:46%" data-rv="${k % 2 ? .465 : .535} ${(.034 + w.no * .0022).toFixed(4)} ${(.25 + w.no * .075).toFixed(2)} 0" data-rm="${k % 2 ? .035 : .07} .02 ${(.25 + w.no * .075).toFixed(2)} 0"></i><a class="wk" href="#tuan-${w.no}"><span class="po g-${WG[w.no]} v${w.no % 3}"><span class="po-n"><small>Tuần</small><b>${w.no}</b></span><time>${w.date}</time><span class="po-i">${PRINT(w.ill)}</span><strong>${esc(w.title)}</strong></span><span class="wk-t"><span class="keys"><b>Bài học:</b> ${esc(w.keys)}</span><q>${esc(cap(w.pull))}</q></span></a></li>`).join('')}</ol></section>`).join('');

  /* ---------- biết ơn ---------- */
  const G = D.gratitude; BOOK.init($('#gratBook'), G, { esc, prose, ref, reduce });

  /* ---------- sách và phim ---------- */
  const HUE = ['#D19A2E', '#6B2A1C', '#B4472A', '#1F6B5E', '#C9B98A', '#22335F', '#A83A2A', '#33443E', '#2E7C6C', '#416A8C', '#C87A2B', '#4A5F86'];
  const HT = [92, 100, 96, 88, 98, 94, 86, 90, 100, 84, 97, 91], dark = i => i === 0 || i === 4 || i === 10;
  $('#shelf').innerHTML = D.works.map((w, i) => `<a class="spine ${w.type}${w.mine ? ' mine' : ''}" href="#tac-pham-${w.id}" data-i="${i}" style="--c:${HUE[i]};--h:${HT[i]}%;--t:${dark(i) ? '#13231F' : '#F3F6EF'}"><span class="bk"><b>${esc(w.title)}</b><i>${w.group ? 'Nhóm ' + w.group : 'Xem thêm'}</i></span></a>`).join('');
  /* Khung xem trước đứng yên một chỗ, gáy sách không đổi bề rộng, nên chuột trỏ đâu là chọn đúng cuốn đó. */
  const peek = $('#peek'); let pk = -1;
  function show(i) { if (i === pk) return; pk = i; const w = D.works[i]; peek.style.cssText = `--c:${HUE[i]};--t:${dark(i) ? '#13231F' : '#F3F6EF'}`; peek.innerHTML = `<div class="${dark(i) ? 'k-l' : 'k-d'}"><span class="cv-i">${ART.cover(w.id)}</span><small>${w.type === 'film' ? 'Phim' : 'Sách'}, ${w.group ? 'nhóm ' + w.group : 'review bổ sung'}${w.mine ? ' (nhóm em)' : ''}</small><strong>${esc(w.title)}</strong><span>${esc(w.creator)}${w.year ? ', ' + w.year : ''}</span><q>${esc(cap(w.pull))}</q></div>`; $$('.spine').forEach((s, k) => s.classList.toggle('sel', k === i)); }
  $('#shelf').addEventListener('pointerover', e => { const s = e.target.closest('.spine'); if (s && e.pointerType !== 'touch') show(+s.dataset.i); });
  $('#shelf').addEventListener('focusin', e => { const s = e.target.closest('.spine'); if (s) show(+s.dataset.i); }); show(0);

  /* ---------- final pitch ---------- */
  function fig(m, i) { return `<figure><button type="button" class="zm" data-src="${m.src}" data-cap="${esc(m.cap)}" aria-label="Phóng to: ${esc(m.cap)}"><img src="${m.src}" alt="${esc(m.cap)}" loading="lazy" decoding="async"></button><figcaption>${esc(m.cap)}</figcaption></figure>`; }
  const RINGS = [['Hiểu mình', 'Năm dự án giúp mỗi người tự chăm sóc cảm xúc của mình.'], ['Hiểu người đối diện', 'Bốn dự án dành cho hai người trở lên, tính cả boardgame của nhóm em.'], ['Kết nối cộng đồng', 'Hai dự án để chia sẻ với nhiều người.']];
  $('#pitchLede').textContent = 'Em xếp mười một sản phẩm theo đúng trình tự của môn học: hiểu mình trước, rồi đến người đối diện, sau cùng là cộng đồng.';
  const P1 = D.pitches[0];
  $('#pitchMine').innerHTML = `<article class="mine-p"><div class="mp-imgs">${P1.imgs.map(fig).join('')}</div><div class="mp-t"><p class="who">Nhóm 1, nhóm em</p><h3>${esc(P1.title)}</h3><div class="prose">${prose(P1.text)}</div><p class="mem"><b>Nhóm thực hiện</b> ${esc(P1.members.join(', '))}</p></div></article>`;
  $('#pitchRings').innerHTML = RINGS.map((r, i) => `<section class="ring r${i}"><header><svg viewBox="0 0 60 60" aria-hidden="true">${[8, 17, 26].map((q, k) => `<circle cx="30" cy="30" r="${q}" class="${k === i ? 'on' : ''}"/>`).join('')}</svg><h3>${r[0]}</h3><p>${r[1]}</p></header><ul>${D.pitches.filter(p => p.ring === i && !p.mine).map(p => `<li><a class="pj" href="#pitch-${p.id}"><span class="pj-i"><img src="${p.imgs[p.id === 6 ? 0 : p.id === 5 ? 2 : 0].src}" class="${[5, 6, 8, 9, 10, 2].includes(p.id) ? 'mid' : ''}" alt="" loading="lazy" decoding="async"></span><span class="who">Nhóm ${p.id}, ${esc(p.kind)}</span><strong>${esc(p.title)}</strong><span class="ln1">${esc(p.line)}</span></a></li>`).join('')}</ul></section>`).join('');

  /* ---------- final reflection ---------- */
  $('#finalTitle').textContent = D.final.title;
  const LV = ['', 'Còn khó', 'Đang tập', 'Đã khá hơn'];
  const table = t => `<div class="chk" role="table" aria-label="Bảng tự nhìn lại"><div role="row" class="hd"><span role="columnheader">Điều đã học</span><span role="columnheader">Chuyện của em</span><span role="columnheader">Hiện tại</span></div>${t.map(r => `<div role="row"><span role="cell"><b>${esc(r[0])}</b>${ref('w', r[1].slice(1))}</span><span role="cell">${esc(r[2])}</span><span role="cell"><i class="lv l${r[4]}"><s></s><s></s><s></s>${LV[r[4]]}</i>${esc(r[3])}</span></div>`).join('')}</div>`;
  const plan = p => `<dl class="plan">${p.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>`;
  const essay = () => D.final.sections.map(s => `<section class="es" ID="${s.id}"><h3>${esc(s.title)}</h3><div class="prose">${prose(s.text)}</div>${s.table ? table(s.table) : ''}${s.plan ? plan(s.plan) : ''}</section>`).join('');
  const link = (h, t) => `<a class="ref" href="#${h}">${t}</a>`;
  /* mỗi mục của Final Reflection có một cảnh riêng, nội dung cảnh lấy từ chính bài viết */
  const SCENE = {
    'chu-on': () => `<div class="sc chat"><div><p>"ổn rồi"</p>${link('tuan-3', 'Bài Tuần 3 của em')}</div><div><p>"Mình ổn."</p>${link('pitch-1', 'Slide Final Pitch nhóm em')}</div><div><p>"Bạn không cần phải ổn mới có thể chia sẻ"</p>${link('pitch-2', 'Lời chào của Feeloria, Nhóm 2')}</div></div>`,
    'goi-ten': () => `<div class="sc met" id="met"><div class="met-g">${[['cham', 'Sợ bị đánh giá', 'Cần có người ở bên.'], ['ngoc', 'Cô độc', 'Cũng cần có người ở bên.'], ['nghe', 'Hối hận', 'Đã xin lỗi và đã sửa, nên thôi tự trách.'], ['son', 'Ấm ức', 'Khó nhất, vì bên kia chưa thừa nhận phần lỗi của họ.']].map((c, i) => `<div class="fl" style="--k:${i}"><div class="fr" aria-hidden="true"><b style="--x:${i % 2};--y:${+(i > 1)}">Mệt</b></div><div class="bk-s g-${c[0]}"><h4>${c[1]}</h4><p>${c[2]}</p></div></div>`).join('')}</div><button type="button" class="sc-b" aria-pressed="false">Tách chữ "mệt"</button></div>`,
    'duong-vong': () => `<div class="sc rao g-ngoc" id="rao">${ART.fence()}<p aria-live="polite">Mỗi lần nổi giận là một chiếc đinh.</p><button type="button" class="sc-b" aria-pressed="false">Nhổ hết đinh</button></div>`,
    'nghe': () => `<div class="sc bac"><div class="g-ngoc"><b>1</b><h4>Hiểu bằng trí</h4><p>Khá nhanh</p></div><div class="g-nghe"><b>2</b><h4>Cảm bằng tim</h4><p>Chậm hơn</p></div><div class="ch"><b>3</b><h4>Hành động</h4><p>Hay khựng lại ở đây. Tập từ ba việc:</p><ul><li>Cất điện thoại</li><li>Nghe hết chuyện</li><li>Hỏi thêm một câu</li></ul></div></div>`,
    'biet-on-lai': () => `<div class="sc ngay">${[[2, 'trang', 'Bác lái xe'], [3, 'ship', 'Anh shipper'], [4, 'o', 'Bạn che ô'], [11, 'thung', 'Mẹ gửi đồ'], [13, 'tay', 'Xung phong'], [16, 'le', 'Cho mình khóc']].map(d => `<button type="button" class="g-${BOOK.ground[d[0] - 1]}" data-day="${d[0]}" aria-label="Mở sổ biết ơn ngày ${d[0]}: ${d[2]}">${BOOK.svg(d[1])}<b>${d[2]}</b><small>Ngày ${d[0]}</small></button>`).join('')}</div>`,
    'bang-tu-cham': s => `<div class="sc coc">${s.table.map((r, i) => `<article class="l${r[4]}"><header>${ART.cup(r[4]).replace(/cp\d/g, 'cp' + i)}<div><p>${LV[r[4]]}</p><h4>${esc(r[0])}</h4>${ref('w', r[1].slice(1))}</div></header><p><b>Chuyện của em</b>${esc(r[2])}</p><p><b>Hiện tại</b>${esc(r[3])}</p></article>`).join('')}</div>`,
    'mang-theo': s => `<ol class="sc viec">${s.plan.map((r, i) => `<li><div class="g-${['son', 'ngoc', 'cham', 'nghe', 'sage'][i]}">${(i === 2 ? ART.phone() : BOOK.svg(['nha', 'ghe', '', 'tay', 'song'][i]))}<h4>${esc(r[0])}</h4></div><p>${esc(r[1])}</p></li>`).join('')}</ol>`,
    'ket': () => `<div class="sc pad"><div class="pd-h"></div><h4>Điểm yếu</h4><h4>Điểm mạnh</h4><h5>Tháng 9</h5><p class="n1">sợ con người</p><p class="n0">chẳng nghĩ ra</p><h5>Tháng 12</h5><p class="n2">ngại đám đông, hay để ý nét mặt người khác, vẫn có tuần buông xuôi</p><p class="n3">biết mình đang cảm thấy gì, nói ra được khi mình chưa ổn</p></div>`
  };
  $('#essay').innerHTML = D.final.sections.map(s => `<section class="es" id="${s.id}"><h3>${esc(s.title)}</h3>${SCENE[s.id](s)}<div class="prose">${prose(s.text)}</div></section>`).join('');
  $('#esToc').innerHTML = D.final.sections.map(s => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join('');
  const flip = (box, cls, on, off, after) => { const b = box.querySelector('.sc-b'), set = v => { box.classList.toggle(cls, v); b.setAttribute('aria-pressed', v); b.textContent = v ? on : off; if (after) after(v); }; b.onclick = () => { box.dataset.t = 1; set(!box.classList.contains(cls)); }; return set; };
  const metSet = flip($('#met'), 'open', 'Gộp lại', 'Tách chữ "mệt"'); flip($('#rao'), 'open', 'Đóng đinh lại', 'Nhổ hết đinh', v => { $('#rao p').textContent = v ? 'Đinh nhổ hết rồi, lỗ vẫn còn.' : 'Mỗi lần nổi giận là một chiếc đinh.'; });
  if (reduce.matches) metSet(true); else new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { ob.disconnect(); setTimeout(() => { if (!$('#met').dataset.t) metSet(true); }, 1100); } }, { threshold: .7 }).observe($('#met .met-g'));
  $$('[data-day]').forEach(b => b.onclick = () => { $('#bkStage').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'center' }); setTimeout(() => $(`.thumbs button[data-d="${b.dataset.day}"]`).click(), reduce.matches ? 0 : 1300); });
  const L = D.letter; $('#letter').innerHTML = `<header><p class="place">${esc(L.place)}</p><h3>${esc(L.salutation)}</h3></header><div class="lt"><div class="prose fold" id="fold">${prose(L.body)}<p class="sign">${esc(L.signoff)}<br><b>${esc(L.signature)}</b></p></div><button type="button" id="unfold" aria-expanded="false" aria-controls="fold">Đọc cả lá thư</button></div>`;
  $('#unfold').onclick = e => { const o = $('#fold').classList.toggle('open'); e.target.setAttribute('aria-expanded', o); e.target.textContent = o ? 'Gấp thư lại' : 'Đọc cả lá thư'; };
  $('#thanks').innerHTML = '<h3>Lời cảm ơn</h3>' + L.thanks.map(t => `<div class="sheet"><h4>${esc(t.label)}<span>${esc(t.name)}</span></h4>${prose(t.text)}</div>`).join('');
  $('#refs').innerHTML = D.references.map(r => `<li>${esc(r)}</li>`).join('');
  $('#footWho').textContent = `${S.name}, ${C.university}, tháng 12 năm 2026`;

  /* ---------- trang đọc ---------- */
  const LIST = [...D.weeks.map(w => ({ k: 'w', n: w.no, d: w })), ...D.works.map(w => ({ k: 'r', n: w.id, d: w })), ...D.pitches.map(p => ({ k: 'p', n: p.id, d: p }))];
  const HOME = { w: ['muoi-tuan', 'Mười tuần'], r: ['tac-pham', 'Sách và phim'], p: ['final-pitch', 'Final Pitch'] };
  const nm = x => x.d.title;
  function page(x, H) {
    const d = x.d; H = H || 'h2';
    if (x.k === 'w') return `<aside><span class="plate g-${WG[d.no]}">${PRINT(d.ill)}</span><h3>Hoạt động trong buổi học</h3><p>${esc(d.practice)}</p><h3>Đọc thêm theo đề cương</h3><ul>${d.readings.map(r => `<li>${esc(r)}</li>`).join('')}</ul></aside><article><p class="who">Tuần ${d.no}, ${d.date}</p><${H} class="t">${esc(d.title)}</${H}>${lesson(d.lesson)}<h3 class="mine-h">Chiêm nghiệm của em</h3><div class="prose">${prose(d.text)}</div>${rel(x)}</article>`;
    if (x.k === 'r') return `<aside><div class="cover" style="--c:${HUE[d.id - 1]};--t:${dark(d.id - 1) ? '#13231F' : '#F3F6EF'}"><span class="${dark(d.id - 1) ? 'k-l' : 'k-d'}">${ART.cover(d.id)}</span><small>${d.type === 'film' ? 'Phim' : 'Sách'}</small><b>${esc(d.title)}</b><span>${esc(d.creator)}${d.year ? ', ' + d.year : ''}</span></div>${d.members ? `<h3>Nhóm thực hiện</h3><p>${esc(d.members.join(', '))}</p>` : ''}<h3>Liên quan đến bài học</h3><p class="refs-in">${d.weeks.map(w => ref('w', w)).join(' ')}</p></aside><article><p class="who">${d.group ? 'Nhóm ' + d.group + (d.date ? ', ' + d.date : '') : 'Review bổ sung'}</p><${H} class="t">${esc(d.title)}</${H}>${d.groupText ? `<h3>${d.mine ? 'Phần trình bày của nhóm em' : 'Phần trình bày của nhóm bạn'}</h3><div class="prose">${prose(d.groupText)}</div><h3>Suy nghĩ của em</h3>` : ''}<div class="prose">${prose(d.mineText)}</div></article>`;
    return `<aside class="gal n${d.imgs.length}">${d.imgs.map(fig).join('')}${d.members ? `<h3>Nhóm thực hiện</h3><p>${esc(d.members.join(', '))}</p>` : ''}<h3>Liên quan đến bài học</h3><p class="refs-in">${d.weeks.map(w => ref('w', w)).join(' ')}</p></aside><article><p class="who">Nhóm ${d.id}, ${esc(d.kind)}</p><${H} class="t">${esc(d.title)}</${H}><div class="prose">${prose(d.text)}</div></article>`;
  }
  /* kiến thức của buổi học, mỗi kiểu nội dung có một cách trình bày */
  function lesson(L) {
    const B = b => (b.chain ? `<ol class="l-chain">${b.chain.map((c, i) => `<li${b.hot === i ? ' class="hot"' : ''}>${esc(c)}</li>`).join('')}</ol>` : '')
      + (b.tags ? `<ul class="l-tags">${b.tags.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '')
      + (b.pairs ? `<ul class="l-pairs">${b.pairs.map(c => `<li><span>${esc(c[0])}</span><span>${esc(c[1])}</span></li>`).join('')}</ul>` : '')
      + (b.list ? `<dl class="l-list">${b.list.map(c => `<div><dt>${esc(c[0])}</dt><dd>${esc(c[1][0].toUpperCase() + c[1].slice(1))}</dd></div>`).join('')}</dl>` : '')
      + (b.vs ? `<div class="l-vs">${b.vs.map(c => `<div><h5>${esc(c[0])}</h5><ul>${c[1].map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>` : '')
      + (b.ice ? `<div class="l-ice">${b.ice.map(c => `<div><h5>${esc(c[0])}</h5><p>${esc(cap(c[1]))}</p></div>`).join('')}</div>` : '')
      + (b.rings ? `<div class="l-rings"><div><h5>${esc(b.rings[1][0])}</h5><p>${esc(cap(b.rings[1][1]))}</p><div><h5>${esc(b.rings[0][0])}</h5><p>${esc(cap(b.rings[0][1]))}</p></div></div></div>` : '')
      + (b.p ? `<p>${esc(b.p)}</p>` : '');
    return `<section class="lesson"><h3>Em học được gì trên lớp</h3><p class="lead">${esc(L.lead)}</p>${L.blocks.map(b => `<div class="lb"><h4>${esc(b.h)}</h4>${B(b)}</div>`).join('')}</section>`;
  }
  function rel(x) { const a = D.works.filter(w => w.weeks.includes(x.n)).map(w => `<a class="ref" href="#tac-pham-${w.id}">${esc(w.title)}</a>`).concat(D.pitches.filter(p => p.weeks.includes(x.n)).map(p => `<a class="ref" href="#pitch-${p.id}">${esc(p.title)}</a>`)); return a.length ? `<p class="rel">Bài học này còn xuất hiện trong: ${a.join(' ')}</p>` : ''; }
  const rd = $('#reader'); let idx = -1, from = null, pushed = 0;
  const parse = h => { const m = /^#(tuan|tac-pham|pitch)-(\d+)$/.exec(h); if (!m) return -1; const k = { tuan: 'w', 'tac-pham': 'r', pitch: 'p' }[m[1]]; return LIST.findIndex(x => x.k === k && x.n === +m[2]); };
  const hash = x => `#${ROUTE[x.k]}-${x.n}`;
  function open(i) {
    const x = LIST[i]; idx = i; const w = D.weeks; $('#rdBody').innerHTML = page(x) + `<nav class="rd-next">${LIST[i + 1] ? `<a href="${hash(LIST[i + 1])}"><span>Đọc tiếp</span><b>${esc(nm(LIST[i + 1]))}</b></a>` : `<a href="#final-reflection"><span>Đọc tiếp</span><b>Final Reflection</b></a>`}</nav>`;
    $('#rdBody .t').id = 'rdTitle'; $('#rdCrumb').innerHTML = `<a href="#${HOME[x.k][0]}">${HOME[x.k][1]}</a> <span>${LIST.filter(y => y.k === x.k).indexOf(x) + 1} / ${LIST.filter(y => y.k === x.k).length}</span>`;
    $('#rdPrev').disabled = !LIST[i - 1]; $('#rdNext').disabled = !LIST[i + 1]; rd.dataset.k = x.k;
    if (!rd.open) { from = document.activeElement; rd.showModal(); document.documentElement.classList.add('lock'); }
    $('#rdBody').scrollTop = 0; $('#rdBody').focus({ preventScroll: true }); const il = $('#rdBody .ill'); if (il && !reduce.matches) requestAnimationFrame(() => il.classList.add('on'));
  }
  function shut() { if (!rd.open) return; const x = LIST[idx]; rd.close(); document.documentElement.classList.remove('lock'); idx = -1; const a = x && document.querySelector(`main a[href="${hash(x)}"]:not(.ref)`); const back = (from && from !== document.body && from.isConnected) ? from : a; if (back) back.focus({ preventScroll: true }); }
  function route() { const i = parse(location.hash); if (i >= 0) open(i); else shut(); }
  function leave() { const y = scrollY; if (pushed > 0) { history.go(-pushed); pushed = 0; } else { history.replaceState(null, '', location.pathname + location.search); route(); } requestAnimationFrame(() => scrollTo(0, y)); }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href'), i = parse(h);
    if (i >= 0) { e.preventDefault(); if (e.metaKey || e.ctrlKey) { window.open(h); return; } if (rd.open) history.replaceState(null, '', h); else { history.pushState(null, '', h); pushed = 1; } open(i); return; }
    e.preventDefault(); if (rd.open) { shut(); pushed = 0; history.replaceState(null, '', h); } else history.pushState(null, '', h);
    const t = document.querySelector(h); if (t) { const y = h === '#mo-dau' ? 0 : t.getBoundingClientRect().top + scrollY - (t.classList.contains('es') ? 90 : 0); scrollTo({ top: y, behavior: reduce.matches ? 'auto' : 'smooth' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
  });
  addEventListener('popstate', () => { pushed = 0; route(); });
  rd.addEventListener('cancel', e => { e.preventDefault(); leave(); }); $('#rdClose').onclick = leave; rd.addEventListener('click', e => { if (e.target === rd) leave(); });
  const step = n => { if (LIST[idx + n]) { history.replaceState(null, '', hash(LIST[idx + n])); open(idx + n); } };
  $('#rdPrev').onclick = () => step(-1); $('#rdNext').onclick = () => step(1);
  rd.addEventListener('keydown', e => { if (zoom.open || e.altKey || e.metaKey) return; if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });

  /* ---------- ảnh phóng to ---------- */
  const zoom = $('#zoom'); let set = [], zi = 0, zf = null;
  const zshow = i => { zi = (i + set.length) % set.length; const b = set[zi]; $('#zImg').src = b.dataset.src; $('#zImg').alt = b.dataset.cap; $('#zCap').textContent = b.dataset.cap + (set.length > 1 ? ` (${zi + 1}/${set.length})` : ''); };
  document.addEventListener('click', e => { const b = e.target.closest('.zm'); if (!b) return; zf = b; set = $$('.zm', b.closest('.mp-imgs,.gal,.g-photos') || b.parentNode); zoom.classList.toggle('one', set.length < 2); zshow(set.indexOf(b)); zoom.showModal(); });
  $('#zClose').onclick = () => zoom.close(); $('#zPrev').onclick = () => zshow(zi - 1); $('#zNext').onclick = () => zshow(zi + 1);
  zoom.addEventListener('click', e => { if (e.target === zoom || e.target.tagName === 'FIGURE') zoom.close(); }); zoom.addEventListener('close', () => zf && zf.focus({ preventScroll: true }));
  zoom.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') zshow(zi - 1); if (e.key === 'ArrowRight') zshow(zi + 1); e.stopPropagation(); });

  /* ---------- chuông và ba hơi thở ---------- */
  let ac, tm = [];
  function ring() { try { const A = window.AudioContext || window.webkitAudioContext; ac = ac || new A(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime, out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
    [[.5, .3, 7], [1, 1, 7.5], [1.004, .55, 7.5], [2.01, .45, 5.5], [2.76, .32, 4.2], [5.43, .16, 2.6]].forEach(a => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 220 * a[0]; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(a[1] * .3, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + a[2]); o.connect(g); g.connect(out); o.start(t); o.stop(t + a[2] + .1); }); } catch (e) { /* máy không phát được âm thanh */ } }
  const br = $('#breath'), say = (w, n, c) => { $('#brW').textContent = w; $('#brN').textContent = n; $('#brC').className = 'br-c ' + c; };
  $('#bellBtn').onclick = () => { br.showModal(); ring(); say('Lắng nghe', 'Ba hơi thở', ''); let t = 3000; for (let k = 1; k <= 3; k++) { tm.push(setTimeout(say, t, 'Hít vào', `Hơi thứ ${k}`, 'in')); t += 4000; tm.push(setTimeout(say, t, 'Thở ra', `Hơi thứ ${k}`, 'out')); t += 6000; } tm.push(setTimeout(say, t, 'Xong ba hơi', 'Đọc tiếp thôi', '')); };
  $('#brX').onclick = () => br.close(); br.addEventListener('close', () => { tm.forEach(clearTimeout); tm = []; });

  /* ---------- điều hướng ---------- */
  const menu = $('#menuBtn'), nav = $('#nav'); const setMenu = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Đóng' : 'Mục lục'; };
  menu.onclick = () => setMenu(!nav.classList.contains('open')); $('#navLinks').addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); }); addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  const STOPS = [['mo-dau', 'Đầu nguồn'], ['muoi-tuan', 'Mười tuần'], ['biet-on', 'Biết ơn'], ['tac-pham', 'Sách và phim'], ['final-pitch', 'Final Pitch'], ['final-reflection', 'Final Reflection'], ['thu', 'Biển']];
  let Lay = null, dot = null; const MH = 380;
  function mini(Lx) { Lay = Lx; let l = [], r = []; for (let i = 0; i <= 90; i++) { const y = i / 90 * Lx.H, c = Lx.at(y), x = Math.max(.12, Math.min(.88, c[0] / Lx.W)) * 40 + 4, w = Math.min(20, Math.max(1.4, c[1] / Lx.W * 26)); l.push(`${Math.max(2, x - w).toFixed(1)} ${(i / 90 * MH).toFixed(1)}`); r.unshift(`${Math.min(46, x + w).toFixed(1)} ${(i / 90 * MH).toFixed(1)}`); }
    $('#mini').innerHTML = `<svg viewBox="0 0 48 ${MH}" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F7A69"/><stop offset=".5" stop-color="#B4532E"/><stop offset=".85" stop-color="#2A3F8C"/></linearGradient></defs><path d="M${l.join('L')}L${r.join('L')}Z" fill="url(#mg)"/><circle id="mdot" r="5"/></svg>` + STOPS.map(s => { const y = document.getElementById(s[0]).getBoundingClientRect().top + scrollY; return `<a href="#${s[0]}" style="top:${(y / Lx.H * 100).toFixed(2)}%"><span>${s[1]}</span></a>`; }).join(''); dot = $('#mdot'); onScroll(); }
  function onScroll() { const y = scrollY + innerHeight * .4; let cur = ''; STOPS.forEach(s => { if (document.getElementById(s[0]).getBoundingClientRect().top < innerHeight * .4) cur = s[0]; });
    $$('#navLinks a,#mini a').forEach(a => { const on = a.getAttribute('href') === '#' + cur; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const deep = scrollY > $('.hero').offsetHeight - 70; nav.classList.toggle('solid', deep); nav.classList.toggle('mid', !deep && scrollY > 30); document.documentElement.classList.toggle('at-sea', cur === 'thu');
    if (Lay && dot) { const c = Lay.at(y); dot.setAttribute('cx', Math.max(.12, Math.min(.88, c[0] / Lay.W)) * 40 + 4); dot.setAttribute('cy', Math.min(MH - 5, y / Lay.H * MH)); } }
  let sf = 0; addEventListener('scroll', () => { if (!sf) sf = requestAnimationFrame(() => { sf = 0; onScroll(); }); }, { passive: true });

  /* bản khắc chuyển động khi lọt vào giữa màn hình */
  if (!reduce.matches) { const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-28% 0px -28% 0px' }); $$('.wk .ill').forEach(s => io.observe(s)); }

  /* ---------- con sông ---------- */
  $$('#title .ln').forEach(l => l.insertAdjacentHTML('beforeend', '<i class="bl"></i>'));
  const title = () => $$('#title .ln').map(l => { const cs = getComputedStyle(l), r = l.getBoundingClientRect(), b = l.querySelector('.bl').getBoundingClientRect(); const up = cs.textTransform === 'uppercase'; const t = l.textContent; return { text: up ? t.toUpperCase() : t, font: `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, ls: cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing, x: r.left, y: b.bottom + scrollY }; });
  const flat = () => { /* không có WebGL2: vẽ sông bằng SVG */ const Lx = RIVER.layout(); let l = [], r = []; for (let i = 0; i <= 400; i++) { const y = i / 400 * Lx.H, c = Lx.at(y); l.push(`${(c[0] - c[1]).toFixed(0)} ${y.toFixed(0)}`); r.unshift(`${(c[0] + c[1]).toFixed(0)} ${y.toFixed(0)}`); } let s = $('#flat'); if (!s) { document.body.insertAdjacentHTML('afterbegin', '<svg id="flat" aria-hidden="true"></svg>'); s = $('#flat'); } s.style.height = Lx.H + 'px'; s.setAttribute('viewBox', `0 0 ${Lx.W} ${Lx.H}`); s.innerHTML = `<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F5F53"/><stop offset=".45" stop-color="#A7432A"/><stop offset=".85" stop-color="#182B70"/></linearGradient></defs><path d="M${l.join('L')}L${r.join('L')}Z" fill="url(#fg)"/>`; mini(Lx); };
  const ready = document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('800 100px Phudu', 'Đi như một dòng sông'), document.fonts.ready]), new Promise(r => setTimeout(r, 2500))]) : Promise.resolve();
  ready.then(() => { const R = RIVER.start($('#river'), { hero: $('.hero'), title, onLayout: mini, onStone: () => $('#stoneHint').classList.add('gone') }); window.__river = R; if (!R) { document.documentElement.classList.add('no-gl'); flat(); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(flat, 200); }); } document.documentElement.classList.add('ready'); });

  /* ---------- in và PDF ---------- */
  function fillPrint() { if ($('#printAll').childElementCount) return; $('#printAll').innerHTML = `<section class="pr-cover"><h1>Đi như một dòng sông</h1><p>Sổ chiêm nghiệm cuối khóa, học phần ${esc(C.name)} (${C.code})</p><p>${esc(S.name)}, MSSV ${S.id}<br>Giảng viên: ${esc(C.lecturer)}<br>${esc(C.university)}</p><h2>Mục lục</h2><ol><li>Phần 1: Mười tuần chiêm nghiệm</li><li>Nhật ký biết ơn 30 ngày</li><li>Sách và phim</li><li>Final Pitch của 11 nhóm</li><li>Phần 2: Final Reflection</li></ol><div class="prose">${prose(D.intro)}</div></section>`
    + [['w', 'Mười tuần'], ['g'], ['r', 'Sách và phim'], ['p', 'Final Pitch']].map(a => a[0] === 'g' ? `<section class="pr-sec"><h1>Ba mươi ngày biết ơn</h1>${prose(G.intro)}<div class="pr-days">${G.days.map(d => `<div>${BOOK.svg(d.pic)}<b>Ngày ${d.day}</b> ${esc(d.date)}<p>Mình biết ơn</p><ol>${d.items.map(t => `<li>${esc(t) || '&nbsp;'}</li>`).join('')}</ol></div>`).join('')}</div></section>` : `<section class="pr-sec"><h1>${a[1]}</h1>${LIST.filter(x => x.k === a[0]).map(x => `<div class="pr-item k-${a[0]}">${page(x, 'h2')}</div>`).join('')}</section>`).join('')
    + `<section class="pr-sec"><h1>Final Reflection: ${esc(D.final.title)}</h1>${essay().replace(/ ID="[^"]*"/g, '')}<h2>${esc(L.salutation)}</h2><p>${esc(L.place)}</p>${prose(L.body)}<p>${esc(L.signoff)}<br>${esc(L.signature)}</p><h2>Lời cảm ơn</h2>${L.thanks.map(t => `<h3>${esc(t.label)}: ${esc(t.name)}</h3>${prose(t.text)}`).join('')}<h2>Tài liệu tham khảo</h2><ol>${D.references.map(r => `<li>${esc(r)}</li>`).join('')}</ol></section>`; $$('#printAll img').forEach(i => { i.loading = 'eager'; }); }
  addEventListener('beforeprint', fillPrint); window.__print = fillPrint;
  $('#printBtn').onclick = () => { fillPrint(); Promise.all($$('#printAll img').map(i => i.decode().catch(() => 0))).then(() => print()); };

  onScroll(); if (parse(location.hash) >= 0) route();
})();
