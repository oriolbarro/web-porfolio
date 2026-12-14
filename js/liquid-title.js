// Efecto líquido para los títulos de las páginas interiores.
// Encima de cada título (.projects-title) se pone un canvas WebGL que dibuja
// el mismo texto y lo deforma siguiendo el ratón, como en la portada.
(function () {
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const PAD = 60; // margen alrededor del texto para que las letras puedan "salirse" al deformarse

  const vert = `
    attribute vec2 p;
    varying vec2 vUv;
    void main() { vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

  const frag = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uText;
    uniform sampler2D uTrail;
    void main() {
      vec4 tr = texture2D(uTrail, vUv);
      vec2 d = (tr.rg - 0.5) * 2.0 * tr.b;
      d.y = -d.y;
      vec2 uv = vUv - d * 0.09;
      vec2 split = d * 0.006;
      float r = texture2D(uText, uv + split).a;
      float g = texture2D(uText, uv).a;
      float b = texture2D(uText, uv - split).a;
      float a = max(r, max(g, b));
      vec3 ink = vec3(0.95, 0.92, 0.89);
      vec3 col = a > 0.0 ? ink * vec3(r, g, b) / a : vec3(0.0);
      gl_FragColor = vec4(col, a);
    }`;

  function setup(title) {
    const canvas = document.createElement('canvas');
    canvas.className = 'title-liquid';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { premultipliedAlpha: false, alpha: true });
    if (!gl) return; // sin WebGL el título se queda como texto normal

    // El texto traducible va en un span interior; así, al cambiar de idioma
    // solo se reemplaza el texto y el canvas del efecto no se borra.
    if (title.dataset.i18n) {
      const inner = document.createElement('span');
      inner.className = 'title-text';
      inner.dataset.i18n = title.dataset.i18n;
      inner.innerHTML = title.innerHTML;
      title.removeAttribute('data-i18n');
      title.innerHTML = '';
      title.appendChild(inner);
    }
    title.classList.add('has-liquid');
    title.appendChild(canvas);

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
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    function makeTex(unit) {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    }
    const textTex = makeTex(0), trailTex = makeTex(1);
    gl.uniform1i(gl.getUniformLocation(prog, 'uText'), 0);
    gl.uniform1i(gl.getUniformLocation(prog, 'uTrail'), 1);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    function upload(unit, tex, src) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    }

    const textCanvas = document.createElement('canvas');
    const tctx = textCanvas.getContext('2d');
    const trail = document.createElement('canvas');
    const rctx = trail.getContext('2d');

    // Dibuja el texto del título con su misma tipografía y tamaño
    function render() {
      const rect = title.getBoundingClientRect();
      const cs = getComputedStyle(title);
      const w = rect.width + PAD * 2, h = rect.height + PAD * 2;
      canvas.style.left = -PAD + 'px';
      canvas.style.top = -PAD + 'px';
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      canvas.width = textCanvas.width = Math.round(w * DPR);
      canvas.height = textCanvas.height = Math.round(h * DPR);
      gl.viewport(0, 0, canvas.width, canvas.height);

      tctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      tctx.clearRect(0, 0, w, h);
      tctx.fillStyle = '#fff';
      const stretch = parseFloat(cs.fontStretch) >= 112 ? 'expanded' : 'normal';
      tctx.font = `${cs.fontWeight} ${stretch} ${cs.fontSize} ${cs.fontFamily}`;
      if ('fontStretch' in tctx) tctx.fontStretch = stretch;
      if ('letterSpacing' in tctx) tctx.letterSpacing = cs.letterSpacing;
      tctx.textBaseline = 'alphabetic';
      const text = (title.querySelector('.title-text') || title).innerText.trim();
      // Parte el texto en líneas igual que el navegador (para títulos largos)
      const maxW = title.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0);
      const lines = [];
      let line = '';
      text.split(/\s+/).forEach((word) => {
        const test = line ? line + ' ' + word : word;
        if (line && tctx.measureText(test).width > maxW + 1) { lines.push(line); line = word; }
        else line = test;
      });
      if (line) lines.push(line);
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 0.95;
      const cap = tctx.measureText('H').actualBoundingBoxAscent;
      const top = PAD + (rect.height - lh * lines.length) / 2;
      lines.forEach((l, i) => {
        tctx.fillText(l, PAD + parseFloat(cs.paddingLeft || 0), top + lh * i + lh / 2 + cap / 2);
      });
      upload(0, textTex, textCanvas);

      trail.width = 256;
      trail.height = Math.max(1, Math.round(256 * h / w));
      rctx.fillStyle = 'rgb(128,128,0)';
      rctx.fillRect(0, 0, trail.width, trail.height);
    }

    let mouse = null, last = null, energy = 0;
    addEventListener('mousemove', (e) => { mouse = { x: e.clientX, y: e.clientY }; });

    function stamp(x, y, vx, vy, strength) {
      const r = trail.width * 0.09;
      const red = Math.round(128 + Math.max(-1, Math.min(1, vx)) * 127);
      const green = Math.round(128 + Math.max(-1, Math.min(1, vy)) * 127);
      const g = rctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${red},${green},255,${strength})`);
      g.addColorStop(1, `rgba(${red},${green},255,0)`);
      rctx.fillStyle = g;
      rctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    function frame() {
      requestAnimationFrame(frame);
      rctx.fillStyle = 'rgba(128,128,0,0.06)';
      rctx.fillRect(0, 0, trail.width, trail.height);
      const rect = canvas.getBoundingClientRect();
      if (mouse && last) {
        const dx = mouse.x - last.x, dy = mouse.y - last.y;
        const dist = Math.hypot(dx, dy);
        const inside = mouse.x > rect.left && mouse.x < rect.right && mouse.y > rect.top && mouse.y < rect.bottom;
        if (dist > 0.5 && inside) {
          const steps = Math.min(12, Math.ceil(dist / 10));
          const strength = Math.min(dist / 40, 1) * 0.55;
          for (let i = 1; i <= steps; i++) {
            const px = last.x + dx * i / steps - rect.left;
            const py = last.y + dy * i / steps - rect.top;
            stamp(px / rect.width * trail.width, py / rect.height * trail.height, dx / 30, dy / 30, strength);
          }
          energy = 90;
        }
      }
      if (mouse) last = { ...mouse };
      // Solo redibuja mientras hay movimiento, para no gastar batería
      if (energy > 0) {
        energy--;
        upload(1, trailTex, trail);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    }

    function redraw() {
      render();
      upload(1, trailTex, trail);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      redraw();
      requestAnimationFrame(frame);
      let t;
      addEventListener('resize', () => { clearTimeout(t); t = setTimeout(redraw, 100); });
      addEventListener('langchange', () => requestAnimationFrame(redraw));
    });
  }

  document.querySelectorAll('.projects-title').forEach(setup);
})();
