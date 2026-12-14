// Contenido de las páginas de cada proyecto (proyecto.html?p=ID).
// Para añadir fotos: guárdalas en img/ y añade su nombre a "images".
// Para el texto: cada idioma es una lista de párrafos. El primero sale más grande.
// Puedes usar <strong>...</strong> para resaltar palabras.
window.PROJECTS = {
  frame: {
    name: 'Frame',
    tags: 'p1.tags',
    images: ['img/frame.jpg', 'img/frame-2.jpg'],
    text: {
      es: [
        '<strong>Frame</strong>, del inglés <em>estructura</em> o <em>marco</em>, es el elemento principal que sostiene y organiza un objeto, otorgándole forma, estabilidad y sentido al conjunto.',
        'En nuestro diseño, es <strong>el esqueleto del objeto</strong>, el elemento que une los materiales, es la parte que permite <strong>la función y la transformación</strong>.',
      ],
      ca: [
        '<strong>Frame</strong>, de l’anglès <em>estructura</em> o <em>marc</em>, és l’element principal que sosté i organitza un objecte, i li dona forma, estabilitat i sentit al conjunt.',
        'En el nostre disseny, és <strong>l’esquelet de l’objecte</strong>, l’element que uneix els materials, és la part que permet <strong>la funció i la transformació</strong>.',
      ],
      en: [
        '<strong>Frame</strong> — a structure or framework — is the main element that supports and organises an object, giving the whole its shape, stability and meaning.',
        'In our design, it is <strong>the skeleton of the object</strong>: the element that brings the materials together, the part that makes <strong>function and transformation</strong> possible.',
      ],
    },
  },
  brisa: {
    name: 'Brisa',
    tags: 'p3.tags',
    images: ['img/brisa.jpg'],
    text: null,
  },
  'trofeu-cercle-tecnologic': {
    name: 'Trofeu Cercle Tecnològic',
    tags: 'p5.tags',
    images: ['img/trofeu-cercle-tecnologic.jpg'],
    text: null,
  },
};

// Rellena proyecto.html con el proyecto de la dirección (?p=ID)
(function () {
  const root = document.querySelector('.project-detail');
  if (!root) return;
  const id = new URLSearchParams(location.search).get('p');
  const project = window.PROJECTS[id];
  if (!project) { location.replace('proyectos.html'); return; }

  const T = window.I18N ? window.I18N.T : {};
  const lang = () => (window.I18N ? window.I18N.lang : 'es');

  document.querySelector('.projects-title').textContent = project.name;

  // ---------- Carrusel de fotos ----------
  const slider = root.querySelector('.slider');
  const slides = slider.querySelector('.slides');
  slides.innerHTML = project.images
    .map((src, i) => `<figure class="slide${i === 0 ? ' active' : ''}"><img src="${src}?v=28" alt="${project.name} ${i + 1}"${i ? ' loading="lazy"' : ''}></figure>`)
    .join('');
  const items = [...slides.children];
  const pad = (n) => String(n).padStart(2, '0');
  slider.querySelector('.slider-total').textContent = pad(items.length);
  let current = 0, timer = null;
  const DELAY = 4500; // milisegundos entre foto y foto

  function show(i) {
    items[current].classList.remove('active');
    current = (i + items.length) % items.length;
    items[current].classList.add('active');
    slider.querySelector('.slider-current').textContent = pad(current + 1);
  }
  function restart() {
    clearInterval(timer);
    if (items.length > 1) timer = setInterval(() => show(current + 1), DELAY);
  }
  if (items.length < 2) slider.classList.add('single');
  slider.querySelector('.prev').addEventListener('click', () => { show(current - 1); restart(); });
  slider.querySelector('.next').addEventListener('click', () => { show(current + 1); restart(); });
  addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { show(current - 1); restart(); }
    if (e.key === 'ArrowRight') { show(current + 1); restart(); }
  });
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', restart);
  restart();

  function renderText() {
    const l = lang();
    document.title = `${project.name} — ${(T['title.home'] || {})[l] || 'Porfolio Barro'}`;
    root.querySelector('.detail-tags').textContent = (T[project.tags] || {})[l] || '';
    const box = root.querySelector('.detail-text');
    const paras = project.text ? project.text[l] || project.text.es : null;
    box.innerHTML = paras
      ? paras.map((p, i) => `<p${i === 0 ? ' class="about-lead"' : ''}>${p}</p>`).join('')
      : `<p class="detail-soon">${(T['proj.soon'] || {})[l] || ''}</p>`;
  }
  renderText();
  addEventListener('langchange', renderText);
})();
