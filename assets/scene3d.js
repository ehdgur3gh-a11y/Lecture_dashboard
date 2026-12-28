/* =========================================================
   3D 장면 — 외부 라이브러리 없이 WebGL2로 그림
   S3D.slope(칸) : 7회차 경사 하강법 산골짜기
   S3D.farm(칸)  : 22회차 스마트팜 온실
   WebGL2가 안 되는 기기에서는 null을 돌려줌 → app.js가 평면 그림을 대신 보여 줌
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 행렬 (열 우선 4×4) ---------- */
  function mul(a, b) {
    var o = new Float32Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  }
  function T(x, y, z) { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); }
  function S(x, y, z) { return new Float32Array([x, 0, 0, 0, 0, y == null ? x : y, 0, 0, 0, 0, z == null ? x : z, 0, 0, 0, 0, 1]); }
  function RX(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }
  function RY(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }
  function RZ(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
  function M() { var o = arguments[0]; for (var i = 1; i < arguments.length; i++) o = mul(o, arguments[i]); return o; }
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function lookAt(e, t) {
    var z = norm(sub(e, t)), x = norm(cross([0, 1, 0], z)), y = cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  }
  function persp(f, asp, n, r) { var k = 1 / Math.tan(f / 2); return new Float32Array([k / asp, 0, 0, 0, 0, k, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]); }
  function ortho(w, n, r) { return new Float32Array([1 / w, 0, 0, 0, 0, 1 / w, 0, 0, 0, 0, -2 / (r - n), 0, 0, 0, -(r + n) / (r - n), 1]); }
  function hex(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
  function mix(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rand(seed) { return function () { seed = seed * 16807 % 2147483647; return (seed - 1) / 2147483646; }; }

  /* ---------- 도형: [x,y,z, nx,ny,nz, r,g,b] × 꼭짓점 ---------- */
  var W1 = [1, 1, 1];
  function tri(o, a, b, c, col, na, nb, nc) {
    var n = na ? null : norm(cross(sub(b, a), sub(c, a)));
    [[a, na], [b, nb], [c, nc]].forEach(function (v) { var m = v[1] || n; o.push(v[0][0], v[0][1], v[0][2], m[0], m[1], m[2], col[0], col[1], col[2]); });
  }
  function quad(o, a, b, c, d, col) { tri(o, a, b, c, col); tri(o, a, c, d, col); }
  function box(w, h, d, col) { // 가운데가 원점
    var o = [], x = w / 2, y = h / 2, z = d / 2; col = col || W1;
    var p = [[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z], [-x, -y, -z], [x, -y, -z], [x, y, -z], [-x, y, -z]];
    [[0, 1, 2, 3], [5, 4, 7, 6], [3, 2, 6, 7], [4, 5, 1, 0], [1, 5, 6, 2], [4, 0, 3, 7]].forEach(function (f) { quad(o, p[f[0]], p[f[1]], p[f[2]], p[f[3]], col); });
    return o;
  }
  function cyl(r0, r1, h, n, col) { // 바닥이 y=0, 아래 반지름 r0 → 위 반지름 r1
    var o = [], k = (r0 - r1) / h; col = col || W1;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      var na = norm([ca, k, sa]), nb = norm([cb, k, sb]);
      var p = [r0 * ca, 0, r0 * sa], q = [r0 * cb, 0, r0 * sb], u = [r1 * ca, h, r1 * sa], v = [r1 * cb, h, r1 * sb];
      tri(o, p, u, q, col, na, na, nb);
      if (r1 > 0) { tri(o, q, u, v, col, nb, na, nb); tri(o, [0, h, 0], v, u, col); }
      tri(o, [0, 0, 0], p, q, col);
    }
    return o;
  }
  function ball(r, n, col, sy) {
    var o = [], m = Math.max(4, n >> 1); col = col || W1; sy = sy || 1;
    function p(i, j) { var a = i / n * Math.PI * 2, b = j / m * Math.PI; return [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; }
    function q(v) { return [v[0] * r, v[1] * r * sy, v[2] * r]; }
    function nn(v) { return norm([v[0], v[1] / sy, v[2]]); }
    for (var j = 0; j < m; j++) for (var i = 0; i < n; i++) {
      var a = p(i, j), b = p(i + 1, j), c = p(i + 1, j + 1), d = p(i, j + 1);
      if (j > 0) tri(o, q(a), q(b), q(c), col, nn(a), nn(b), nn(c));
      if (j < m - 1) tri(o, q(a), q(c), q(d), col, nn(a), nn(c), nn(d));
    }
    return o;
  }
  function put(out, geo, m, col) { // 도형을 옮겨서 큰 도형 하나로 합치기
    for (var i = 0; i < geo.length; i += 9) {
      var x = geo[i], y = geo[i + 1], z = geo[i + 2], a = geo[i + 3], b = geo[i + 4], c = geo[i + 5];
      var n = norm([m[0] * a + m[4] * b + m[8] * c, m[1] * a + m[5] * b + m[9] * c, m[2] * a + m[6] * b + m[10] * c]);
      out.push(m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14], n[0], n[1], n[2]);
      if (col) out.push(col[0], col[1], col[2]); else out.push(geo[i + 6], geo[i + 7], geo[i + 8]);
    }
    return out;
  }

  /* ---------- 셰이더 ---------- */
  var VS = '#version 300 es\nlayout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 c;uniform mat4 VP,MM,LP;out vec3 vN,vC,vW;out vec4 vL;' +
    'void main(){vec4 w=MM*vec4(p,1.);vW=w.xyz;vN=mat3(MM)*n;vC=c;vL=LP*w;gl_Position=VP*w;}';
  var FS = '#version 300 es\nprecision highp float;precision highp sampler2DShadow;in vec3 vN,vC,vW;in vec4 vL;uniform vec4 tint;uniform vec3 sun,eye,sunC,sky,gnd;uniform float emit,spec;uniform sampler2DShadow sh;out vec4 o;' +
    'void main(){vec3 N=normalize(vN),V=normalize(eye-vW);if(dot(N,V)<0.)N=-N;vec3 b=pow(vC*tint.rgb,vec3(2.2));float d=max(dot(N,sun),0.);' +
    'vec3 s=vL.xyz*.5+.5;float k=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)k+=texture(sh,vec3(s.xy+vec2(i,j)*.0009,s.z-.0022));k/=9.;' +
    'vec3 c=b*(mix(gnd,sky,N.y*.5+.5)+sunC*d*k)+sunC*spec*k*pow(max(dot(N,normalize(sun+V)),0.),48.);c=mix(c,b,emit);' +
    'o=vec4(pow(min(c,vec3(1.)),vec3(.4545))*tint.a,tint.a);}';
  var VD = '#version 300 es\nlayout(location=0) in vec3 p;uniform mat4 VP,MM;void main(){gl_Position=VP*MM*vec4(p,1.);}';
  var FD = '#version 300 es\nprecision mediump float;void main(){}';
  var VP_ = '#version 300 es\nlayout(location=0) in vec4 p;layout(location=1) in vec4 c;layout(location=2) in float s;uniform mat4 VP;uniform float H;out vec4 vC;out float vS;void main(){gl_Position=VP*vec4(p.xyz,1.);gl_PointSize=p.w*H/gl_Position.w;vC=c;vS=s;}';
  var FP = '#version 300 es\nprecision mediump float;in vec4 vC;in float vS;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float a=vC.a*(1.-smoothstep(vS,1.,d));o=vec4(vC.rgb*a,a);}';

  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 무대: 캔버스·카메라·그림자·그리기 ---------- */
  function Stage(host, o) {
    var cv = document.createElement('canvas'), gl;
    try { gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }); } catch (e) { }
    if (!gl) return null;
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', o.label || '');
    host.appendChild(cv);
    var st = { yaw: o.yaw, pitch: o.pitch, sunC: [1.05, .98, .86], sky: [.46, .52, .62], gnd: [.3, .28, .25], frame: null, labels: [] };
    var P, meshes = [], fbo, tex, ptBuf, ptVao, SM = 1536, lost = false, W = 0, H = 0, quality = 1;
    function prog(v, f) {
      var p = gl.createProgram();
      [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s); });
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('3D 셰이더 오류: ' + gl.getProgramInfoLog(p));
      var u = {}; for (var i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { var nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
      return { p: p, u: u };
    }
    function upload(m) {
      m.vao = gl.createVertexArray(); gl.bindVertexArray(m.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, m.data, gl.STATIC_DRAW);
      for (var i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); }
      gl.bindVertexArray(null);
    }
    function init() {
      P = { main: prog(VS, FS), depth: prog(VD, FD), pts: prog(VP_, FP) };
      tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      ptVao = gl.createVertexArray(); gl.bindVertexArray(ptVao); ptBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf);
      [[0, 4, 0], [1, 4, 16], [2, 1, 32]].forEach(function (a) { gl.enableVertexAttribArray(a[0]); gl.vertexAttribPointer(a[0], a[1], gl.FLOAT, false, 36, a[2]); });
      gl.bindVertexArray(null);
      meshes.forEach(upload);
    }
    st.mesh = function (arr) { var m = { data: new Float32Array(arr), n: arr.length / 9 }; meshes.push(m); if (!lost) upload(m); return m; };

    var view, sunDir = norm(o.sun || [.5, 1, .45]), items, pts;
    st.draw = function (mesh, m, x) { items.push({ g: mesh, m: m || T(0, 0, 0), x: x || {} }); };
    st.point = function (x, y, z, size, col, a, soft) { pts.push(x, y, z, size, col[0], col[1], col[2], a, soft == null ? 0 : soft); };
    function size() {
      var d = Math.min(window.devicePixelRatio || 1, 2) * quality, w = Math.round(host.clientWidth * d), h = Math.round(host.clientHeight * d);
      if (!w || !h) return false;
      if (w !== W || h !== H) { W = cv.width = w; H = cv.height = h; }
      return true;
    }
    function render(dt, t) {
      items = []; pts = [];
      var busy = st.frame ? st.frame(dt, t) : false;
      var asp = W / H, dist = o.dist * Math.max(1, (o.aspect || 1.6) / asp), cp = Math.cos(st.pitch);
      var eye = [o.target[0] + dist * cp * Math.sin(st.yaw), o.target[1] + dist * Math.sin(st.pitch), o.target[2] + dist * cp * Math.cos(st.yaw)];
      var proj = persp(o.fov || .5, asp, 1, 60);
      view = mul(proj, lookAt(eye, o.target));
      var L = mul(ortho(o.radius, 1, 40), lookAt([o.target[0] + sunDir[0] * 20, o.target[1] + sunDir[1] * 20, o.target[2] + sunDir[2] * 20], o.target));
      // 1) 그림자
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, SM, SM); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(P.depth.p); gl.uniformMatrix4fv(P.depth.u.VP, false, L);
      items.forEach(function (i) { if (i.x.cast === false || (i.x.a != null && i.x.a < 1 && !i.x.cast)) return; gl.uniformMatrix4fv(P.depth.u.MM, false, i.m); gl.bindVertexArray(i.g.vao); gl.drawArrays(gl.TRIANGLES, 0, i.g.n); });
      // 2) 장면 (불투명 → 반투명)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      var u = P.main.u; gl.useProgram(P.main.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.sh, 0);
      gl.uniformMatrix4fv(u.VP, false, view); gl.uniformMatrix4fv(u.LP, false, L); gl.uniform3fv(u.sun, sunDir); gl.uniform3fv(u.eye, eye);
      gl.uniform3fv(u.sunC, st.sunC); gl.uniform3fv(u.sky, st.sky); gl.uniform3fv(u.gnd, st.gnd);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      [false, true].forEach(function (glass) {
        if (glass) { gl.enable(gl.BLEND); gl.depthMask(false); }
        items.forEach(function (i) {
          var a = i.x.a == null ? 1 : i.x.a; if ((a < 1) !== glass || a <= 0) return;
          var c = i.x.c || W1; gl.uniform4f(u.tint, c[0], c[1], c[2], a); gl.uniform1f(u.emit, i.x.emit || 0); gl.uniform1f(u.spec, i.x.spec || 0);
          gl.uniformMatrix4fv(u.MM, false, i.m); gl.bindVertexArray(i.g.vao); gl.drawArrays(gl.TRIANGLES, 0, i.g.n);
        });
      });
      // 3) 물방울·안개 같은 작은 점
      if (pts.length) {
        gl.useProgram(P.pts.p); gl.uniformMatrix4fv(P.pts.u.VP, false, view); gl.uniform1f(P.pts.u.H, H * proj[5] / 2);
        gl.bindVertexArray(ptVao); gl.bindBuffer(gl.ARRAY_BUFFER, ptBuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.DYNAMIC_DRAW); gl.drawArrays(gl.POINTS, 0, pts.length / 9);
      }
      gl.depthMask(true); gl.bindVertexArray(null);
      // 4) 이름표 위치
      var w = host.clientWidth, h = host.clientHeight;
      st.labels.forEach(function (l) {
        l.el.classList.toggle('on', !!l.on); if (!l.on) return;
        var p = l.at, q = view, cw = q[3] * p[0] + q[7] * p[1] + q[11] * p[2] + q[15];
        var x = ((q[0] * p[0] + q[4] * p[1] + q[8] * p[2] + q[12]) / cw * .5 + .5) * w, y = (.5 - (q[1] * p[0] + q[5] * p[1] + q[9] * p[2] + q[13]) / cw * .5) * h;
        var hw = l.el.offsetWidth / 2 + 4, hh = l.el.offsetHeight + 4;
        l.el.style.transform = 'translate(' + clamp(x, hw, Math.max(hw, w - hw)).toFixed(1) + 'px,' + clamp(y, hh, h - 4).toFixed(1) + 'px) translate(-50%,-100%)';
      });
      return busy;
    }
    st.label = function (text, at, cls) { var e = document.createElement('span'); e.className = 's3d-lab' + (cls ? ' ' + cls : ''); e.innerHTML = text; host.appendChild(e); var l = { el: e, at: at, on: false }; st.labels.push(l); return l; };

    // 화면에 보일 때만, 움직일 것이 있을 때만 그림
    var raf = 0, last = 0, time = 0, visible = false, slowN = 0;
    function loop(now) {
      raf = 0; if (!visible || lost || !size()) { last = 0; return; }
      var gap = last ? now - last : 16, dt = Math.min(gap / 1000, .05); last = now; time += dt;
      // 느린 컴퓨터: 초당 22장보다 느린 상태가 이어지면 화질을 한 단계씩 낮춤
      if (gap > 45 && gap < 400) { if (++slowN > 24 && quality > .5) { quality -= .25; slowN = 0; } } else if (slowN) slowN--;
      if (render(dt, time)) raf = requestAnimationFrame(loop); else last = 0;
    }
    st.wake = function () { if (!raf && visible && !lost) raf = requestAnimationFrame(loop); };
    new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; st.wake(); }).observe(host);
    if (window.ResizeObserver) new ResizeObserver(function () { st.wake(); }).observe(host); else window.addEventListener('resize', st.wake);
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; });
    cv.addEventListener('webglcontextrestored', function () { lost = false; init(); st.wake(); });
    // 끌어서 돌려 보기
    var drag = null;
    cv.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY, st.yaw, st.pitch]; try { cv.setPointerCapture(e.pointerId); } catch (x) { } host.classList.add('drag'); });
    cv.addEventListener('pointermove', function (e) {
      if (!drag) return;
      st.yaw = drag[2] - (e.clientX - drag[0]) * .008; if (o.yawLim) st.yaw = clamp(st.yaw, o.yaw - o.yawLim, o.yaw + o.yawLim);
      if (e.pointerType === 'mouse') st.pitch = clamp(drag[3] + (e.clientY - drag[1]) * .006, .12, 1.2);
      st.wake();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { drag = null; host.classList.remove('drag'); }); });
    try { init(); } catch (e) { if (window.console) console.warn(e); host.removeChild(cv); return null; }
    return st;
  }

  /* =========================================================
     7회차: 산골짜기 (높이 = 손실, 위치 = 가중치 두 개)
     손실 L(x, z) = ½(x² + 0.35z²) — 공은 진짜 경사 하강법으로 움직임
     ========================================================= */
  var A = 1, B = .35, EDGE = 3.3, HS = .42, R = .24;
  function loss(x, z) { return .5 * (A * x * x + B * z * z); }
  var SLOPE = { start: [2, 1.2], steps: 12, edge: EDGE, loss: loss, next: function (p, lr) { return [p[0] - lr * A * p[0], p[1] - lr * B * p[1]]; } };

  function slope(host) {
    var st = Stage(host, { label: '골짜기 모양의 산에서 빨간 공이 가장 낮은 곳의 깃발을 향해 내려가는 3D 그림', yaw: .34, pitch: .66, yawLim: 1.3, dist: 16.6, fov: .5, target: [0, .62, 0], radius: 6, sun: [-.55, 1, .5], aspect: 1.75 });
    if (!st) return null;
    var hy = function (x, z) { return loss(x, z) * HS; }, rd = rand(11);
    var stops = [[0, hex('#8fce62')], [.7, hex('#6db554')], [1.9, hex('#8aa556')], [2.7, hex('#a08a6a')], [3.9, hex('#8f8078')], [4.7, hex('#f3f6fb')], [9, hex('#ffffff')]];
    function shade(l) { for (var i = 1; i < stops.length; i++) if (l <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (l - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0])); return stops[stops.length - 1][1]; }
    var g = [], N = 34, d = EDGE * 2 / N, V = [];
    for (var i = 0; i <= N; i++) { V[i] = []; for (var j = 0; j <= N; j++) { var x = -EDGE + i * d, z = -EDGE + j * d; if (i && i < N) x += (rd() - .5) * d * .5; if (j && j < N) z += (rd() - .5) * d * .5; V[i][j] = [x, hy(x, z), z]; } }
    function face(a, b, c) { var l = (a[1] + b[1] + c[1]) / 3 / HS + (rd() - .5) * .35, k = .95 + rd() * .1; tri(g, a, b, c, shade(Math.max(0, l)).map(function (v) { return Math.min(1, v * k); })); }
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) { var a = V[i][j], b = V[i + 1][j], c = V[i + 1][j + 1], e = V[i][j + 1]; if ((i + j) % 2) { face(a, b, c); face(a, c, e); } else { face(a, b, e); face(b, c, e); } }
    var base = -.5, dirt = [hex('#a97b55'), hex('#8d6243')];
    function wall(p, q) { var m0 = p[1] * .45 + base * .55, m1 = q[1] * .45 + base * .55; quad(g, p, q, [q[0], m1, q[2]], [p[0], m0, p[2]], dirt[0]); quad(g, [p[0], m0, p[2]], [q[0], m1, q[2]], [q[0], base, q[2]], [p[0], base, p[2]], dirt[1]); }
    for (i = 0; i < N; i++) { wall(V[i][0], V[i + 1][0]); wall(V[i][N], V[i + 1][N]); wall(V[0][i], V[0][i + 1]); wall(V[N][i], V[N][i + 1]); }
    // 나무 (공이 지나는 길은 비워 둠)
    var tree = put(put(put([], cyl(.05, .04, .2, 6, hex('#7a5236')), T(0, 0, 0)), cyl(.24, 0, .42, 7, hex('#2f7d46')), T(0, .14, 0)), cyl(.18, 0, .36, 7, hex('#3b9455')), T(0, .38, 0));
    for (i = 0; i < 220; i++) { x = (rd() * 2 - 1) * 2.35; z = -3.05 + rd() * 6.1; var l = loss(x, z); if ((z > -1 && z < 2.45) || l < .3 || l > 2.9 || rd() < .62) continue; var k = .75 + rd() * .6; put(g, tree, M(T(x, hy(x, z) - .02, z), S(k))); }
    var land = st.mesh(g);
    var flag = st.mesh(put(put([], cyl(.03, .03, .95, 8, hex('#f5f5f5')), T(0, 0, 0)), box(.46, .27, .03, hex('#ffb703')), T(.25, .8, 0)));
    var ballM = st.mesh(put(put([], ball(R, 26, hex('#ef3b4e')), T(0, 0, 0)), cyl(R * 1.006, R * 1.006, .07, 26, hex('#ffffff')), T(0, -.035, 0)));
    var dotM = st.mesh(ball(.09, 10)), shine = [1, 1, 1];
    var pos = SLOPE.start.slice(), from = pos, to = pos, t = 0, path = [], trail = [], run = null, spin = T(0, 0, 0), y = hy(pos[0], pos[1]) + R, fall = 0;
    var tag = st.label('', [0, 0, 0], 'val'), goal = st.label('🚩 손실이 가장 작은 곳', [0, 1.05, 0]);
    goal.on = true; tag.on = true;
    function say(p, out) { tag.el.innerHTML = out ? '산 밖으로!' : '손실 <b>' + loss(p[0], p[1]).toFixed(2) + '</b>'; }
    say(pos);
    function reset() { pos = SLOPE.start.slice(); path = []; trail = [pos.slice()]; t = 0; fall = 0; y = hy(pos[0], pos[1]) + R; say(pos); }
    st.frame = function (dt) {
      var busy = false;
      if (run) {
        busy = true;
        if (!path.length) { path.push(1); from = pos.slice(); to = SLOPE.next(from, run.lr); t = 0; }
        var len = Math.hypot(to[0] - from[0], to[1] - from[1]), dur = clamp(.3 + len * .09, .34, .72);
        t = reduced ? 1 : Math.min(1, t + dt / dur);
        var far = clamp((len - 1) / 1.2, 0, 1), x0 = pos[0], z0 = pos[1];
        pos = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
        var out = Math.abs(to[0]) > EDGE, y0 = hy(from[0], from[1]), y1 = out ? hy(EDGE, to[1]) + .1 : hy(to[0], to[1]);
        y = (hy(pos[0], pos[1]) * (1 - far) + (y0 + (y1 - y0) * t) * far) + R + 4 * t * (1 - t) * .75 * far;
        var dx = pos[0] - x0, dz = pos[1] - z0; spin = M(RZ(-dx / R), RX(dz / R), spin);
        if (t >= 1) {
          run.n++; if (!out) trail.push(to.slice()); say(to, out); from = to; to = SLOPE.next(from, run.lr); t = 0;
          var r = run; if (out || run.n >= SLOPE.steps) { run = null; fall = out ? .01 : 0; }
          r.step(r.n, loss(from[0], from[1]), !run, out);
        }
      } else if (fall && y > -3) { fall += dt; pos[0] += Math.sign(pos[0]) * dt * 1.6; y -= fall * dt * 14; busy = true; }
      st.draw(land); st.draw(flag);
      if (!fall || y > -3) st.draw(ballM, M(T(pos[0], y, pos[1]), spin), { spec: .5 });
      trail.forEach(function (p, i) { st.draw(dotM, M(T(p[0], hy(p[0], p[1]) + .02, p[1]), S(1, .55, 1)), { c: shine, emit: .75, cast: false }); });
      tag.at = [pos[0], Math.max(y, .2) + R + .12, pos[1]];
      goal.on = Math.hypot(pos[0], pos[1]) > .85;
      return busy;
    };
    trail = [pos.slice()];
    return { run: function (lr, step) { reset(); run = { lr: lr, n: 0, step: step }; st.wake(); }, stage: st };
  }

  /* =========================================================
     22회차: 스마트팜 온실
     env = 센서 값(온도·토양 수분·습도), dev = 자동 제어 판단으로 켜진 장치
     ========================================================= */
  function farm(host) {
    var st = Stage(host, { label: '토마토가 자라는 유리 온실. 천창·차광막·환기팬·관수·난방 장치가 판단 결과에 따라 움직이는 3D 그림', yaw: .62, pitch: .4, yawLim: 1.1, dist: 21, fov: .42, target: [0, .95, 0], radius: 7.4, sun: [-.35, 1, .55], aspect: 1.5 });
    if (!st) return null;
    var X = 4, Z = 2.2, EV = 1.9, RG = 3.1, an = Math.atan2(RG - EV, Z), SL = Math.hypot(RG - EV, Z), VL = 1.05, rd = rand(5);
    var white = hex('#f4f7fb'), steel = hex('#c9d2de');
    // 땅
    var isle = st.mesh(put(put([], cyl(6, 6.2, .3, 56, W1), T(0, -.32, 0)), cyl(5.6, 6, .35, 56, [.62, .47, .36]), T(0, -.67, 0)));
    var bush = []; [[-4.9, 2.2], [-5.2, -.9], [-3.6, -4], [.6, -4.7], [3.7, -3.7], [5.3, -1.2]].forEach(function (p) { put(bush, cyl(.07, .06, .3, 6, hex('#7a5236')), T(p[0], 0, p[1])); put(bush, ball(.45 + rd() * .2, 9, hex('#4c9a55')), T(p[0], .65, p[1])); });
    var bushM = st.mesh(bush);
    // 뼈대
    var f = [], q = .075;
    [-Z, Z].forEach(function (z) { put(f, box(X * 2 + .1, .22, .14, hex('#b9c0ca')), T(0, .1, z)); put(f, box(X * 2, q, q, white), T(0, EV, z)); for (var x = -X; x <= X; x += 2) put(f, box(q, EV, q, white), T(x, EV / 2, z)); });
    [-X, X].forEach(function (x) { put(f, box(.14, .22, Z * 2, hex('#b9c0ca')), T(x, .1, 0)); put(f, box(q, RG, q, white), T(x, RG / 2, 0)); put(f, box(q, q, Z * 2, white), T(x, EV, 0)); });
    put(f, box(X * 2, .11, .11, white), T(0, RG, 0));
    for (var x = -X; x <= X; x += 2) [1, -1].forEach(function (s) { put(f, box(q, q, SL, white), M(T(x, (EV + RG) / 2, s * Z / 2), RX(s * an))); });
    var frameM = st.mesh(f);
    var inner = []; put(inner, box(X * 2 - .1, .04, Z * 2 - .1, hex('#d8cdbd')), T(0, .02, 0)); var floorM = st.mesh(inner);
    // 유리
    function pane(pts) { var o = []; for (var i = 1; i < pts.length - 1; i++) tri(o, pts[0], pts[i], pts[i + 1], W1); return o; }
    var gl1 = [], lo = SL - VL, ly = EV + (RG - EV) * lo / SL, lz = Z - Z * lo / SL;
    put(gl1, pane([[-X, .2, -Z], [X, .2, -Z], [X, EV, -Z], [-X, EV, -Z]]), T(0, 0, 0)); put(gl1, pane([[-X, EV, -Z], [X, EV, -Z], [X, RG, 0], [-X, RG, 0]]), T(0, 0, 0));
    put(gl1, pane([[-X, .2, -Z], [-X, .2, Z], [-X, EV, Z], [-X, RG, 0], [-X, EV, -Z]]), T(0, 0, 0)); var glassBack = st.mesh(gl1);
    var gl2 = []; put(gl2, pane([[-X, .2, Z], [X, .2, Z], [X, EV, Z], [-X, EV, Z]]), T(0, 0, 0)); put(gl2, pane([[-X, EV, Z], [X, EV, Z], [X, ly, lz], [-X, ly, lz]]), T(0, 0, 0));
    put(gl2, pane([[X, .2, -Z], [X, .2, Z], [X, EV, Z], [X, RG, 0], [X, EV, -Z]]), T(0, 0, 0)); var glassFront = st.mesh(gl2);
    var vf = []; [[0, .03], [0, VL - .03]].forEach(function (p) { put(vf, box(1.86, .06, .06, white), T(0, 0, p[1])); }); [-.9, 0, .9].forEach(function (x) { put(vf, box(.06, .06, VL, white), T(x, 0, VL / 2)); });
    var ventF = st.mesh(vf), ventG = st.mesh(pane([[-.93, 0, 0], [.93, 0, 0], [.93, 0, VL], [-.93, 0, VL]]));
    // 재배 베드·관수 호스
    var ROW = [-1.4, 0, 1.4], COL = [-3.2, -1.92, -.64, .64, 1.92, 3.2], bd = [], sl = [], hs = [];
    ROW.forEach(function (z) { put(bd, box(X * 2 - .7, .26, .66, hex('#e9edf3')), T(0, .17, z)); put(sl, box(X * 2 - .84, .06, .52, W1), T(0, .3, z)); put(hs, box(X * 2 - .8, .045, .045, hex('#2b3340')), T(0, .5, z + .24)); COL.forEach(function (x) { put(hs, box(.05, .1, .05, hex('#2b3340')), T(x, .46, z + .24)); }); });
    var bedM = st.mesh(bd), soilM = st.mesh(sl), hoseM = st.mesh(hs);
    // 토마토
    var pl = []; put(pl, cyl(.035, .025, 1.15, 6, hex('#4f8f3a')), T(0, 0, 0));
    for (var i = 0; i < 11; i++) { var ang = i * 2.4, h = .22 + i * .088, r = .29 - i * .011; put(pl, ball(.2 - i * .006, 7, i % 2 ? hex('#4caf50') : hex('#3c9645'), .34), M(T(0, h, 0), RY(ang), RZ(-.38), T(r * .72, 0, 0), S(1.25, 1, .72))); }
    var fr = []; [[.17, .42, .15], [-.16, .55, .16], [.05, .7, .23], [.2, .82, -.06], [-.19, .36, -.1]].forEach(function (p) { put(fr, ball(.085, 10, hex('#e8392f')), T(p[0], p[1], p[2])); });
    var plantM = st.mesh(pl), fruitM = st.mesh(fr);
    // 환기팬·난방기·커튼·해
    var FX = X + .02, FY = 1.12, FZ = -1.12, fan = [], bl = [];
    put(fan, box(.2, 1.24, 1.24, hex('#8794a6')), T(FX, FY, FZ)); put(fan, cyl(.55, .55, .05, 26, hex('#27303d')), M(T(FX + .085, FY, FZ), RZ(-Math.PI / 2)));
    var fanM = st.mesh(fan); for (i = 0; i < 4; i++) put(bl, box(.03, .46, .2, hex('#eef3f9')), M(RX(i * Math.PI / 2), T(0, .26, 0), RY(.35))); put(bl, ball(.1, 10, hex('#ffb703')), T(0, 0, 0)); var bladeM = st.mesh(bl);
    var ht = []; put(ht, box(1, .85, .62, hex('#e2632c')), T(0, .45, 0)); put(ht, cyl(.09, .09, .75, 10, steel), T(.28, .85, 0)); put(ht, cyl(.12, .12, .8, 10, steel), M(T(0, .45, -.2), RX(-Math.PI / 2))); var heatM = st.mesh(ht), grill = st.mesh(box(.62, .4, .04)), cube = st.mesh(box(1, 1, 1)), sunM = st.mesh(ball(.62, 20)), disc = st.mesh(cyl(1, 1, .02, 26));
    var HX = -2.7, HZ = 3.25;

    var env = { temp: 24, soil: 55, hum: 65 }, dev = {}, cur = { vent: 0, shade: 0, therm: 0, fog: 0, heat: 0, drip: 0, fan: 0, wet: .55, pud: 0, cold: 0, hot: 0, haze: 0, sag: 0, rev: 0 }, ph = 0, first = true;
    var LB = {
      vent: st.label('천창 열림', [-1, 3.75, 1]), shade: st.label('차광막', [-3.1, 2.05, 2.1]), therm: st.label('보온 커튼', [1.2, 2.05, 2.1]), fog: st.label('안개 분무', [2.2, 2.75, .8]),
      heat: st.label('난방기 가동', [HX, 1.95, HZ]), drip: st.label('점적 관수', [.7, .42, 2.3]), fan: st.label('환기팬 가동', [FX, 2.25, FZ]), drain: st.label('관수 중지 · 배수', [1.1, .42, 2.3])
    };
    function sync() {
      LB.vent.on = !!dev.vent; LB.shade.on = !!dev.shade; LB.shade.el.innerHTML = '차광막' + (dev.shade && dev.shade < 1 ? ' ' + Math.round(dev.shade * 100) + '%' : ''); LB.therm.on = !!dev.therm; LB.fog.on = !!dev.fog;
      LB.heat.on = !!dev.heat; LB.drip.on = !!dev.drip; LB.fan.on = !!dev.fan; LB.drain.on = !!dev.drain;
      st.wake();
    }
    var fogP = [], i2; for (i2 = 0; i2 < 70; i2++) fogP.push([(rd() * 2 - 1) * 3.7, rd(), (rd() * 2 - 1) * 1.9, .5 + rd() * .6]);
    var frac = function (v) { return v - Math.floor(v); };
    function skyCss() { // 바깥 온도에 따라 하늘색이 바뀜
      var top = mix(mix(hex('#bfe0ff'), hex('#aebfd6'), cur.cold), hex('#7cc4ff'), cur.hot), bot = mix(mix(hex('#eef8ff'), hex('#e6ecf5'), cur.cold), hex('#ffe3a6'), cur.hot), c = function (v) { return 'rgb(' + v.map(function (n) { return Math.round(n * 255); }).join(',') + ')'; };
      host.style.background = 'linear-gradient(' + c(top) + ',' + c(bot) + ')';
    }
    st.frame = function (dt, t) {
      var goal = {
        vent: dev.vent ? 1 : 0, shade: dev.shade || 0, therm: dev.therm ? 1 : 0, fog: dev.fog || 0, heat: dev.heat ? 1 : 0, drip: dev.drip ? 1 : 0, fan: dev.fan ? 1 : 0,
        wet: clamp((env.soil + (dev.drip ? 28 : 0)) / 100, 0, 1), pud: env.soil > 80 && !dev.drain ? 1 : 0, cold: clamp((13 - env.temp) / 8, 0, 1), hot: clamp((env.temp - 27) / 11, 0, 1), haze: clamp((env.hum - 70) / 30, 0, 1) * (dev.fan ? .25 : 1),
        sag: Math.max(clamp((32 - env.soil) / 25, 0, 1) * (dev.drip ? 0 : 1), clamp((env.temp - 36) / 9, 0, 1) * (dev.fog ? .3 : 1), clamp((8 - env.temp) / 10, 0, 1) * (dev.heat ? .3 : 1))
      }, moving = false;
      for (var k in goal) { var slow = k === 'wet' || k === 'sag' || k === 'pud' ? 1.1 : 2.6, dlt = goal[k] - cur[k]; if (Math.abs(dlt) > .002) { cur[k] = first || reduced ? goal[k] : cur[k] + dlt * (1 - Math.exp(-dt * slow)); moving = true; } else cur[k] = goal[k]; }
      first = false; if (moving) skyCss();
      ph += dt * cur.fan * 13; if (reduced) t = .4;
      st.sunC = mix(mix([1.05, .98, .86], [.7, .76, .9], cur.cold), [1.28, 1.06, .78], cur.hot);
      st.draw(isle, null, { c: mix(mix(hex('#86bd68'), hex('#eef1f4'), cur.cold), hex('#c2b45e'), cur.hot * .6) });
      st.draw(bushM, null, { c: mix(W1, [1.5, 1.45, 1.6], cur.cold * .5) });
      st.draw(floorM); st.draw(frameM, null, { spec: .15 }); st.draw(bedM);
      st.draw(soilM, null, { c: mix(hex('#c39a6c'), hex('#5a3a24'), clamp(cur.wet * 1.15, 0, 1)) }); st.draw(hoseM);
      ROW.forEach(function (z, a) {
        COL.forEach(function (x, b) {
          var s = a * 6 + b, sw = Math.sin(t * 2.6 + s * 1.7) * (.012 + .035 * cur.fan), m = M(T(x, .32, z), RY(s * 1.3), RZ(cur.sag * .3 + sw), RX(sw), S(1 + cur.sag * .08, 1 - cur.sag * .3, 1 + cur.sag * .08));
          st.draw(plantM, m, { c: mix(W1, [1.35, 1.02, .55], cur.sag * .8) }); st.draw(fruitM, m, { spec: .3 });
        });
      });
      // 환기팬
      st.draw(fanM); st.draw(bladeM, M(T(FX + .16, FY, FZ), RX(ph)));
      if (cur.fan > .05) for (var i = 0; i < 26; i++) { var u = frac(t * .75 + i * .137), a1 = i * 2.4, r1 = .12 + .4 * frac(i * .618); st.point(FX + .25 + u * 1.7, FY + Math.sin(a1) * r1 * (1 + u * .5), FZ + Math.cos(a1) * r1 * (1 + u * .5), .13, [1, 1, 1], .75 * cur.fan * (1 - u) * Math.min(1, u * 6), .1); }
      // 난방기
      st.draw(heatM, T(HX, 0, HZ)); st.draw(grill, T(HX, .47, HZ + .31), { c: mix(hex('#4a3a34'), hex('#ffc24a'), cur.heat * (.85 + .15 * Math.sin(t * 9))), emit: cur.heat });
      if (cur.heat > .05) for (i = 0; i < 34; i++) { u = frac(t * .28 + i * .171); st.point((frac(i * .618) * 2 - 1) * 3.5, .4 + u * 1.5, (frac(i * .377) * 2 - 1) * 1.8, .3, [1, .55, .2], .34 * cur.heat * Math.sin(u * Math.PI), 0); }
      // 물이 고인 곳 → 배수
      if (cur.pud > .02) [[-2.2, .72, .85], [1.1, .7, 1.05], [2.9, -.7, .7], [-.6, -.7, .95], [3.0, .72, .6]].forEach(function (p) { st.draw(disc, M(T(p[0], .045, p[1]), S(p[2] * cur.pud, 1, .27 * cur.pud)), { c: hex('#4aa3e8'), a: .75, spec: .8 }); });
      // 점적 관수
      if (cur.drip > .05) ROW.forEach(function (z, a) { COL.forEach(function (x, b) { for (var n = 0; n < 3; n++) { var u = frac(t * 1.15 + n / 3 + (a * 6 + b) * .29); st.point(x, .43 - u * u * .16, z + .26 + u * .05, .115, [.15, .55, .98], cur.drip * (1 - u * .3), .55); } st.point(x, .37, z + .24, .4, [.25, .6, 1], .3 * cur.drip, 0); }); });
      // 유리 (뒤 → 안 → 앞)
      var gc = [.72, .88, .98];
      st.draw(glassBack, null, { c: gc, a: .16, cast: false });
      if (cur.shade > .01 || cur.therm > .01) for (i = 0; i < 4; i++) { [[cur.shade, [.23, .3, .33], .74, 1.93], [cur.therm, [1, .86, .55], .8, 1.98]].forEach(function (c) { if (c[0] > .01) st.draw(cube, M(T(-X + i * 2 + .04 + .96 * c[0], c[3], 0), S(1.92 * c[0], .03, Z * 2 - .14)), { c: c[1], a: c[2], cast: true }); }); }
      st.draw(glassFront, null, { c: gc, a: .15, spec: .5, cast: false });
      for (i = 0; i < 4; i++) { var vm = M(T(-X + 1 + i * 2, RG + .02, 0), RX(an - cur.vent * .85)); st.draw(ventF, vm); st.draw(ventG, vm, { c: [.6, .84, 1], a: .34, spec: .5, cast: false }); }
      // 천창으로 빠져나가는 더운 공기
      if (cur.vent > .05) for (i = 0; i < 22; i++) { u = frac(t * .32 + i * .21); st.point((frac(i * .618) * 2 - 1) * 3.6, 2.75 + u * 1.5, .55 + Math.sin(i + u * 4) * .22, .3, [1, .62, .3], .42 * cur.vent * Math.sin(u * Math.PI), 0); }
      // 안개 분무·습한 공기
      var fg = Math.max(cur.fog, 0);
      fogP.forEach(function (p, i) {
        if (fg > .03) { var u = frac(p[1] + t * .22 * p[3]); st.point(p[0] + Math.sin(t + i) * .1, 1.8 - u * 1.2, p[2], .35 + u * .55, [1, 1, 1], .42 * fg * Math.sin(u * Math.PI), 0); }
        if (cur.haze > .03 && i % 2) st.point(p[0] + Math.sin(t * .4 + i) * .2, .6 + p[1] * 1.2, p[2], 1.1, [.93, .97, 1], .2 * cur.haze, 0);
      });
      // 눈·해
      if (cur.cold > .05) for (i = 0; i < 60; i++) { u = frac(t * .13 + i * .173); var sx = (frac(i * .618) * 2 - 1) * 5.6, sz = (frac(i * .377) * 2 - 1) * 5.2; if (Math.abs(sx) < X + .2 && Math.abs(sz) < Z + .2) sz = Math.sign(sz) * (Z + .6 + frac(i * .51) * 2); st.point(sx + Math.sin(t + i) * .15, 5 - u * 5, sz, .1, [1, 1, 1], .95 * cur.cold, .5); }
      var day = 1 - cur.cold * .8;
      st.draw(sunM, M(T(-6.6, 3.5, -4.2), S(.85 + cur.hot * .4)), { c: mix(hex('#ffd54a'), hex('#ff8a2b'), cur.hot), emit: 1, cast: false, a: day < 1 ? Math.max(.01, day) : 1 });
      st.point(-6.6, 3.5, -4.2, 2.9 + cur.hot * 2.4, [1, .82, .4], .5 * day, 0);
      var live = cur.fan > .02 || cur.drip > .02 || cur.fog > .02 || cur.heat > .02 || cur.vent > .02 || cur.cold > .05 || cur.haze > .03;
      return !reduced && (moving || live) || moving;
    };
    skyCss();
    return { env: function (e) { env = { temp: e.temp, soil: e.soil, hum: e.hum }; st.wake(); }, dev: function (d) { dev = d; sync(); }, stage: st };
  }

  window.S3D = { slope: slope, farm: farm, SLOPE: SLOPE };
})();
