// Portada con efecto líquido (WebGL).
// - El texto "PORFOLIO BARRO" se dibuja en un canvas 2D y se usa como textura.
// - El ratón pinta una "estela" en otro canvas pequeño: cada mancha guarda
//   la dirección y la fuerza del movimiento, y se va desvaneciendo.
// - El shader usa esa estela para desplazar el texto y el fondo, así parece líquido.
// - El fondo es un ruido animado en tonos barro que se mueve lentamente.
(function () {
  const canvas = document.getElementById('liquid');
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  if (!gl) { document.body.classList.add('no-webgl'); return; }

  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const titles = window.I18N ? window.I18N.T['intro.title'] : { es: ['PORFOLIO', 'BARRO'] };
  let TITLE = titles[window.I18N ? window.I18N.lang : 'es'];

  // ---------- Canvas de texto ----------
  const textCanvas = document.createElement('canvas');
  const tctx = textCanvas.getContext('2d');

  function drawText() {
    const w = canvas.width, h = canvas.height;
    textCanvas.width = w; textCanvas.height = h;
    tctx.clearRect(0, 0, w, h);
    tctx.fillStyle = '#f2ebe3';
    tctx.textAlign = 'center';
    tctx.textBaseline = 'middle';
    tctx.font = '400 100px Anton, sans-serif';
    const widest = Math.max(...TITLE.map((t) => tctx.measureText(t).width));
    const size = Math.min((w * 0.84) / widest * 100, h * 0.38);
    tctx.font = `400 ${size}px Anton, sans-serif`;
    const lh = size * 0.98;
    TITLE.forEach((line, i) => {
      tctx.fillText(line, w / 2, h / 2 + (i - (TITLE.length - 1) / 2) * lh);
    });
  }

  // ---------- Canvas de estela del ratón ----------
  const trail = document.createElement('canvas');
  const rctx = trail.getContext('2d');
  function sizeTrail() {
    trail.width = 256;
    trail.height = Math.max(1, Math.round(256 * canvas.height / canvas.width));
    rctx.fillStyle = 'rgb(128,128,0)';
    rctx.fillRect(0, 0, trail.width, trail.height);
  }

  let mouse = null, last = null;
  addEventListener('mousemove', (e) => { mouse = { x: e.clientX, y: e.clientY }; });
  addEventListener('touchmove', (e) => {
    const t = e.touches[0]; mouse = { x: t.clientX, y: t.clientY };
  }, { passive: true });

  function stamp(x, y, vx, vy, strength) {
    const r = trail.width * 0.11;
    const cx = x / innerWidth * trail.width;
    const cy = y / innerHeight * trail.height;
    const red = Math.round(128 + Math.max(-1, Math.min(1, vx)) * 127);
    const green = Math.round(128 + Math.max(-1, Math.min(1, vy)) * 127);
    const g = rctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${red},${green},255,${strength})`);
    g.addColorStop(1, `rgba(${red},${green},255,0)`);
    rctx.fillStyle = g;
    rctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }

  function updateTrail() {
    // Desvanece la estela poco a poco hacia "sin movimiento"
    rctx.fillStyle = 'rgba(128,128,0,0.06)';
    rctx.fillRect(0, 0, trail.width, trail.height);
    if (mouse && last) {
      const dx = mouse.x - last.x, dy = mouse.y - last.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.5) {
        const steps = Math.min(12, Math.ceil(dist / 12));
        const strength = Math.min(dist / 40, 1) * 0.5;
        for (let i = 1; i <= steps; i++) {
          stamp(last.x + dx * i / steps, last.y + dy * i / steps, dx / 30, dy / 30, strength);
        }
      }
    }
    if (mouse) last = { ...mouse };
  }

  // ---------- WebGL ----------
  const vert = `
    attribute vec2 p;
    varying vec2 vUv;
    void main() { vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

  const frag = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uText;
    uniform sampler2D uTrail;
    uniform float uTime;
    uniform vec2 uRes;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
                 mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
      return v;
    }

    // Tinta corrida: suaviza el borde de la letra y lo rompe con ruido
    // para que parezca tinta absorbida por el papel.
    float ink(vec2 uv) {
      float k = max(1.0, uRes.x / 1500.0);
      vec2 px = k / uRes;
      float s = texture2D(uText, uv).a * 0.36;
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 0.785398;
        vec2 dir = vec2(cos(a), sin(a));
        s += texture2D(uText, uv + dir * px * 2.4).a * 0.05;
        s += texture2D(uText, uv + dir * px * 4.8).a * 0.03;
      }
      vec2 fc = gl_FragCoord.xy / k;
      float fiber = hash(floor(fc * 0.9));
      float blot = noise(fc * 0.06);
      return smoothstep(0.47, 0.56, s + (fiber - 0.5) * 0.5 + (blot - 0.5) * 0.22);
    }

    void main() {
      vec2 uv = vUv;
      vec4 tr = texture2D(uTrail, uv);
      vec2 d = (tr.rg - 0.5) * 2.0 * tr.b;
      d.y = -d.y;

      // Pequeña ondulación constante para que el texto "respire"
      vec2 wobble = vec2(sin(uv.y * 9.0 + uTime * 0.8), cos(uv.x * 7.0 + uTime * 0.6)) * 0.0012;
      vec2 duv = uv - d * 0.07 + wobble;

      // Fondo: ruido que fluye lentamente en tonos barro
      float aspect = uRes.x / uRes.y;
      vec2 p = vec2(duv.x * aspect, duv.y) * 1.6;
      float t = uTime * 0.05;
      float q = fbm(p + vec2(t, -t * 0.7));
      float n = fbm(p + 2.2 * q + vec2(-t * 0.6, t));
      vec3 dark = vec3(0.043, 0.035, 0.031);
      vec3 clay = vec3(0.42, 0.17, 0.08);
      vec3 col = mix(dark, clay, smoothstep(0.45, 0.95, n) * 0.85);
      col += clay * 0.35 * tr.b;

      // Viñeta
      vec2 c = vUv - 0.5;
      col *= 1.0 - dot(c, c) * 1.1;

      // Texto con separación de color (como un líquido que refracta)
      vec2 split = d * 0.007;
      float tr_ = ink(duv + split);
      float tg_ = ink(duv);
      float tb_ = ink(duv - split);
      vec3 ink = vec3(0.95, 0.92, 0.89);
      col = mix(col, ink, vec3(tr_, tg_, tb_));

      // Grano de película
      col += (hash(vUv * uRes + fract(uTime) * 100.0) - 0.5) * 0.045;

      gl_FragColor = vec4(col, 1.0);
    }`;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s);
    return s;
  }
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  function makeTex(unit) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const textTex = makeTex(0);
  const trailTex = makeTex(1);
  gl.uniform1i(gl.getUniformLocation(prog, 'uText'), 0);
  gl.uniform1i(gl.getUniformLocation(prog, 'uTrail'), 1);
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uRes = gl.getUniformLocation(prog, 'uRes');

  function upload(unit, tex, source) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  }

  function resize() {
    canvas.width = Math.round(innerWidth * DPR);
    canvas.height = Math.round(innerHeight * DPR);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    drawText();
    upload(0, textTex, textCanvas);
    sizeTrail();
  }

  const start = performance.now();
  function frame() {
    updateTrail();
    upload(1, trailTex, trail);
    gl.uniform1f(uTime, (performance.now() - start) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    requestAnimationFrame(frame);
  }

  // Espera a que cargue la tipografía antes de dibujar el texto
  const ready = document.fonts ? document.fonts.load('400 100px Anton') : Promise.resolve();
  ready.catch(() => {}).then(() => {
    resize();
    addEventListener('resize', resize);
    // Cambio de idioma: redibuja el título
    addEventListener('langchange', (e) => {
      TITLE = titles[e.detail] || titles.es;
      drawText();
      upload(0, textTex, textCanvas);
    });
    requestAnimationFrame(frame);
  });
})();

// ---------- "Click to start" → página de proyectos ----------
(function () {
  const fade = document.querySelector('.fade');
  let leaving = false;
  function go() {
    if (leaving) return;
    leaving = true;
    fade.classList.add('on');
    setTimeout(() => { location.href = 'proyectos.html'; }, 700);
  }
  document.querySelector('.intro').addEventListener('click', go);
  addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') go(); });
  // Si vuelve con el botón "atrás", quita el fundido
  addEventListener('pageshow', () => { leaving = false; fade.classList.remove('on'); });
})();
