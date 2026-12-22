/* Con sông: một dòng nước vẽ bằng WebGL2, chảy suốt chiều dài trang.
   - Ở đầu trang, dòng chảy được giải như dòng thế quanh từng chữ của tựa đề, nên nước vòng qua chữ thật.
   - Ở giữa, sông uốn theo các điểm neo [data-rv="tâm nửa-bề-rộng màu"] đặt trong trang.
   - Chạm vào nước để thả một viên đá, nước sẽ vòng qua nó.
   RIVER.start(canvas, {hero, title}) trả về null nếu máy không có WebGL2. */
window.RIVER = (function () {
  'use strict';
  const VS = `#version 300 es
  void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
  const FS = `#version 300 es
  precision highp float;precision highp int;
  uniform vec2 uRes;uniform float uDpr,uScroll,uTime,uPage,uHero,uMobile;uniform int uSteps;
  uniform sampler2D uPath,uVel,uNoise;uniform vec4 uStone[8];uniform vec3 uCur;
  out vec4 o;
  vec4 path(float y){float f=clamp(y/uPage,0.,1.)*2047.;int i=int(f);return mix(texelFetch(uPath,ivec2(i,0),0),texelFetch(uPath,ivec2(min(i+1,2047),0),0),fract(f));}
  float nz(vec2 p){return texture(uNoise,p/256.).r;}
  float fbm(vec2 p){return texture(uNoise,p/256.).g*.6+texture(uNoise,p/118.).g*.4;}
  vec2 stone(vec2 v,vec2 p,vec2 c,float r){if(r<1.)return v;vec2 d=p-c;float q=max(dot(d,d),r*r*.8);vec2 n=d/sqrt(dot(d,d)+.01);return v+r*r/q*(v-2.*dot(v,n)*n);}
  vec2 vel(vec2 p){
    vec2 v;
    if(p.y<uHero){v=texture(uVel,vec2(p.x/uRes.x*uDpr,p.y/uHero)).xy;}
    else{vec4 a=path(p.y-14.),b=path(p.y+14.);float s=clamp((p.x-(a.x+b.x)*.5)/max((a.y+b.y)*.5,1.),-1.,1.);v=vec2((b.x-a.x+s*(b.y-a.y))/28.,1.);}
    float l=length(v);v=v/max(l,.02);
    for(int i=0;i<8;i++)v=stone(v,p,uStone[i].xy,uStone[i].z);
    v=stone(v,p,uCur.xy,uCur.z);
    return v/max(length(v),.35);
  }
  vec3 ramp(float t,vec3 a,vec3 b,vec3 c){return t<1.?mix(a,b,smoothstep(0.,1.,t)):mix(b,c,smoothstep(0.,1.,t-1.));}
  void main(){
    vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;vec2 p=px+vec2(0,uScroll);
    vec4 a=path(p.y);float wob=(fbm(p*.55)-.5);
    float slope=(path(p.y+20.).x-path(p.y-20.).x)/40.;
    float d=(abs(p.x-a.x)-a.y)/sqrt(1.+slope*slope*.6)+wob*min(a.y*.5,46.);
    vec3 land=vec3(.933,.945,.918);
    if(d>1.5){
      float e=d/52.+wob*1.7;float w=fwidth(e);float k=abs(fract(e-.5)-.5)/max(w,.0001);
      float line=(1.-smoothstep(.3,1.25,k))*exp(-d/330.)*(uMobile>.5?.10:.20);
      vec3 ink=ramp(a.z,vec3(.12,.42,.37),vec3(.60,.27,.16),vec3(.16,.24,.52));
      float bank=exp(-d/7.)*.22;
      o=vec4(mix(land,ink,max(line,bank)),1);return;
    }
    float acc=0.,ws=0.;vec2 f=p,b=p;float ph=fbm(p*.9)*1.6-uTime*.42;float stp=uMobile>.5?3.4:4.2;
    acc+=nz(p*.62)*1.;ws=1.;vec2 lastV=vel(p);
    for(int i=1;i<=uSteps;i++){
      float t=float(i)/float(uSteps);
      f+=vel(f)*stp;b-=vel(b)*stp;
      float h=.5+.5*cos(3.14159*t);
      float wf=h*(.55+.45*cos(6.28318*(t*1.3+ph))),wb=h*(.55+.45*cos(6.28318*(-t*1.3+ph)));
      acc+=nz(f*.62)*wf+nz(b*.62)*wb;ws+=wf+wb;
    }
    float v=(acc/ws-.5)*4.6;
    float sp=p.y<uHero?clamp(length(texture(uVel,vec2(p.x/uRes.x*uDpr,p.y/uHero)).xy),0.,2.2):1.;
    float still=p.y<uHero?smoothstep(.02,.12,sp):1.;v*=still;float lum=v+(max(sp,.6)-1.)*.34*still+(fbm(p*.22+vec2(0,-uTime*3.))-.5)*1.5;
    vec3 deep=ramp(a.z,vec3(.030,.205,.185),vec3(.36,.115,.060),vec3(.035,.060,.205));
    vec3 mid =ramp(a.z,vec3(.060,.375,.325),vec3(.655,.265,.130),vec3(.095,.170,.440));
    vec3 lite=ramp(a.z,vec3(.250,.610,.510),vec3(.850,.470,.250),vec3(.260,.400,.740));
    vec3 foam=ramp(a.z,vec3(.80,.945,.860),vec3(.985,.865,.690),vec3(.780,.860,.985));
    vec3 c=mix(deep,mid,smoothstep(-.42,-.22,lum));
    c=mix(c,lite,smoothstep(.34,.50,lum)*.8);
    c=mix(c,foam,smoothstep(.86,.98,lum)*.85);
    float sh=smoothstep(-min(26.,a.y*.42),0.,d);c=mix(c,mix(lite,foam,.45),sh*.55*step(.02,1.-smoothstep(300.,900.,a.y)));
    for(int i=0;i<8;i++){vec4 s=uStone[i];if(s.z<1.)continue;vec2 q=p-s.xy;float an=atan(q.y,q.x);
      float r=length(q*vec2(1.,1.12))+sin(an*3.+s.x)*s.z*.06+sin(an*5.+s.y)*s.z*.035;
      float in1=1.-smoothstep(s.z*.80-1.,s.z*.80+1.,r);
      float ha=smoothstep(.1,.5,sin((q.x*.8+q.y)*.75)*.5+.5)*smoothstep(-.3,.7,dot(normalize(q+.01),vec2(.5,.8)));
      vec3 st=mix(vec3(.80,.835,.79),vec3(.12,.19,.17),ha*.8);
      c=mix(c,st,in1);c=mix(c,vec3(.05,.10,.09),(1.-smoothstep(1.,2.2,abs(r-s.z*.80)))*.9);
      float rg=r-s.w;c=mix(c,foam,(1.-smoothstep(0.,2.,abs(rg)))*max(0.,1.-s.w/240.)*step(s.z,r)*.8);}
    float edge=1.-smoothstep(-1.5,1.5,d);
    o=vec4(mix(land,c,edge),1);
  }`;

  /* dòng thế trong khung mở đầu: giải Laplace cho hàm dòng, mỗi chữ là một vật cản */
  function solve(W, H, pathAt, title, scale) {
    const cs = Math.max(4, W / 300), nx = Math.ceil(W / cs), ny = Math.ceil(H / cs), N = nx * ny;
    const psi = new Float32Array(N), fix = new Uint8Array(N), lab = new Int32Array(N);
    const cv = document.createElement('canvas'); cv.width = nx; cv.height = ny; const g = cv.getContext('2d', { willReadFrequently: true });
    g.scale(1 / cs, 1 / cs); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = cs * 1.6; g.lineJoin = 'round'; g.textBaseline = 'alphabetic';
    title.forEach(t => { g.font = t.font; if ('letterSpacing' in g) g.letterSpacing = t.ls; g.fillText(t.text, t.x, t.y); g.strokeText(t.text, t.x, t.y); });
    const im = g.getImageData(0, 0, nx, ny).data;
    const vert = W < 760;
    for (let j = 0; j < ny; j++) {
      const y = (j + .5) * cs, c = pathAt(y);
      for (let i = 0; i < nx; i++) {
        const k = j * nx + i, x = (i + .5) * cs, s = (x - c[0]) / c[1];
        psi[k] = vert ? Math.min(1, Math.max(0, .5 + s * .5)) : 0;
        if (s < -1) { psi[k] = 0; fix[k] = 1; } else if (s > 1) { psi[k] = 1; fix[k] = 1; }
      }
    }
    for (let j = 0; j < ny; j++) {
      const l = j * nx, r = l + nx - 1, v = 1 - (j + .5) / ny * 1.18;
      if (!vert) { psi[l] = Math.max(0, v); fix[l] = 1; psi[r] = 1; fix[r] = 1; }
      else { fix[l] = fix[r] = 1; psi[l] = 0; psi[r] = 1; }
    }
    const bot = pathAt(H);
    for (let i = 0; i < nx; i++) {
      const s = ((i + .5) * cs - bot[0]) / bot[1];
      psi[i] = vert ? (i + .5) / nx : 1; fix[i] = 1;
      const k = (ny - 1) * nx + i; psi[k] = Math.min(1, Math.max(0, .5 + s * .5)); fix[k] = 1;
    }
    const relax = n => { const w = 1.86; for (let q = 0; q < n; q++) for (let j = 1; j < ny - 1; j++) for (let i = 1, k = j * nx + 1; i < nx - 1; i++, k++) if (!fix[k]) psi[k] += w * ((psi[k - 1] + psi[k + 1] + psi[k - nx] + psi[k + nx]) * .25 - psi[k]); };
    relax(140);
    let id = 0; const st = [];
    for (let k0 = 0; k0 < N; k0++) {
      if (lab[k0] || im[k0 * 4 + 3] < 110) continue;
      id++; let sum = 0, cnt = 0; const cells = []; st.push(k0); lab[k0] = id;
      while (st.length) { const k = st.pop(); cells.push(k); sum += psi[k]; cnt++; const i = k % nx;
        for (const n of [i ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, k - nx, k + nx]) if (n >= 0 && n < N && !lab[n] && im[n * 4 + 3] >= 110) { lab[n] = id; st.push(n); } }
      const m = sum / cnt; cells.forEach(k => { psi[k] = m; fix[k] = 1; });
    }
    relax(170);
    const out = new Float32Array(N * 4); let avg = 0, ac = 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, x0 = i ? k - 1 : k, x1 = i < nx - 1 ? k + 1 : k, y0 = j ? k - nx : k, y1 = j < ny - 1 ? k + nx : k;
      const vx = -(psi[y1] - psi[y0]), vy = psi[x1] - psi[x0]; out[k * 4] = vx; out[k * 4 + 1] = vy;
      const m = Math.hypot(vx, vy); if (m > 1e-5) { avg += m; ac++; }
    }
    avg /= ac || 1; for (let k = 0; k < N * 4; k++) out[k] /= avg;
    return { nx, ny, data: out };
  }

  function layout() {
    const W = document.documentElement.clientWidth, narrow = W < 900, H = document.documentElement.scrollHeight, pts = [];
    document.querySelectorAll('[data-rv]').forEach(el => {
      if ((narrow ? el.dataset.rm : el.dataset.rv) === '-') return;
      const v = ((narrow && el.dataset.rm) || el.dataset.rv).split(' ').map(Number), r = el.getBoundingClientRect(), at = v[3] === undefined ? .5 : v[3];
      const K = Math.min(W, 1440), mid = !narrow && el.closest('.wks,.bon'); /* màn rộng: khúc giữa giữ nguyên biên độ để không lấn vào chữ */
      pts.push([r.top + scrollY + r.height * at, mid ? W / 2 + (v[0] - .5) * K : v[0] * W, Math.max(narrow ? 5 : 8, v[1] * (v[1] < .2 ? K : W)), v[2]]);
    });
    pts.sort((a, b) => a[0] - b[0]);
    const tex = new Float32Array(2048 * 4); let i = 0;
    const sec = (k, c) => (pts[k + 1][c] - pts[k][c]) / Math.max(1, pts[k + 1][0] - pts[k][0]);
    const tan = (k, c) => { if (!k || k === pts.length - 1) return 0; const a = sec(k - 1, c), b = sec(k, c); if (a * b <= 0) return 0; const t = (a + b) / 2, l = 2.4 * Math.min(Math.abs(a), Math.abs(b)); return Math.sign(t) * Math.min(Math.abs(t), l); };
    const m = pts.map((p, k) => [0, tan(k, 1), tan(k, 2), 0]);
    const at = y => {
      if (y <= pts[0][0]) return [pts[0][1], pts[0][2], pts[0][3]];
      const L = pts[pts.length - 1]; if (y >= L[0]) return [L[1], L[2], L[3]];
      let k = 0; while (k < pts.length - 2 && pts[k + 1][0] < y) k++;
      const a = pts[k], b = pts[k + 1], h = b[0] - a[0], t = h ? (y - a[0]) / h : 0, t2 = t * t, t3 = t2 * t;
      const H4 = c => (2 * t3 - 3 * t2 + 1) * a[c] + (t3 - 2 * t2 + t) * h * m[k][c] + (-2 * t3 + 3 * t2) * b[c] + (t3 - t2) * h * m[k + 1][c];
      return [H4(1), Math.max(Math.min(a[2], b[2]) * .8, H4(2)), a[3] + (b[3] - a[3]) * t];
    };
    for (i = 0; i < 2048; i++) { const v = at(i / 2047 * H); tex.set(v, i * 4); }
    return { W, H, at, tex, narrow };
  }

  function start(canvas, opt) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.keep });
    if (!gl) return null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(x)); return null; } return x; };
    const v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) return null;
    const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); const U = {}; ['uRes', 'uDpr', 'uScroll', 'uTime', 'uPage', 'uHero', 'uMobile', 'uSteps', 'uPath', 'uVel', 'uNoise', 'uStone', 'uCur'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
    gl.bindVertexArray(gl.createVertexArray());
    const mk = (unit, filt, wrap) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); [[gl.TEXTURE_MIN_FILTER, filt], [gl.TEXTURE_MAG_FILTER, filt], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]].forEach(a => gl.texParameteri(gl.TEXTURE_2D, a[0], a[1])); return t; };
    mk(0, gl.NEAREST, gl.CLAMP_TO_EDGE); mk(1, gl.LINEAR, gl.CLAMP_TO_EDGE); mk(2, gl.LINEAR, gl.REPEAT);
    /* nhiễu: R hạt mịn, G mây mềm lặp được */
    (function () {
      const n = 256, d = new Uint8Array(n * n * 4); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      const oct = [4, 8, 16, 32].map(c => ({ c, g: Float32Array.from({ length: c * c }, rnd) }));
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        let a = 0, w = 0; oct.forEach(({ c, g }, q) => { const fx = x / n * c, fy = y / n * c, i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v), G = (p, r) => g[(r % c) * c + p % c], k = 1 / (1 << q); a += k * ((G(i, j) * (1 - su) + G(i + 1, j) * su) * (1 - sv) + (G(i, j + 1) * (1 - su) + G(i + 1, j + 1) * su) * sv); w += k; });
        const k = (y * n + x) * 4; d[k] = rnd() * 255; d[k + 1] = a / w * 255; d[k + 3] = 255;
      }
      gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    })();
    gl.uniform1i(U.uPath, 0); gl.uniform1i(U.uVel, 1); gl.uniform1i(U.uNoise, 2);
    let L, heroH = 0, dpr = 1, q = 1, steps = 13, t0 = 0, last = 0, raf = 0, dirty = true, slow = 0, cnt = 0;
    const stones = new Float32Array(32), sT = new Float64Array(8); let sn = 0; const cur = { x: -999, y: -999, tx: 0, ty: 0, r: 0, tr: 0 };
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    function measure() {
      L = layout(); heroH = opt.hero.offsetHeight + opt.hero.offsetTop;
      gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 2048, 1, 0, gl.RGBA, gl.FLOAT, L.tex);
      const T = opt.title(); const S = solve(L.W, heroH, L.at, T);
      gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, S.nx, S.ny, 0, gl.RGBA, gl.FLOAT, S.data);
      size(); if (opt.onLayout) opt.onLayout(L);
    }
    function size() {
      dpr = Math.min(devicePixelRatio || 1, L.narrow ? 2 : 1.6) * q; const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } gl.viewport(0, 0, w, h); dirty = true;
    }
    function draw(now) {
      gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform1f(U.uDpr, dpr); gl.uniform1f(U.uScroll, scrollY); gl.uniform1f(U.uTime, reduce.matches ? 4 : now / 1000); gl.uniform1f(U.uPage, L.H); gl.uniform1f(U.uHero, heroH); gl.uniform1f(U.uMobile, L.narrow ? 1 : 0); gl.uniform1i(U.uSteps, steps);
      for (let i = 0; i < 8; i++) if (sT[i]) { const a = Math.min(1, (now - sT[i]) / 500); stones[i * 4 + 2] = stones[i * 4 + 2] && (1 - Math.pow(1 - a, 3)) * (30 + (i * 11) % 23); if (!stones[i * 4 + 2]) stones[i * 4 + 2] = .01; stones[i * 4 + 3] = reduce.matches ? 400 : (now - sT[i]) * .13; }
      gl.uniform4fv(U.uStone, stones); gl.uniform3f(U.uCur, cur.x, cur.y, cur.r); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function loop(now) {
      raf = requestAnimationFrame(loop); if (document.hidden || !L) return;
      const dt = now - last; last = now;
      cur.x += (cur.tx - cur.x) * .14; cur.y += (cur.ty - cur.y) * .14; cur.r += (cur.tr - cur.r) * .08;
      if (reduce.matches && !dirty) return; dirty = false; draw(now);
      if (dt < 200 && ++cnt > 30) { slow = slow * .95 + dt * .05; if (cnt % 60 === 0 && slow > 24 && q > .55) { q *= .8; steps = Math.max(9, steps - 2); size(); } }
    }
    slow = 16; let rt; const re = () => { clearTimeout(rt); rt = setTimeout(measure, 160); };
    measure(); addEventListener('resize', re); addEventListener('scroll', () => { dirty = true; }, { passive: true });
    let ph = document.documentElement.scrollHeight; new ResizeObserver(() => { const h = document.documentElement.scrollHeight; if (h !== ph) { ph = h; re(); } }).observe(document.body);
    const inWater = (x, y) => { const c = L.at(y); return Math.abs(x - c[0]) < c[1] * .96; };
    if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { const y = e.clientY + scrollY; if (cur.tr === 0) { cur.x = e.clientX; cur.y = y; } cur.tx = e.clientX; cur.ty = y; cur.tr = inWater(e.clientX, y) ? Math.min(46, L.at(y)[1] * .5) : 0; }, { passive: true });
    addEventListener('click', e => {
      if (e.target.closest('a,button,dialog,summary,input,.sheet,.ln,h2,h3,p,li,td,figure')) return; const y = e.clientY + scrollY; if (!inWater(e.clientX, y)) return;
      const i = sn++ % 8; stones[i * 4] = e.clientX; stones[i * 4 + 1] = y; stones[i * 4 + 2] = .01; sT[i] = performance.now(); dirty = true; if (opt.onStone) opt.onStone(sn);
      if (reduce.matches) { let k = 0; const go = () => { dirty = true; if (++k < 40) requestAnimationFrame(go); }; go(); }
    });
    raf = requestAnimationFrame(loop);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); document.documentElement.classList.add('no-gl'); });
    return { measure, layout: () => L };
  }
  return { start, layout };
})();
