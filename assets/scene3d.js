/* =========================================================
   3D 장면 — 외부 라이브러리 없이 WebGL2로 그림
   S3D.slope(칸) : 7회차 경사 하강법 산골짜기
   S3D.farm(칸)  : 22회차 스마트팜 온실
   S3D.reservoir(칸) : 22회차 저수지 단면   S3D.conv(칸) : 14회차 합성곱
   S3D.net(칸) : 6회차 신경망             S3D.frames(칸) : 16회차 영상 = 사진 묶음
   S3D.shots(칸) : 5회차 사진 찍은 위치    S3D.rgb(칸) : 14회차 색 세 장    S3D.film(칸) : 17회차 카메라 움직임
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
  // def = (잎 처짐, 줄기 휨, -, 부풀기) : 시들거나 자라는 식물   wind = (시간, 세기) : 바람에 물결치는 벼
  var BEND = 'uniform vec4 def,wind;float hv;vec3 bend(){vec3 q=p+n*def.w;float r=length(q.xz);q.xz*=1.-.45*def.x;q.y-=def.x*r*1.15;q.x+=def.y*q.y*abs(q.y);q.y-=def.y*q.y*abs(q.y)*.5;if(def.x+def.y>0.)q.y=max(q.y,.03);return q;}vec4 blow(vec4 w){hv=sin(w.x*.85+w.z*.55-wind.x*2.6)*.7+sin(w.x*.31-w.z*.8-wind.x*1.5)*.3;float h=max(p.y,0.);w.x+=wind.y*h*h*(.55+hv);w.y-=wind.y*h*h*.3*abs(.55+hv);return w;}';
  var VS = '#version 300 es\nlayout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 c;uniform mat4 VP,MM,LP;out vec3 vN,vC,vW;out vec4 vL;' + BEND +
    'void main(){vec4 w=blow(MM*vec4(bend(),1.));vW=w.xyz;vN=mat3(MM)*n;vC=c*(1.+wind.y*1.5*hv*max(p.y,0.));vL=LP*w;gl_Position=VP*w;}';
  var FS = '#version 300 es\nprecision highp float;precision highp sampler2DShadow;in vec3 vN,vC,vW;in vec4 vL;uniform vec4 tint;uniform vec3 sun,eye,sunC,sky,gnd;uniform float emit,spec,toon;uniform sampler2DShadow sh;out vec4 o;' +
    'void main(){vec3 N=normalize(vN),V=normalize(eye-vW);if(dot(N,V)<0.)N=-N;vec3 b=pow(vC*tint.rgb,vec3(2.2));float d=max(dot(N,sun),0.);' +
    'vec3 s=vL.xyz*.5+.5;float k=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)k+=texture(sh,vec3(s.xy+vec2(i,j)*.0009,s.z-.0022));k/=9.;if(toon>.5){k=step(.5,k);d=d>.62?1.05:d>.2?.72:.3;}' +
    'vec3 c=b*(mix(gnd,sky,N.y*.5+.5)+sunC*d*k)+sunC*spec*k*pow(max(dot(N,normalize(sun+V)),0.),48.);c=mix(c,b,emit);' +
    'o=vec4(pow(min(c,vec3(1.)),vec3(.4545))*tint.a,tint.a);}';
  var VD = '#version 300 es\nlayout(location=0) in vec3 p;layout(location=1) in vec3 n;uniform mat4 VP,MM;' + BEND + 'void main(){gl_Position=VP*blow(MM*vec4(bend(),1.));}';
  var FD = '#version 300 es\nprecision mediump float;void main(){}';
  var VP_ = '#version 300 es\nlayout(location=0) in vec4 p;layout(location=1) in vec4 c;layout(location=2) in float s;uniform mat4 VP;uniform float H;out vec4 vC;out float vS;void main(){gl_Position=VP*vec4(p.xyz,1.);gl_PointSize=p.w*H/gl_Position.w;vC=c;vS=s;}';
  var FP = '#version 300 es\nprecision mediump float;in vec4 vC;in float vS;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float a=vC.a*(1.-smoothstep(vS,1.,d));o=vec4(vC.rgb*a,a);}';

  var NO4 = [0, 0, 0, 0];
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
    function shape(u, x) { var d = x.def || NO4, w = x.wind || NO4; gl.uniform4f(u.def, d[0], d[1], d[2], d[3]); gl.uniform4f(u.wind, w[0], w[1], 0, 0); }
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
      items.forEach(function (i) { if (i.x.cast === false || (i.x.a != null && i.x.a < 1 && !i.x.cast)) return; shape(P.depth.u, i.x); gl.uniformMatrix4fv(P.depth.u.MM, false, i.m); gl.bindVertexArray(i.g.vao); gl.drawArrays(gl.TRIANGLES, 0, i.g.n); });
      // 2) 장면 (불투명 → 반투명)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      var u = P.main.u; gl.useProgram(P.main.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.sh, 0);
      gl.uniformMatrix4fv(u.VP, false, view); gl.uniformMatrix4fv(u.LP, false, L); gl.uniform3fv(u.sun, sunDir); gl.uniform3fv(u.eye, eye);
      gl.uniform3fv(u.sunC, st.sunC); gl.uniform3fv(u.sky, st.sky); gl.uniform3fv(u.gnd, st.gnd); gl.uniform1f(u.toon, st.toon || 0);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      [false, true].forEach(function (glass) {
        if (glass) { gl.enable(gl.BLEND); gl.depthMask(false); }
        items.forEach(function (i) {
          var a = i.x.a == null ? 1 : i.x.a; if ((a < 1) !== glass || a <= 0) return;
          var c = i.x.c || W1; gl.uniform4f(u.tint, c[0], c[1], c[2], a); gl.uniform1f(u.emit, i.x.emit || 0); gl.uniform1f(u.spec, i.x.spec || 0);
          shape(u, i.x); gl.uniformMatrix4fv(u.MM, false, i.m); gl.bindVertexArray(i.g.vao); gl.drawArrays(gl.TRIANGLES, 0, i.g.n);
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
      var gap = last ? now - last : 16, dt = Math.min(gap / 1000, .1); last = now; time += dt;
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
    var st = Stage(host, { label: '토마토가 자라는 유리 온실. 천창·차광막·환기팬·관수·난방 장치가 판단 결과에 따라 움직이는 3D 그림', yaw: .62, pitch: .4, yawLim: 1.1, dist: 18.4, fov: .42, target: [0, .95, 0], radius: 7.4, sun: [-.35, 1, .55], aspect: 1.5 });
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
    // 잘 자랄 때만 나타나는 열매·꽃·새잎 (아주 작게 만들어 두고 부풀림), 시들 때 떨어진 잎
    var f2 = [], fl = [], lt = [];
    [[.27, .3, .02], [-.05, .3, .26], [-.25, .72, .02], [.02, .92, .19], [.13, .6, -.23], [-.15, .88, -.12], [.27, .6, .06]].forEach(function (p) { put(f2, ball(.008, 8, hex('#f0402f')), T(p[0], p[1], p[2])); });
    [[.12, 1.12, .1], [-.13, 1.04, .08], [.02, 1.2, -.08]].forEach(function (p) { put(fl, ball(.006, 6, hex('#ffd93b')), T(p[0], p[1], p[2])); });
    for (i = 0; i < 7; i++) put(lt, ball(.1, 6, i % 2 ? hex('#8a5a2b') : hex('#a9762f'), .2), T(Math.sin(i * 2.4) * (.14 + i * .05), .03, Math.cos(i * 2.4) * .2));
    var fruit2M = st.mesh(f2), flowerM = st.mesh(fl), litterM = st.mesh(lt);
    var mood = document.createElement('div'); mood.className = 's3d-mood'; host.appendChild(mood);
    // 환기팬·난방기·커튼·해
    var FX = X + .02, FY = 1.12, FZ = -1.12, fan = [], bl = [];
    put(fan, box(.2, 1.24, 1.24, hex('#8794a6')), T(FX, FY, FZ)); put(fan, cyl(.55, .55, .05, 26, hex('#27303d')), M(T(FX + .085, FY, FZ), RZ(-Math.PI / 2)));
    var fanM = st.mesh(fan); for (i = 0; i < 4; i++) put(bl, box(.03, .46, .2, hex('#eef3f9')), M(RX(i * Math.PI / 2), T(0, .26, 0), RY(.35))); put(bl, ball(.1, 10, hex('#ffb703')), T(0, 0, 0)); var bladeM = st.mesh(bl);
    var ht = []; put(ht, box(1, .85, .62, hex('#e2632c')), T(0, .45, 0)); put(ht, cyl(.09, .09, .75, 10, steel), T(.28, .85, 0)); put(ht, cyl(.12, .12, .8, 10, steel), M(T(0, .45, -.2), RX(-Math.PI / 2))); var heatM = st.mesh(ht), grill = st.mesh(box(.62, .4, .04)), cube = st.mesh(box(1, 1, 1)), sunM = st.mesh(ball(.62, 20)), disc = st.mesh(cyl(1, 1, .02, 26));
    var HX = -2.7, HZ = 3.25;

    var env = { temp: 24, soil: 55, hum: 65 }, dev = {}, cur = { vent: 0, shade: 0, therm: 0, fog: 0, heat: 0, drip: 0, fan: 0, wet: .55, pud: 0, cold: 0, hot: 0, haze: 0, sag: 0, grow: 0, frost: 0, rot: 0, mold: 0 }, ph = 0, first = true;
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
    // 작물이 받는 스트레스 0~1. 기준값은 app.js의 자동 제어 판단과 같고, 장치가 켜지면 풀림
    function stress() {
      var T0 = env.temp, S0 = env.soil, H0 = env.hum;
      return {
        dry: S0 < 30 && !dev.drip ? clamp(.35 + (30 - S0) / 22, 0, 1) : 0, hot: T0 > 28 && !dev.fog && !dev.vent ? clamp(.15 + (T0 - 28) / 10, 0, 1) : 0,
        cold: T0 < 10 && !dev.heat ? clamp(.35 + (10 - T0) / 8, 0, 1) : 0, rot: S0 > 80 && !dev.drain ? clamp(.4 + (S0 - 80) / 20, 0, 1) : 0,
        air: H0 < 40 && !dev.fog ? clamp(.3 + (40 - H0) / 50, 0, 1) : 0, mold: H0 > 85 && !dev.fan ? clamp(.4 + (H0 - 85) / 20, 0, 1) : 0
      };
    }
    var told = '';
    function tell(s, w) {
      var m = w <= 0 ? (s.mold ? ['bad', '🦠 습해서 곰팡이가 번져요'] : ['good', '🍅 쑥쑥 자라고 있어요']) : s.dry >= w ? ['bad', '🥀 물이 부족해 시들어요'] : s.hot >= w ? ['bad', s.hot < .5 ? '🥵 더워서 잘 자라지 못해요' : '🥵 너무 더워 잎이 타들어 가요'] : s.cold >= w ? ['cold', '🥶 추워서 냉해를 입어요'] : s.air >= w ? ['bad', '🍂 공기가 건조해 잎이 말라요'] : ['bad', '💧 물이 많아 뿌리가 상해요'];
      if (told !== m[1]) { told = m[1]; mood.className = 's3d-mood ' + m[0]; mood.textContent = m[1]; }
    }
    st.frame = function (dt, t) {
      var sx0 = stress(), worst = Math.max(sx0.dry, sx0.hot, sx0.cold, sx0.rot, sx0.air); tell(sx0, worst);
      var goal = {
        vent: dev.vent ? 1 : 0, shade: dev.shade || 0, therm: dev.therm ? 1 : 0, fog: dev.fog || 0, heat: dev.heat ? 1 : 0, drip: dev.drip ? 1 : 0, fan: dev.fan ? 1 : 0,
        wet: clamp((env.soil + (dev.drip ? 28 : 0)) / 100, 0, 1), pud: env.soil > 80 && !dev.drain ? 1 : 0, cold: clamp((13 - env.temp) / 8, 0, 1), hot: clamp((env.temp - 27) / 11, 0, 1), haze: clamp((env.hum - 70) / 30, 0, 1) * (dev.fan ? .25 : 1),
        sag: Math.max(worst, sx0.mold * .3), grow: worst || sx0.mold ? 0 : 1, frost: sx0.cold, rot: sx0.rot, mold: sx0.mold
      }, moving = false;
      for (var k in goal) { var slow = k === 'grow' ? (goal.grow > cur.grow ? .75 : 2) : k === 'wet' || k === 'sag' || k === 'pud' || k === 'frost' || k === 'rot' || k === 'mold' ? 1.2 : 2.6, dlt = goal[k] - cur[k]; if (Math.abs(dlt) > .002) { cur[k] = first || reduced ? goal[k] : cur[k] + dlt * (1 - Math.exp(-dt * slow)); moving = true; } else cur[k] = goal[k]; }
      first = false; if (moving) skyCss();
      ph += dt * cur.fan * 13; if (reduced) t = .4;
      st.sunC = mix(mix([1.05, .98, .86], [.7, .76, .9], cur.cold), [1.28, 1.06, .78], cur.hot);
      st.draw(isle, null, { c: mix(mix(hex('#86bd68'), hex('#eef1f4'), cur.cold), hex('#c2b45e'), cur.hot * .6) });
      st.draw(bushM, null, { c: mix(W1, [1.5, 1.45, 1.6], cur.cold * .5) });
      st.draw(floorM); st.draw(frameM, null, { spec: .15 }); st.draw(bedM);
      st.draw(soilM, null, { c: mix(hex('#c39a6c'), hex('#5a3a24'), clamp(cur.wet * 1.15, 0, 1)) }); st.draw(hoseM);
      // 싱싱한 초록 → 노랑 → 갈색으로 마름. 추우면 거무스름하게 얼고, 물이 많으면 누렇게 뜸
      var w = cur.sag, leaf = w < .5 ? mix(W1, [2.1, 1.12, .7], w * 2) : mix([2.1, 1.12, .7], [1.75, .56, .5], w * 2 - 1);
      leaf = mix(mix(leaf, [2.3, 1.25, .8], cur.rot * .9), [.95, .72, 1.25], cur.frost * .85); leaf = mix(mix(leaf, [1.7, 1.05, 1.5], cur.mold * .55), [1.02, 1.12, .95], cur.grow);
      var red = mix(mix(W1, [.62, .75, .8], w), [1.05, 1, .9], cur.grow), size = .94 + cur.grow * .3 - w * .08;
      ROW.forEach(function (z, a) {
        COL.forEach(function (x, b) {
          var s = a * 6 + b, sw = Math.sin(t * 2.6 + s * 1.7) * (.012 + .035 * cur.fan), k = size * (.94 + .12 * frac(s * .618)), vary = clamp(w * (.85 + .3 * frac(s * .377)), 0, 1), m = M(T(x, .32, z), RY(s * 1.3), RZ(sw), RX(sw), S(k)), low = [vary * .95, vary * .5, 0];
          st.draw(plantM, m, { c: leaf, def: low.concat(cur.grow * .035 - vary * .035) });
          st.draw(fruitM, m, { c: red, spec: .3, def: low.concat(cur.grow * .035 - vary * .035) });
          if (cur.grow > .02) { st.draw(fruit2M, m, { spec: .3, def: [0, 0, 0, cur.grow * .085] }); st.draw(flowerM, m, { def: [0, 0, 0, cur.grow * .045], emit: .3 }); }
          if (vary > .4) st.draw(litterM, T(x, .32, z), { a: Math.min(.99, (vary - .4) * 3) });
        });
      });
      // 잎에 번지는 잿빛 곰팡이
      if (cur.mold > .05) for (var q0 = 0; q0 < 126; q0++) { var qp = q0 % 18, qa = q0 * 2.4; st.point(COL[qp % 6] + Math.sin(qa) * .3, .5 + frac(q0 * .618) * .75, ROW[qp / 6 | 0] + Math.cos(qa) * .3, .2, [.86, .87, .9], cur.mold > frac(q0 * .377) * .9 ? .95 : 0, .5); }
      // 잘 자랄 때 반짝임
      if (cur.grow > .3) for (var g0 = 0; g0 < 26; g0++) { var gu = frac(t * .35 + g0 * .171), gp = g0 % 18; st.point(COL[gp % 6] + Math.sin(g0 * 2.4) * .4, .7 + gu * 1.1, ROW[gp / 6 | 0] + Math.cos(g0 * 2.4) * .4, .11, [1, .95, .45], .9 * cur.grow * Math.sin(gu * Math.PI), .3); }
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
      var live = cur.fan > .02 || cur.drip > .02 || cur.fog > .02 || cur.heat > .02 || cur.vent > .02 || cur.grow > .3 || cur.cold > .05 || cur.haze > .03;
      return !reduced && (moving || live) || moving;
    };
    skyCss();
    return { env: function (e) { env = { temp: e.temp, soil: e.soil, hum: e.hum }; st.wake(); }, dev: function (d) { dev = d; sync(); }, stage: st };
  }

  /* =========================================================
     22회차: 저수지 단면 모형 (앞쪽을 잘라 수위가 바로 보임)
     set(값) = 오늘 상태, play(예측) = 14일 예측을 물 높이로 재생
     ========================================================= */
  function reservoir(host) {
    var st = Stage(host, { label: '옆을 잘라 물 높이가 보이는 저수지와 제방, 아래쪽 논을 나타낸 3D 그림', yaw: .4, pitch: .36, yawLim: .9, dist: 17.4, fov: .4, target: [.75, 1.68, 0], radius: 8.4, sun: [.25, 1, .7], aspect: 2.2 });
    if (!st) return null;
    var X0 = -5, X1 = 6.6, Z0 = -2.8, Z1 = 2.4, NX = 116, NZ = 40, rd = rand(9), base = -.35;
    var LY = function (v) { return .3 + v / 100 * 2.1; }, CREST = 2.85;
    function sm(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
    function prof(x) { // 바닥 → 제방 → 하류
      if (x < -1.2) return .3 + 2.75 * Math.pow((-1.2 - x) / 3.8, 1.3);
      if (x < .6) return .3; if (x < 1.9) return .3 + (x - .6) / 1.3 * (CREST - .3); if (x < 2.4) return CREST; if (x < 3.9) return CREST - (x - 2.4) / 1.5 * (CREST - .3); return .3;
    }
    function inSpill(x, z) { return x > 1.5 && z > .16 && z < 1.22; }
    function hgt(x, z) {
      var k = sm((-z - 1) / 1.75), hill = .3 + k * (x > 2.4 ? 2.5 : 3.3) + k * (Math.sin(x * 1.7 + z * 2) * .22 + Math.sin(x * 3.1 - z * 1.3) * .12), h = Math.max(prof(x), hill);
      if (inSpill(x, z)) h = x < 2.6 ? LY(100) : Math.min(prof(x) - .13, LY(100));
      return h;
    }
    var g = [], c = { mud: hex('#b08d68'), rock: hex('#9aa1a8'), road: hex('#cdbf9f'), grass: hex('#7fbf5f'), hill: hex('#5fa653'), conc: hex('#c3c8ce'), field: hex('#a9cc7a') };
    function col(x, z, y) {
      if (inSpill(x, z)) return c.conc;
      if (z < -1.25 && y > prof(x) + .08) return x < 1 && y < LY(100) ? c.mud : c.hill;
      if (x < .6) return y < LY(102) ? c.mud : c.grass; if (x < 1.9) return c.rock; if (x < 2.4) return c.road; if (x < 3.9) return c.grass; return c.field;
    }
    var V = [], i, j, dx = (X1 - X0) / NX, dz = (Z1 - Z0) / NZ;
    for (i = 0; i <= NX; i++) { V[i] = []; for (j = 0; j <= NZ; j++) { var x = X0 + i * dx, z = Z0 + j * dz; V[i][j] = [x, hgt(x, z), z]; } }
    function face(a, b, d) { var x = (a[0] + b[0] + d[0]) / 3, z = (a[2] + b[2] + d[2]) / 3, y = (a[1] + b[1] + d[1]) / 3, k = .95 + rd() * .1; tri(g, a, b, d, col(x, z, y).map(function (v) { return Math.min(1, v * k); })); }
    for (i = 0; i < NX; i++) for (j = 0; j < NZ; j++) { face(V[i][j], V[i + 1][j], V[i + 1][j + 1]); face(V[i][j], V[i + 1][j + 1], V[i][j + 1]); }
    function wall(p, q) { var dam = p[0] > .55 && p[0] < 3.9, a = dam ? hex('#b9a27e') : hex('#a97b55'), m = [Math.min(p[1], .3) - .25, Math.min(q[1], .3) - .25]; quad(g, p, q, [q[0], m[1], q[2]], [p[0], m[0], p[2]], a); quad(g, [p[0], m[0], p[2]], [q[0], m[1], q[2]], [q[0], base, q[2]], [p[0], base, p[2]], hex('#8d6243')); }
    for (i = 0; i < NX; i++) { wall(V[i][NZ], V[i + 1][NZ]); wall(V[i][0], V[i + 1][0]); } for (j = 0; j < NZ; j++) { wall(V[0][j], V[0][j + 1]); wall(V[NX][j], V[NX][j + 1]); }
    var tree = put(put([], cyl(.045, .035, .2, 6, hex('#7a5236')), T(0, 0, 0)), cyl(.23, 0, .55, 7, hex('#2f7d46')), T(0, .14, 0));
    for (i = 0; i < 70; i++) { x = X0 + .3 + rd() * (X1 - X0 - .6); z = Z0 + .15 + rd() * .95; if (hgt(x, z) < LY(112)) continue; put(g, tree, M(T(x, hgt(x, z) - .03, z), S(.8 + rd() * .6))); }
    [[5.9, -.95, .3], [5.0, -1.15, -.2]].forEach(function (p) { put(g, box(.62, .42, .5, hex('#fbf3e4')), M(T(p[0], .5, p[1]), RY(p[2]))); [1, -1].forEach(function (s) { put(g, box(.7, .05, .38, hex('#c8553d')), M(T(p[0], .82, p[1]), RY(p[2]), T(0, 0, s * .15), RX(s * .62))); }); });
    var land = st.mesh(g), cube = st.mesh(box(1, 1, 1));
    // 논과 벼
    var pad = [], rice = []; [[4.75, 1.82, 1.35, .95], [6.0, 1.82, .95, .95], [4.75, -.35, 1.35, .75], [6.0, -.2, .95, .55]].forEach(function (p) { put(pad, box(p[2], .05, p[3]), T(p[0], .315, p[1])); for (var a = -p[2] / 2 + .12; a < p[2] / 2; a += .16) for (var b = -p[3] / 2 + .1; b < p[3] / 2; b += .17) put(rice, cyl(.045, 0, .2, 4), T(p[0] + a, .33, p[1] + b)); });
    var padM = st.mesh(pad), riceM = st.mesh(rice);
    // 물넘이로 흐르는 물
    var fl = [], px = null; for (x = 1.75; x <= X1 + .01; x += .1) { var y = hgt(x, .7) + .07; if (px) quad(fl, [px[0], px[1], .22], [x, y, .22], [x, y, 1.16], [px[0], px[1], 1.16], W1); px = [x, y]; } var flowM = st.mesh(fl);
    var cl = []; [[0, 0, 0, .55], [.6, -.08, .1, .42], [-.6, -.1, 0, .4], [.2, .22, -.1, .42]].forEach(function (p) { put(cl, ball(p[3], 12, W1, .72), T(p[0], p[1], p[2])); }); var cloudM = st.mesh(cl), sunM = st.mesh(ball(.5, 18));
    var bedX = function (y) { return y <= .3 ? -1.2 : -1.2 - 3.8 * Math.pow((y - .3) / 2.75, 1 / 1.3); }, damX = function (y) { return .6 + 1.3 * (y - .3) / (CREST - .3); };
    var marks = [[90, '#2b59e8', '<i>홍수 </i>90%'], [40, '#e98a00', '<i>가뭄 </i>40%'], [20, '#e0434a', '<i>심각 </i>20%']].map(function (m) { var y = LY(m[0]), a = bedX(y), b = damX(y), l = st.label(m[2], [b + (m[0] === 40 ? 2 : .62), y - .13, Z1], 'mini'); l.on = true; l.el.style.background = m[1] === '#e98a00' ? '#9a5b00' : m[1] === '#e0434a' ? '#c0303a' : m[1]; return { y: y, a: a, b: b, c: hex(m[1]) }; });
    var tag = st.label('', [0, 0, 0], 'blue'); tag.on = true;
    var s = { lvl: 62, rain: 40 }, lv = 62, run = null, day = 0, wet = 0, cloud = .2, dry = 0, spill = 0, dark = 0, frac = function (v) { return v - Math.floor(v); };
    function say() { tag.el.innerHTML = (run ? (day < .5 ? '오늘' : Math.round(day) + '일 뒤') : '오늘') + ' <b>' + Math.round(Math.min(lv, 118)) + '%</b>'; }
    function sky() { var t = mix(hex('#bfe0ff'), hex('#8fa0b5'), dark), b = mix(hex('#f0f8ff'), hex('#d5dde8'), dark), f = function (v) { return 'rgb(' + v.map(function (n) { return Math.round(n * 255); }) + ')'; }; host.style.background = 'linear-gradient(' + f(t) + ',' + f(b) + ')'; }
    st.frame = function (dt, t) {
      var busy = false, rainNow = 0, e = 1 - Math.exp(-dt * 5);
      if (run && !run.end) {
        busy = true; day = reduced ? 14 : Math.min(14, day + dt / .5); var k = Math.min(13, Math.floor(day)), f = day - k;
        lv = run.mid[k] + (run.mid[k + 1] - run.mid[k]) * f; rainNow = day < 14 ? run.rain[k] || 0 : 0; run.on(day); if (day >= 14) run.end = true;
      } else if (!run) { if (Math.abs(s.lvl - lv) > .05) { lv += (s.lvl - lv) * (reduced ? 1 : e); busy = true; } else lv = s.lvl; }
      say();
      var goal = [rainNow > 1 ? clamp(rainNow / 60, .18, 1) : 0, run ? (rainNow > 1 ? 1 : .12) : clamp(s.rain / 200, .08, 1), clamp((44 - lv) / 24, 0, 1), clamp((lv - 100) / 5, 0, 1)], now = [wet, cloud, dry, spill];
      now = now.map(function (v, n) { var d = goal[n] - v; if (Math.abs(d) < .004) return goal[n]; busy = true; return v + d * (reduced ? 1 : 1 - Math.exp(-dt * 4)); }); wet = now[0]; cloud = now[1]; dry = now[2]; spill = now[3];
      dark = Math.max(wet, cloud * .45); sky(); if (reduced) t = .4;
      st.sunC = mix([1.05, .98, .86], [.55, .58, .64], dark);
      st.draw(land); st.draw(padM, null, { c: mix(mix(hex('#6f9f7a'), hex('#c9a877'), dry), hex('#4aa3e8'), spill) }); st.draw(riceM, null, { c: mix(hex('#5dbb46'), hex('#d1b04a'), dry) });
      marks.forEach(function (m) { st.draw(cube, M(T((m.a + m.b) / 2, m.y, Z1 + .02), S(m.b - m.a, .035, .02)), { c: m.c, emit: 1, cast: false }); });
      var y = LY(Math.min(lv, 118)), wh = Math.max(.02, y - .05);
      st.draw(cube, M(T((X0 + 2.12) / 2 + .005, .05 + wh / 2, (Z0 + Z1) / 2), S(2.12 - X0 - .03, wh, Z1 - Z0 - .02)), { c: mix(hex('#3f97e6'), hex('#5f86a8'), dark * .5), a: .8, spec: .7 });
      if (spill > .02) {
        st.draw(flowM, null, { c: hex('#58aef0'), a: .85 * spill, spec: .6 });
        st.draw(cube, M(T(5.25, .3 + .1 * spill, .2), S(2.68, .12 * spill, 4.36)), { c: hex('#5a9fd6'), a: .62 * spill, spec: .5 });
        for (i = 0; i < 46; i++) { var u = frac(t * .5 + i * .173), xx = 1.9 + u * 3.4; st.point(xx, hgt(xx, .7) + .13, .3 + frac(i * .618) * .8, .16, [1, 1, 1], .8 * spill * Math.sin(u * Math.PI), .1); }
      }
      if (wet > .03) for (i = 0; i < 150 * clamp(wet + .25, 0, 1); i++) { u = frac(t * 1.5 + i * .377); xx = X0 + .3 + frac(i * .618) * (X1 - X0 - .6); var zz = Z0 + .3 + frac(i * .287) * (Z1 - Z0 - .5), yy = 4.3 - u * 4.1; if (yy < hgt(xx, zz)) continue; for (var n = 0; n < 3; n++) st.point(xx, yy + n * .06, zz, .055, [.2, .5, .92], .8, .3); }
      [[-3.2, 4.5, -.9, 1.15], [-.3, 4.75, -.3, 1.3], [2.8, 4.55, -.8, 1.15], [5.2, 4.7, -.4, .95]].forEach(function (p, n) { var k = clamp(cloud * 4 - n * .7, 0, 1); if (k > .02) st.draw(cloudM, M(T(p[0] + Math.sin(t * .2 + n) * .12, p[1], p[2]), S(p[3] * k)), { c: mix([1, 1, 1], [.55, .6, .68], dark), cast: false }); });
      if (dark < .75) { st.draw(sunM, T(5.6, 4.1, -4.6), { c: hex('#ffd54a'), emit: 1, cast: false }); st.point(5.6, 4.1, -4.6, 2.4, [1, .84, .4], .5 * (1 - dark), 0); }
      tag.at = [-.7, y + .12, Z1];
      return busy || !reduced && (wet > .03 || spill > .02);
    };
    return { set: function (v) { s = v; run = null; day = 0; st.wake(); }, play: function (r, on) { lv = r.mid[0]; day = 0; run = { mid: r.mid, rain: r.rain, on: on }; st.wake(); }, stage: st };
  }

  /* =========================================================
     14회차: 합성곱 — 밝기 = 막대 높이, 커널(−1, 0, 1)이 한 칸씩 이동
     ========================================================= */
  var CONV = { px: [20, 20, 20, 220, 220, 220, 120, 120, 120], k: [-1, 0, 1], out: function (c) { return CONV.px[c + 1] - CONV.px[c - 1]; } };
  function conv(host) {
    var st = Stage(host, { label: '밝기를 높이로 나타낸 막대 아홉 개 위로 커널이 지나가며 앞줄에 계산 결과 막대를 세우는 3D 그림', yaw: .26, pitch: .46, yawLim: .9, dist: 15.4, fov: .42, target: [0, 1.5, .4], radius: 6.8, sun: [-.4, 1, .55], aspect: 1.9 });
    if (!st) return null;
    var PZ = -1.1, OZ = 2.1, BL = .72, PB = 1.2, cube = st.mesh(box(1, 1, 1)), X = function (i) { return i - 4; }, PH = function (v) { return .12 + v / 220 * 1.75; }, OH = function (v) { return v / 200 * 1.35; };
    var g = []; put(g, box(9.4, PB, 1.3, hex('#dfe5f0')), T(0, PB / 2, PZ)); put(g, box(7.5, .05, 1, hex('#8793ab')), T(0, BL, OZ)); [-3.6, 3.6].forEach(function (x) { put(g, box(.09, BL + .16, .09, hex('#8793ab')), T(x, BL / 2 - .08, OZ)); }); put(g, box(7.5, .06, 1.2, hex('#dfe5f0')), T(0, -.13, OZ)); var baseM = st.mesh(g);
    g = []; [-1.5, 1.5].forEach(function (x) { [-.56, .56].forEach(function (z) { put(g, box(.07, 2.2, .07), T(x, 1.1, z)); }); }); [0.02, 2.2].forEach(function (y) { [-.56, .56].forEach(function (z) { put(g, box(3.07, .07, .07), T(0, y, z)); }); [-1.5, -.5, .5, 1.5].forEach(function (x) { put(g, box(.07, .07, 1.12), T(x, y, 0)); }); }); var kF = st.mesh(g);
    CONV.px.forEach(function (v, i) { var l = st.label(v, [X(i), PB + PH(v) + .06, PZ + .2], 'mini'); l.on = true; });
    var kl = CONV.k.map(function (v) { var l = st.label('×' + (v < 0 ? '−1' : v), [0, 2.5, PZ], 'teal'); l.on = true; return l; }), ol = [], oh = [];
    for (var c = 1; c < 8; c++) { ol[c] = st.label('', [X(c), 0, OZ], 'mini'); oh[c] = 0; }
    var kx = X(1), cur = 0, teal = hex('#0b9e9b'), pink = hex('#e0265e');
    st.frame = function (dt) {
      var busy = false, tx = X(Math.max(1, cur)), e = reduced ? 1 : 1 - Math.exp(-dt * 7);
      if (Math.abs(tx - kx) > .003) { kx += (tx - kx) * e; busy = true; } else kx = tx;
      st.draw(baseM);
      CONV.px.forEach(function (v, i) { var h = PH(v), b = .2 + v / 255 * .78; st.draw(cube, M(T(X(i), PB + h / 2, PZ), S(.86, h, .86)), { c: [b, b, b * 1.03] }); });
      for (var c = 1; c < 8; c++) {
        var on = c < cur || (c === cur && Math.abs(tx - kx) < .12), v = CONV.out(c), goal = on ? OH(v) : 0;
        if (Math.abs(goal - oh[c]) > .003) { oh[c] += (goal - oh[c]) * e; busy = true; } else oh[c] = goal;
        if (Math.abs(oh[c]) > .01) st.draw(cube, M(T(X(c), BL + oh[c] / 2, OZ), S(.78, Math.abs(oh[c]) + .05, .78)), { c: v > 0 ? teal : pink });
        else if (on) st.draw(cube, M(T(X(c), BL + .05, OZ), S(.78, .06, .78)), { c: hex('#f4f7fb') });
        ol[c].on = on; ol[c].at = [X(c), BL + Math.max(0, oh[c]) + .12, OZ + .4]; if (on) ol[c].el.textContent = v < 0 ? '−' + -v : v;
      }
      st.draw(kF, T(kx, PB, PZ), { c: teal, emit: .35 }); st.draw(cube, M(T(kx, PB + 1.1, PZ), S(3, 2.16, 1.1)), { c: [.45, .9, .88], a: .2, cast: false });
      kl.forEach(function (l, i) { l.at = [kx - 1 + i, PB + 2.42, PZ]; });
      return busy;
    };
    return { at: function (c) { cur = c; st.wake(); }, stage: st };
  }

  /* =========================================================
     6회차: 신경망 3–4–4–2 (단계 버튼을 누르면 신호가 다음 층으로 흐름)
     ========================================================= */
  function net(host) {
    var st = Stage(host, { label: '잎 사진이 입력층, 은닉층 두 개, 출력층을 차례로 지나며 신호가 흐르는 입체 신경망 그림', yaw: .5, pitch: .25, yawLim: 1, dist: 16.8, fov: .42, target: [-.45, 1.65, 0], radius: 8.6, sun: [.2, 1, .7], aspect: 2 });
    if (!st) return null;
    var LX = [-3.6, -.9, 1.8, 4.5], sq = [[2.35, -.85], [2.35, .85], [.75, -.85], [.75, .85]], N = [[[2.65, 0], [1.55, 0], [.45, 0]], sq, sq, [[2.25, 0], [.85, 0]]].map(function (l, i) { return l.map(function (p) { return [LX[i], p[0], p[1]]; }); });
    var col = [hex('#4f7bff'), hex('#8a5cff'), hex('#8a5cff'), hex('#f07a35')], ballM = st.mesh(ball(.34, 22)), slab = st.mesh(box(.07, 3.35, 2.9)), links = [];
    for (var k = 0; k < 3; k++) { var g = []; N[k].forEach(function (a) { N[k + 1].forEach(function (b) { var d = sub(b, a), l = Math.hypot(d[0], d[1], d[2]); put(g, cyl(.024, .024, l, 6), M(T(a[0], a[1], a[2]), RY(Math.atan2(-d[2], d[0])), RZ(Math.acos(clamp(d[1] / l, -1, 1)) * -1))); }); }); links.push(st.mesh(g)); }
    // 픽셀로 된 잎 사진
    var art = ['.........', '......gg.', '....gggg.', '...ggbgg.', '..gggbbg.', '..ggggg..', '.gbggg...', '.gggg....', 'g........'], C = { '.': hex('#e6eefc'), g: hex('#4faf55'), b: hex('#9a5a2c') }, lf = [], cells = [];
    put(lf, box(2.35, 2.35, .08, hex('#ffffff')), T(0, 0, -.06)); art.forEach(function (r, y) { r.split('').forEach(function (ch, x) { put(lf, box(.225, .225, ch === '.' ? .05 : .13, C[ch]), T((x - 4) * .245, (4 - y) * .245, 0)); if (ch !== '.') cells.push([(x - 4) * .245, (4 - y) * .245, C[ch]]); }); });
    var leafM = st.mesh(lf), LM = M(T(-6.55, 1.55, 0), RY(.62)), cos = Math.cos(.62), sin = Math.sin(.62);
    var names = ['입력층', '은닉층 1', '은닉층 2', '출력층'].map(function (n, i) { var l = st.label(n, [LX[i], 3.42, 0]); l.on = true; return l; });
    var res = [st.label('탄저병 <b>0.91</b>', [5.35, 2.75, 0], 'val'), st.label('정상 <b>0.09</b>', [5.2, 1.2, 0], 'mini')];
    var cur = -1, lit = [0, 0, 0, 0], t0 = 0, act = [[.9, .5, .7], [.95, .35, .8, .55], [.4, .95, .7, .3], [.91, .09]], frac = function (v) { return v - Math.floor(v); };
    st.frame = function (dt, t) {
      var busy = false; t0 += dt;
      lit = lit.map(function (v, i) { var goal = i < cur || (i === cur && (t0 > .75 || reduced)) ? 1 : 0, d = goal - v; if (Math.abs(d) < .005) return goal; busy = true; return reduced ? goal : v + d * (1 - Math.exp(-dt * 7)); });
      st.draw(leafM, LM);
      N.forEach(function (l, i) {
        l.forEach(function (p, n) { var a = act[i][n], k = lit[i], s = 1 + k * (a - .5) * .5; st.draw(ballM, M(T(p[0], p[1], p[2]), S(s)), { c: mix(mix(hex('#ffffff'), col[i], .28), col[i], k * (.25 + .75 * a)), spec: .5, emit: k * a * .35 }); if (k > .05) st.point(p[0], p[1], p[2], 1.5, col[i], .4 * k * a, 0); });
      });
      links.forEach(function (m, i) { var k = lit[i + 1]; st.draw(m, null, { c: mix(hex('#b4bdd2'), col[i + 1], k * .75), cast: false }); });
      LX.forEach(function (x, i) { st.draw(slab, T(x, 1.55, 0), { c: col[i], a: .13 + .1 * lit[i], cast: false }); });
      // 신호
      if (cur === 0) cells.forEach(function (c, i) { var u = frac(t0 * .8 - i * .021), q = N[0][i % 3], s = [-6.55 + c[0] * cos + .1, 1.55 + c[1], -c[0] * sin + .1]; if (t0 * .8 < i * .021) return; st.point(s[0] + (q[0] - s[0]) * u, s[1] + (q[1] - s[1]) * u, s[2] + (q[2] - s[2]) * u, .24, c[2], Math.sin(u * Math.PI), .5); });
      if (cur > 0) N[cur - 1].forEach(function (a, i) { N[cur].forEach(function (b, j) { var u = frac(t0 * .85 + (i * 3 + j) * .031), z = act[cur - 1][i]; st.point(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, .2 + .14 * z, col[cur], Math.sin(u * Math.PI) * .95, .45); }); });
      names.forEach(function (l, i) { l.el.classList.toggle('off', cur >= 0 && i !== cur); });
      res.forEach(function (l) { l.on = cur === 3 && lit[3] > .5; });
      return busy || cur >= 0 && !reduced;
    };
    return { step: function (i) { cur = i; t0 = 0; lit = lit.map(function (v, k) { return k < i ? 1 : 0; }); st.wake(); }, stage: st };
  }

  /* =========================================================
     16회차: 영상 = 사진 묶음 (사진이 시간 순서로 쌓임)
     ========================================================= */
  function frames(host) {
    var st = Stage(host, { label: '사진이 시간 순서대로 겹겹이 쌓여 영상이 되는 3D 그림', yaw: .72, pitch: .36, yawLim: .75, dist: 15.4, fov: .42, target: [.1, 1.2, 0], radius: 7, sun: [.5, 1, .6], aspect: 1.9 });
    if (!st) return null;
    var F = 12, mesh = [], W = 3.3, H = 1.95; // 토마토가 자라는 12장면을 되풀이해서 씀
    for (var i = 0; i < F; i++) {
      var q = i / (F - 1), g = [], ph = .25 + q * .85, gy = -H / 2 + .42;
      put(g, box(W, H, .012, W1), T(0, 0, 0)); put(g, box(W - .2, H - .2, .004, hex('#cfe8ff')), T(0, 0, .008)); put(g, box(W - .2, .34, .004, hex('#9a6b46')), T(0, -H / 2 + .27, .012));
      put(g, cyl(.15, .15, .004, 18, hex('#ffc933')), M(T(-1.2 + q * 2.4, .45 + Math.sin(q * Math.PI) * .22, .012), RX(Math.PI / 2))); put(g, box(.06, ph, .004, hex('#2e8b3d')), T(0, gy + ph / 2, .016));
      for (var l = 0; l < 1 + q * 4; l++) put(g, box(.34, .13, .004, hex('#4caf50')), M(T((l % 2 ? .19 : -.19), gy + .16 + l * .2, .02), RZ(l % 2 ? .45 : -.45))); if (q > .8) put(g, cyl(.11, .11, .004, 14, hex('#e0434a')), M(T(.02, gy + ph, .024), RX(Math.PI / 2)));
      mesh.push(st.mesh(g));
    }
    var plate = st.mesh(box(1, .1, 1)), tag = st.label('', [0, 0, 0], 'val'), time = st.label('시간의 흐름 →', [0, 0, 0], 'mini'), n = 1, shown = 1, gap = .2, sel = 0, pick = 0; tag.on = true;
    st.frame = function (dt) {
      var busy = false, e = reduced ? 1 : 1 - Math.exp(-dt * 4), g1 = n > 1 ? 6 / n : .2;
      if (shown !== n) { busy = true; var v = Math.max(18, Math.abs(n - shown) * 1.6 + n * .25) * dt; shown = reduced || Math.abs(n - shown) <= v ? n : shown + Math.sign(n - shown) * v; }
      if (Math.abs(g1 - gap) > .0002) { gap += (g1 - gap) * e; busy = true; } else gap = g1;
      if (Math.abs(pick - sel) > .003) { sel += (pick - sel) * e; busy = true; } else sel = pick;
      var m = Math.ceil(shown), len = Math.max(.6, gap * Math.max(1, m - 1)), z0 = Math.min(3, len / 2);
      st.draw(plate, M(T(0, -.06, z0 - len / 2), S(W + .5, 1, len + .7)), { c: hex('#dbe2ee') });
      for (var i = 0; i < m; i++) {
        var z = z0 - i * gap, on = i % 15 === 7, late = clamp((i - (shown - Math.max(2, n * .07))) / Math.max(2, n * .07), 0, 1), y = H / 2 + .02 + (shown < n ? late * late * 1.8 : 0) + (on ? sel * 1.35 : 0), k = i % 2 ? 1 : .86, d = on ? 0 : sel * .5;
        st.draw(mesh[Math.floor(i * F / Math.max(F, m)) % F], T(0, y, z), { c: [k * (1 - d), k * (1 - d), k * (1 - d)], emit: .4, cast: m < 60 || i % 5 === 2 || on });
      }
      var tot = pick ? Math.round(n / 15) : Math.round(shown); tag.el.innerHTML = tot + '장 ≈ <b>' + tot * 3 + 'MB</b>'; tag.at = [0, H + .25 + sel * 1.4, z0 - len * .3];
      time.on = n > 1; time.at = [W / 2 + .75, .05, z0 - len * .5];
      return busy;
    };
    return { show: function (count, p) { if (count > shown && !p) { shown = Math.min(shown, count); } n = count; pick = p ? 1 : 0; st.wake(); }, stage: st };
  }

  // 토마토 한 포기 (5회차·17회차에서 함께 씀)
  function tomato(rd, n) {
    var g = [], h = 1.35; put(g, cyl(.035, .028, h, 5, hex('#4f7f3a')), T(0, 0, 0)); put(g, cyl(.018, .018, h + .15, 4, hex('#b08a5b')), T(.07, 0, 0));
    for (var i = 0; i < 9; i++) { var a = i * 2.4 + rd(), y = .22 + i * .13, r = .27 - i * .012; put(g, ball(.2 - i * .008, n, i % 2 ? hex('#4caf50') : hex('#358c40'), .38), M(T(0, y, 0), RY(a), RZ(-.35), T(r, 0, 0))); }
    for (i = 0; i < 6; i++) { a = i * 2.1 + .5; put(g, ball(.085, n, i === 4 ? hex('#f0a13a') : hex('#e23b36')), T(Math.sin(a) * .24, .35 + i * .13, Math.cos(a) * .24)); }
    return g;
  }

  /* =========================================================
     5회차: 데이터의 대표성 — 사진을 찍은 위치가 고르게 퍼졌는지
     ========================================================= */
  function shots(host) {
    var st = Stage(host, { label: '토마토 한 포기를 둘러싼 투명한 반구 위에 사진을 찍은 위치를 작은 카메라로 나타낸 3D 그림', yaw: .45, pitch: .4, dist: 13, fov: .42, target: [0, 1.16, 0], radius: 5, sun: [.4, 1, .5], aspect: 1.6 });
    if (!st) return null;
    var RAD = 2.75, CY = .45, N = 60, g = [], rd = rand(5), i, k;
    put(g, cyl(3.15, 3.15, .12, 48, hex('#a9cc7a')), T(0, -.12, 0)); put(g, cyl(.42, .5, .45, 16, hex('#c8693f')), T(0, 0, 0)); put(g, cyl(.45, .45, .03, 16, hex('#6b4a32')), T(0, .44, 0));
    put(g, tomato(rd, 9), M(T(0, .45, 0), S(1.15))); var base = st.mesh(g);
    g = []; function arc(f, n, a, b) { for (var j = 0; j < n; j++) { var p = f(a + (b - a) * j / n), q = f(a + (b - a) * (j + 1) / n), d = sub(q, p), l = Math.hypot(d[0], d[1], d[2]); put(g, cyl(.012, .012, l, 4), M(T(p[0], p[1], p[2]), RY(Math.atan2(-d[2], d[0])), RZ(-Math.acos(clamp(d[1] / l, -1, 1))))); } }
    function at(az, el, r) { return [Math.sin(az) * Math.cos(el) * r, CY + Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r]; }
    for (i = 0; i < 8; i++) (function (az) { arc(function (e) { return at(az, e, RAD); }, 10, 0, Math.PI / 2); })(i * Math.PI / 4);
    [.02, .5, 1].forEach(function (e) { arc(function (a) { return at(a, e, RAD); }, 36, 0, Math.PI * 2); }); var dome = st.mesh(g);
    g = []; put(g, box(.34, .23, .15), T(0, 0, 0)); put(g, box(.13, .07, .1), T(0, .15, 0)); put(g, cyl(.085, .1, .13, 12, hex('#2b3340')), M(T(0, 0, -.06), RX(-Math.PI / 2))); var cam = st.mesh(g), rod = st.mesh(cyl(.022, .022, 1, 6));
    var SUN = hex('#ffc62e'), CLOUD = hex('#b9c4d6'), EVE = hex('#8a6cf0'), sets = [[], []];
    for (i = 0; i < N; i++) {
      sets[0].push([-.05 + (i % 10 - 4.5) * .125 + (rd() - .5) * .07, .16 + Math.floor(i / 10) * .14 + (rd() - .5) * .06, SUN]);
      sets[1].push([i * 2.39996, Math.asin(.06 + .9 * (i + .5) / N), [SUN, CLOUD, EVE][i % 3]]);
    }
    // 새 사진: 저녁에 찍은 사진 한 장의 바로 옆 자리
    var near = sets[1].filter(function (p) { return p[2] === EVE; }).map(function (p) { return [Math.abs(Math.atan2(Math.sin(p[0] - 1.55), Math.cos(p[0] - 1.55))) + Math.abs(p[1] - .4), p]; }).sort(function (a, b) { return a[0] - b[0]; })[0][1];
    var NEW = [near[0] + .17, near[1] + .05], cur = -1, test = false, pop = 0, tp = 0, lab = st.label('🌙 새 사진', [0, 0, 0], 'val');
    function link(a, b, c, e) { var d = sub(b, a), l = Math.hypot(d[0], d[1], d[2]); if (l > .01) st.draw(rod, M(T(a[0], a[1], a[2]), RY(Math.atan2(-d[2], d[0])), RZ(-Math.acos(clamp(d[1] / l, -1, 1))), S(1, l, 1)), { c: c, emit: e, cast: false }); }
    st.frame = function (dt) {
      var busy = false; if (cur >= 0 && pop < 1) { pop = reduced ? 1 : Math.min(1, pop + dt / 1.3); busy = true; }
      if (tp !== (test ? 1 : 0)) { tp = test ? (reduced ? 1 : Math.min(1, tp + dt * 2)) : 0; busy = true; }
      st.draw(base); st.draw(dome, null, { c: hex('#5d7fb8'), a: .5, cast: false });
      if (cur >= 0) sets[cur].forEach(function (p, i) { var u = clamp(pop * 2 - i / N, 0, 1); u = 1 - Math.pow(1 - u, 3); if (u > .02) st.draw(cam, M(T(0, CY, 0), RY(p[0]), RX(-p[1]), T(0, 0, RAD * u), S(.3 + .45 * u)), { c: p[2], emit: .25 }); });
      lab.on = test && tp > .5; var q = at(NEW[0], NEW[1], RAD + .3); lab.at = [q[0], q[1] + .3, q[2]];
      if (tp > 0) {
        st.draw(cam, M(T(0, CY, 0), RY(NEW[0]), RX(-NEW[1]), T(0, 0, RAD + .3 + (1 - tp) * 2), S(1.35)), { c: hex('#e0265e'), emit: .35 });
        if (cur >= 0 && tp === 1) sets[cur].map(function (p) { var a = at(p[0], p[1], RAD), d = sub(a, q); return [Math.hypot(d[0], d[1], d[2]), a]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 3).forEach(function (x) { link(q, x[1], x[0] < 1.7 ? hex('#12a150') : hex('#e0265e'), .8); });
      }
      return busy;
    };
    return { set: function (i) { if (i !== cur) pop = 0; cur = i; test = false; tp = 0; st.wake(); }, test: function () { test = true; st.wake(); }, stage: st };
  }

  /* =========================================================
     14회차: 컬러 사진 = 빨강·초록·파랑 숫자 세 장
     ========================================================= */
  var PIC = {
    art: ['bbbbbggbbbbb', 'bbbgbggbgbbb', 'bbbbggggbbbb', 'bbrrgrrgrrbb', 'brhrrrrrrrrb', 'rhhrrrrrrrrr', 'rhrrrrrrrrrr', 'rrrrrrrrrrrd', 'rrrrrrrrrrdd', 'brrrrrrrrddb', 'bbrrrrrdddbb', 'bbbrrdddbbbb'],
    col: { b: [190, 220, 245], g: [70, 160, 75], r: [214, 52, 46], h: [245, 140, 125], d: [165, 30, 35] },
    at: function (y, x) { return PIC.col[PIC.art[y][x]]; },
    tint: function (v, k) { if (k < 0) return v.map(function (n) { return n / 255; }); var c = [.05, .05, .05]; c[k] = .1 + .9 * v[k] / 255; if (k === 2) c[1] = .3 * v[2] / 255; return c; }
  };
  function rgb(host) {
    var o = { label: '토마토 사진이 빨강, 초록, 파랑 숫자 판 세 장으로 나뉘는 3D 그림', yaw: -.72, pitch: .2, yawLim: .7, dist: 15.5, fov: .42, target: [0, 0, 0], radius: 6, sun: [-.3, 1, 1], aspect: 1.7 }, st = Stage(host, o);
    if (!st) return null; st.yaw = -.25; // 겹쳐 있을 때는 정면에 가깝게
    var P = .27, X = function (x) { return (x - 5.5) * P; }, Y = function (y) { return (5.5 - y) * P; };
    var sheet = [-1, 0, 1, 2].map(function (k) { var g = []; put(g, box(12 * P + .1, 12 * P + .1, .05, k < 0 ? W1 : [.12, .13, .18]), T(0, 0, -.05)); PIC.art.forEach(function (r, y) { for (var x = 0; x < 12; x++) put(g, box(P * .93, P * .93, .06, PIC.tint(PIC.at(y, x), k)), T(X(x), Y(y), 0)); }); return st.mesh(g); });
    var g = []; [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(function (d) { put(g, box(d[0] ? .05 : P + .1, d[1] ? .05 : P + .1, .1), T(d[0] * (P / 2 + .03), d[1] * (P / 2 + .03), .03)); }); var ring = st.mesh(g), cube = st.mesh(box(1, 1, 1));
    var names = ['원본', '빨강', '초록', '파랑'].map(function (n, i) { return st.label(n, [0, 0, 0], i ? '' : 'mini'); }), vals = [0, 1, 2].map(function () { return st.label('', [0, 0, 0], 'mini'); });
    ['', '#c0263a', '#1c7a3a', '#1f5fd0'].forEach(function (c, i) { if (c) { names[i].el.style.background = c; vals[i - 1].el.style.background = c; } });
    var sep = 0, goal = 0, sel = null;
    st.frame = function (dt) {
      var d = goal - sep, busy = Math.abs(d) > .002, was = sep; sep = busy && !reduced ? sep + d * (1 - Math.exp(-dt * 5)) : goal; st.yaw -= (sep - was) * .47; o.dist = 9.4 + 4.8 * sep;
      var Z = [-3.15, -1.05, 1.05, 3.15].map(function (z) { return z * sep; });
      sheet.forEach(function (m, i) { if (i && sep < .03) return; st.draw(m, T(0, 0, sep < .03 ? 0 : Z[i]), { emit: .75 }); });
      names.forEach(function (l, i) { l.on = sep > .6; l.at = [0, 6 * P + .12, Z[i]]; });
      if (sel) {
        var x = X(sel[1]), y = Y(sel[0]), v = PIC.at(sel[0], sel[1]);
        Z.forEach(function (z, i) { if (!i || sep > .03) st.draw(ring, T(x, y, z), { c: W1, emit: 1, cast: false }); });
        if (sep > .1) st.draw(cube, M(T(x, y, 0), S(.03, .03, 6.3 * sep)), { c: W1, emit: 1, cast: false });
        vals.forEach(function (l, i) { l.on = sep > .8; l.el.textContent = v[i]; l.at = [x, y + .22, Z[i + 1] + .1]; });
      } else vals.forEach(function (l) { l.on = false; });
      return busy;
    };
    return { split: function (on) { goal = on ? 1 : 0; st.wake(); }, pick: function (p) { sel = p; st.wake(); }, stage: st };
  }

  /* =========================================================
     17회차: 영상 프롬프트의 카메라 움직임과 분위기
     ========================================================= */
  function film(host) {
    var o = { label: '토마토 수확, 황금빛 벼, 드론 방제 장면을 줌인, 드론, 고정, 트래킹 카메라로 찍어 보는 3D 장면', yaw: .25, pitch: .16, dist: 12, fov: .6, target: [0, 1, 0], radius: 10, sun: [-.55, .9, .7], aspect: 1.7 }, st = Stage(host, o);
    if (!st) return null;
    var g = [], bk = [], rd = rand(3), i, x;
    put(bk, box(80, .2, 60, hex('#8cc264')), T(0, -.1, -8)); put(g, box(80, .02, 1.7, hex('#dcc296')), T(0, .01, 0));
    var kinds = [tomato(rd, 6), tomato(rd, 6)];
    [-1.75, -3.3, -4.85].forEach(function (z) { put(g, box(30, .12, .8, hex('#8a6243')), T(0, .02, z)); for (x = -14; x <= 14; x += .85) put(g, kinds[rd() < .5 ? 0 : 1], M(T(x + rd() * .1, .06, z), RY(rd() * 6), S(.92 + rd() * .22))); });
    [1.9, 3].forEach(function (z) { put(g, box(30, .1, .7, hex('#8a6243')), T(0, .02, z)); for (x = -14; x <= 14; x += .7) put(g, ball(.24, 7, rd() < .5 ? hex('#7ccf5a') : hex('#5fb84a'), .72), T(x, .14, z)); });
    for (i = 0; i < 7; i++) put(bk, ball(7 + rd() * 3, 14, mix(hex('#5fa653'), hex('#8fbf8a'), rd()), .42), T(-27 + i * 9, -.8, -25 - rd() * 4));
    for (i = 0; i < 26; i++) { x = -18 + i * 1.45; var s = .9 + rd() * .8; put(bk, cyl(.12, .1, .6, 6, hex('#7a5236')), M(T(x, 0, -12 - rd() * 3), S(s))); put(bk, cyl(.75, 0, 2, 8, hex('#2f7d46')), M(T(x, .45 * s, -12 - rd() * 3), S(s))); }
    put(g, box(3.4, 1.9, 2.6, hex('#c94f3d')), T(5.6, .95, -8.6)); [1, -1].forEach(function (k) { put(g, box(3.7, .12, 1.75, hex('#6b4438')), M(T(5.6, 2.35, -8.6 + k * .68), RX(k * .6))); }); put(g, box(1, 1.3, .06, hex('#f4ead8')), T(5.6, .65, -7.28));
    var land = st.mesh(bk), tomatoes = st.mesh(g), rice, orchard, drone, rotor, apple = st.mesh(ball(.095, 9, hex('#e23b36')));
    // 황금빛 논 (처음 누를 때 만듦)
    function makeRice() {
      var r = rand(11), q = [], c1 = hex('#b98a2c'), c2 = hex('#e2b33c'), c3 = hex('#f4cf62'), z, k;
      put(q, box(60, .04, 34, hex('#a5822f')), T(0, .02, -6)); put(q, box(60, .16, .85, hex('#9db55a')), T(0, .06, 1.25));
      for (z = -15; z < 7.4; z += z < -6 || z > 4 ? .5 : .36) {
        if (z > .62 && z < 1.88) continue;
        for (var wx = z < -6 ? 15 : 10.5, x = -wx; x < wx; x += z < -6 ? .42 : .3) {
          var px = x + r() * .2, pz = z + r() * .22, h = .78 + r() * .24, col = mix(c1, c2, r());
          for (k = 0; k < 3; k++) { var a = r() * 6.28, dx = Math.cos(a), dz = Math.sin(a), b = .035; tri(q, [px - dz * b, 0, pz + dx * b], [px + dz * b, 0, pz - dx * b], [px + dx * .15, h, pz + dz * .15], col); }
          for (k = 0; k < 2; k++) { // 고개 숙인 이삭: 가는 줄기 끝이 아래로 휨
            a = (k ? 2.6 : 0) + r() * 1.4 - .7; dx = Math.cos(a); dz = Math.sin(a); var L = .15 + r() * .07, w2 = .028, A = [px + dx * .05, h + .03, pz + dz * .05], C = [px + dx * L, h + .02, pz + dz * L], E2 = [px + dx * (L + .11), h - .17, pz + dz * (L + .11)];
            tri(q, A, [C[0] - dz * w2, C[1], C[2] + dx * w2], [C[0] + dz * w2, C[1] + .02, C[2] - dx * w2], k ? c2 : c3); tri(q, [C[0] - dz * w2, C[1], C[2] + dx * w2], [C[0] + dz * w2, C[1] + .02, C[2] - dx * w2], E2, k ? c3 : c2);
          }
        }
      }
      return st.mesh(q);
    }
    // 사과 과수원과 농업용 드론
    function makeOrchard() {
      var r = rand(8), q = [], z, x, k;
      [-6.6, -4.1, -1.6, 1.1].forEach(function (z, n) {
        put(q, box(34, .03, 1.1, hex('#a9925f')), T(0, .02, z));
        for (x = -14 + n % 2; x < 15; x += 2) {
          var s = .9 + r() * .25, m = M(T(x + r() * .2, 0, z), RY(r() * 6), S(s));
          put(q, cyl(.13, .09, .9, 7, hex('#7a5236')), m); [[0, 1.45, 0, .62], [.42, 1.2, .1, .42], [-.36, 1.22, .25, .44], [0, 1.2, -.42, .4]].forEach(function (b, j) { put(q, ball(b[3], 9, j % 2 ? hex('#4f9d45') : hex('#3f8b3d'), .85), M(m, T(b[0], b[1], b[2]))); });
          for (k = 0; k < 9; k++) { var a = k * 2.4, y = .95 + k * .09, w = .62 - Math.abs(k - 3) * .045; put(q, ball(.085, 6, hex('#e23b36')), M(m, T(Math.cos(a) * w, y, Math.sin(a) * w))); }
        }
      });
      return st.mesh(q);
    }
    function makeDrone() {
      var q = [], dk = hex('#2f3947'); put(q, box(.62, .2, .5, hex('#f4f6fa')), T(0, 0, 0)); put(q, box(.4, .24, .36, hex('#4aa3e8')), T(0, -.2, 0)); put(q, box(.16, .1, .06, hex('#e23b36')), T(.2, 0, .27));
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (p) { put(q, box(1.02, .06, .07, dk), M(T(p[0] * .34, .04, p[1] * .34), RY(-p[0] * p[1] * Math.PI / 4), T(p[0] * .1, 0, 0))); put(q, cyl(.075, .075, .17, 9, dk), T(p[0] * .74, .02, p[1] * .74)); });
      [-.3, .3].forEach(function (z) { put(q, box(.05, .42, .05, dk), T(-.24, -.24, z)); put(q, box(.05, .42, .05, dk), T(.24, -.24, z)); put(q, box(.8, .05, .05, dk), T(0, -.45, z)); });
      put(q, box(.06, .04, 1.7, dk), T(0, -.34, 0));
      return st.mesh(q);
    }
    // 농부 (앞 = +z)
    var skin = hex('#f0c39a'), blue = hex('#3565b8'), straw = hex('#ecc866');
    g = []; put(g, box(.5, .62, .3, hex('#f2efe6')), T(0, 1.2, 0)); put(g, box(.52, .42, .32, blue), T(0, .98, 0)); put(g, box(.3, .3, .03, blue), T(0, 1.27, .155)); put(g, cyl(.4, .4, .035, 20, straw), T(0, 1.81, 0)); put(g, cyl(.21, .15, .17, 16, straw), T(0, 1.83, 0)); var body = st.mesh(g);
    g = []; put(g, ball(.19, 14, skin), T(0, 1.72, 0)); [-.07, .07].forEach(function (e) { put(g, ball(.022, 6, hex('#2b2320')), T(e, 1.73, .175)); }); var head = st.mesh(g);
    g = []; put(g, box(.19, .7, .22, blue), T(0, -.35, 0)); put(g, box(.21, .14, .34, hex('#4a3a2c')), T(0, -.74, .05)); var leg = st.mesh(g);
    g = []; put(g, box(.13, .5, .15, hex('#f2efe6')), T(0, -.25, 0)); put(g, ball(.08, 8, skin), T(0, -.56, 0)); var arm = st.mesh(g);
    g = []; put(g, cyl(.24, .29, .24, 14, hex('#b07b45')), T(0, 0, 0)); var basket = st.mesh(g), sunM = st.mesh(ball(1.1, 18));
    var MOOD = [{ sun: [1.2, .98, .72], sky: [.5, .47, .5], bg: ['#ffd9a0', '#fff3dc'], disc: '#fff0b8', y: 5.2 }, { sun: [1.2, .56, .3], sky: [.4, .32, .46], bg: ['#6b4f94', '#ff9f63'], disc: '#ff7a3c', y: 3.4 }, { sun: [1.08, 1.02, .92], sky: [.5, .56, .64], bg: ['#63b2ff', '#e2f3ff'], disc: '#fff6cf', y: 8 }];
    var CAM = ['줌인', '드론 샷', '고정', '트래킹'], FARM = ['다가갈수록 인물에 집중돼요', '하늘에서 넓은 밭을 보여 줘요', '카메라는 그대로, 사람만 움직여요', '인물과 나란히 따라가요'];
    var CAP = [FARM, FARM, ['다가갈수록 이삭이 크게 보여요', '하늘에서 넓은 논을 보여 줘요', '카메라는 그대로, 벼만 물결쳐요', '걷는 사람과 나란히 따라가요'], ['다가갈수록 드론에 집중돼요', '하늘에서 과수원 전체를 보여 줘요', '카메라는 그대로, 드론만 움직여요', '드론과 나란히 따라가요']];
    var NAME = ['🎬 예시 장면', '🍅 토마토 수확', '🌾 황금빛 벼', '🚁 드론 방제'], STYLE = ['', 'saturate(1.45) contrast(1.12)', 'saturate(1.55) brightness(1.06)'];
    var hud = document.createElement('div'); hud.className = 's3d-hud'; hud.innerHTML = '<span class="name"></span><span class="rec">● <i>0초</i></span><span class="cap"></span>'; host.appendChild(hud);
    var sec = hud.querySelector('i'), cap = hud.querySelector('.cap'), nameEl = hud.querySelector('.name'), shot = 0, mood = 0, tt = 0, sc = 0, len = 5, clock = 0;
    function look() { var m = MOOD[mood]; st.sunC = m.sun; st.sky = m.sky; host.style.background = 'linear-gradient(' + m.bg.join(',') + ')'; cap.innerHTML = '<b>' + CAM[shot] + '</b> ' + CAP[sc][shot]; nameEl.textContent = NAME[sc]; }
    look();
    st.frame = function (dt) {
      tt = reduced ? len * .6 : (tt + dt) % (len + 1.2); clock += reduced ? 0 : dt; var u = Math.min(1, tt / len), e = u * u * (3 - 2 * u);
      sec.textContent = Math.floor(u * len) + '초';
      st.draw(land); st.draw(sunM, T(-9, MOOD[mood].y, -30), { c: hex(MOOD[mood].disc), emit: 1, cast: false }); st.point(-9, MOOD[mood].y, -29, 7, hex(MOOD[mood].disc), .45, 0);
      if (sc === 2) riceShot(u, e); else if (sc === 3) droneShot(u, e); else farmShot(u, e);
      return !reduced;
    };
    // 농부: 걷기 + 팔 각도를 따로 줄 수 있음
    function farmer(x, z, yaw, mv, armA, armB) {
      var ph = mv ? tt * 6.5 : 0, sw = Math.sin(ph) * .5, bob = mv ? Math.abs(Math.cos(ph)) * .04 : Math.sin(clock * 2) * .008, F = M(T(x, .02 + bob, z), RY(yaw)), out = [];
      st.draw(body, F); st.draw(head, F, { emit: .5 });
      [-1, 1].forEach(function (k) { st.draw(leg, M(F, T(k * .13, .82, 0), RX(k * sw))); var A = M(F, T(k * .32, 1.46, 0), k < 0 ? armA || RX(-k * sw * .8) : armB || RX(-k * sw * .8)); st.draw(arm, A); out.push(M(A, T(0, -.6, 0))); });
      return { F: F, hand: out };
    }
    function riceShot(u, e) {
      if (!rice) rice = makeRice();
      var walk = shot === 3, fx = -4.6 + 9.2 * u;
      if (shot === 0) { o.target = [0, .8, .1 - .3 * e]; o.dist = 11.5 - 7.9 * e; st.yaw = .3 - .2 * e; st.pitch = .19 + .05 * e; }
      else if (shot === 1) { o.target = [-2.5 + 5 * u, 0, -.6]; o.dist = 13; st.yaw = -.15 + .3 * u; st.pitch = 1.02; }
      else if (shot === 2) { o.target = [0, 1.2, -1]; o.dist = 10; st.yaw = .1; st.pitch = .2; }
      else { o.target = [fx + .3, 1.1, 1.25]; o.dist = 6.4; st.yaw = .42; st.pitch = .2; farmer(fx, 1.25, 1.35, u < 1 && !reduced); }
      st.draw(rice, null, { wind: [clock, .3], cast: false });
    }
    function droneShot(u, e) {
      if (!orchard) { orchard = makeOrchard(); drone = makeDrone(); rotor = st.mesh(cyl(.42, .42, .012, 22, W1)); }
      var fx = shot === 0 ? -1.6 + 2.4 * u : -5.2 + 10.4 * u, y = 3.05 + Math.sin(clock * 2.2) * .06, z = -1.6;
      if (shot === 0) { o.target = [fx * e, 1.4 + 1.25 * e, z]; o.dist = 13.5 - 8.7 * e; st.yaw = .35 - .1 * e; st.pitch = .16; }
      else if (shot === 1) { o.target = [-3 + 6 * u, 0, -2.2]; o.dist = 13.5; st.yaw = -.12 + .24 * u; st.pitch = 1.1; }
      else if (shot === 2) { o.target = [0, 1.95, z]; o.dist = 10.5; st.yaw = .05; st.pitch = .13; }
      else { o.target = [fx, 2.2, z]; o.dist = 7.2; st.yaw = .4; st.pitch = .14; }
      st.draw(orchard);
      var D = M(T(fx, y, z), RY(.15), RZ(-.09)); st.draw(drone, D);
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (p) { var R = M(D, T(p[0] * .74, .2, p[1] * .74)); st.draw(rotor, R, { c: hex('#dfe7f2'), a: .5, cast: false }); st.draw(rotor, M(R, RY(clock * 23 * p[0]), S(1, 1.6, .1)), { c: hex('#39424f') }); });
      // 약제 분무: 날개 바람을 타고 아래로 퍼짐
      for (var n = 0; n < 170; n++) { var v = clock * .85 + n * .618, a = v - Math.floor(v), s = (n % 13 / 6 - 1), old = a * 1.1; st.point(fx - old * (shot === 0 ? .5 : 1.5) + Math.sin(n * 1.7) * .16 * (1 + a * 2), y - .38 - a * 1.75, z + s * (.8 + a * .55), .1 + a * .28, [.93, .98, 1], .62 * (1 - a) * Math.min(1, a * 9), .1); }
    }
    function farmShot(u, e) {
      var pick = sc === 1, walk = shot !== 0 && !(pick && shot === 2), fx = walk ? -4.6 + 9.2 * u : 0, mv = walk && u < 1 && !reduced;
      if (shot === 0) { o.target = [0, .95 + .5 * e, 0]; o.dist = 14 - 10.2 * e; st.yaw = .3 - .12 * e; st.pitch = .17 - .09 * e; if (pick) { o.target = [.4 * e, .95 + .02 * e, -.2 * e]; o.dist = 14 - 8.6 * e; st.pitch = .17; } }
      else if (shot === 1) { o.target = [-3.5 + 7 * u, 0, -1.6]; o.dist = 13; st.yaw = -.15 + .3 * u; st.pitch = 1.12; }
      else if (shot === 2) { o.target = [0, 1.35, 0]; o.dist = 10.5; st.yaw = 0; st.pitch = .13; }
      else { o.target = [fx + .3, 1.15, 0]; o.dist = 6.2; st.yaw = .42; st.pitch = .12; }
      st.draw(tomatoes);
      if (pick) {
        // 한 번에 1.25초: 따기(앞 절반) → 바구니에 담기(뒤 절반)
        var N = tt / 1.25, n = Math.floor(N), c = N - n, sm = function (a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, r = sm(0, .32, c) - sm(.42, .75, c), z = -.55, B, H, i;
        if (walk) { H = farmer(fx, z, 1.35, mv, RX(-.95), M(RZ(.5 + r * .9), RX(-.95 + r * .5))); B = M(H.F, T(0, .98, .52)); }
        else { H = farmer(0, z, 1.0 + r * 1.35, false, RX(-.75 - r * .75), RX(-.75 - r * .95)); B = M(T(.72, .02, .12), S(1.35)); }
        st.draw(basket, B); var full = Math.min(9, (walk ? 3 : 2) + n);
        for (i = 0; i < full; i++) st.draw(apple, M(B, T(Math.sin(i * 2.4) * .06 * Math.sqrt(i), .23 + (i > 5 ? .07 : 0), Math.cos(i * 2.4) * .06 * Math.sqrt(i))), { spec: .3 });
        if (c > .3 && c < .98) { var h = H.hand[1], f = sm(.7, .97, c), P = [h[12] + (B[12] - h[12]) * f, h[13] - .02 + (B[13] + .3 - h[13]) * f + Math.sin(f * Math.PI) * .12, h[14] + (B[14] - h[14]) * f]; st.draw(apple, M(T(P[0], P[1], P[2]), S(1.15)), { spec: .3 }); }
        return;
      }
      var ph = mv ? tt * 6.5 : 0, sw = Math.sin(ph) * .5, bob = mv ? Math.abs(Math.cos(ph)) * .04 : Math.sin(tt * 2) * .008, F = M(T(fx, .02 + bob, 0), RY(walk ? 1.35 : .12));
      st.draw(body, F); st.draw(head, F, { emit: .5 }); [-1, 1].forEach(function (k) { st.draw(leg, M(F, T(k * .13, .82, 0), RX(k * sw))); st.draw(arm, M(F, T(k * .32, 1.46, 0), RX(-.95), RZ(-k * .22))); }); var B0 = M(F, T(0, .98, .52)); st.draw(basket, B0); for (var j = 0; j < 9; j++) st.draw(apple, M(B0, T(Math.sin(j * 2.4) * .06 * Math.sqrt(j), .25, Math.cos(j * 2.4) * .06 * Math.sqrt(j))), { spec: .3 });
    }
    return { pick: function (key, i) { if (key === 'scene') { sc = i; tt = 0; } else if (key === 'camera') { shot = i; tt = 0; } else if (key === 'mood') mood = i; else if (key === 'len') { len = i ? 8 : 5; tt = 0; } else if (key === 'style') { st.toon = i === 2 ? 1 : 0; host.querySelector('canvas').style.filter = STYLE[i]; } else return; look(); st.wake(); }, stage: st };
  }

  window.S3D = { slope: slope, farm: farm, reservoir: reservoir, conv: conv, net: net, frames: frames, shots: shots, rgb: rgb, film: film, PIC: PIC, SLOPE: SLOPE, CONV: CONV };
})();
