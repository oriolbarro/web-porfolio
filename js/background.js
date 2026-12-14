// Fondo animado de la portada, para las páginas interiores.
// Es el mismo ruido en tonos barro que se mueve lentamente, con viñeta y grano.
// Usa la hora real como reloj, así el fondo continúa igual al cambiar de página.
(function () {
  const canvas = document.createElement('canvas');
  canvas.className = 'bg-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { antialias: false });
  if (!gl) return;
  document.body.prepend(canvas);
  document.body.classList.add('has-bg');

  const vert = `
    attribute vec2 p;
    varying vec2 vUv;
    void main() { vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

  const frag = `
    precision highp float;
    varying vec2 vUv;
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

    void main() {
      vec2 uv = vUv;
      float aspect = uRes.x / uRes.y;
      vec2 p = vec2(uv.x * aspect, uv.y) * 1.6;
      float t = uTime * 0.05;
      float q = fbm(p + vec2(t, -t * 0.7));
      float n = fbm(p + 2.2 * q + vec2(-t * 0.6, t));
      vec3 dark = vec3(0.043, 0.035, 0.031);
      // Humo rojo: más cantidad y un tono más rojo, con zonas más intensas
      vec3 red = vec3(0.58, 0.07, 0.04);
      vec3 hot = vec3(0.85, 0.16, 0.08);
      float smoke = smoothstep(0.32, 0.85, n);
      vec3 col = mix(dark, red, smoke * 0.95);
      col = mix(col, hot, smoothstep(0.7, 1.0, n) * 0.55);
      vec3 clay = red;
      vec2 c = uv - 0.5;
      col *= 1.0 - dot(c, c) * 1.1;
      col += (hash(uv * uRes + fract(uTime) * 100.0) - 0.5) * 0.045;
      gl_FragColor = vec4(col, 1.0);
    }`;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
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
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uRes = gl.getUniformLocation(prog, 'uRes');

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
  }
  resize();
  addEventListener('resize', resize);

  (function frame() {
    gl.uniform1f(uTime, (Date.now() / 1000) % 3600);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    requestAnimationFrame(frame);
  })();
})();
