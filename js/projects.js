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
        '<strong>Frame</strong> es un mueble transformable para Kave Home: una mesita auxiliar con revistero que, al quitarle el tablero, se convierte en un asiento.',
        'Lo diseñé pensando en un <strong>usuario nómada</strong>: alguien que cambia a menudo de casa o de entorno y necesita objetos <strong>ligeros, compactos y que hagan más de una función</strong>. El objeto se adapta a su ritmo, y no al revés.',
        'El nombre viene del inglés <em>frame</em>, estructura o marco. La <strong>estructura de tubo de acero</strong> es el esqueleto del objeto: une los materiales, le da estabilidad y es lo que permite <strong>la transformación</strong>.',
        'Combina <strong>acero, madera de roble y cuero</strong>, con una estética sobria y atemporal inspirada en los clásicos de tubo de acero de <strong>Marcel Breuer y Mart Stam</strong>. Pasé por bocetos, maquetas y renders antes de construirlo en el taller, donde soldé la estructura. Se completa con accesorios, como una bandeja y una lámpara que se acoplan al marco.',
      ],
      ca: [
        '<strong>Frame</strong> és un moble transformable per a Kave Home: una tauleta auxiliar amb revister que, quan se li treu el tauler, es converteix en un seient.',
        'El vaig dissenyar pensant en un <strong>usuari nòmada</strong>: algú que canvia sovint de casa o d’entorn i necessita objectes <strong>lleugers, compactes i que facin més d’una funció</strong>. L’objecte s’adapta al seu ritme, i no a l’inrevés.',
        'El nom ve de l’anglès <em>frame</em>, estructura o marc. L’<strong>estructura de tub d’acer</strong> és l’esquelet de l’objecte: uneix els materials, li dona estabilitat i és el que permet <strong>la transformació</strong>.',
        'Combina <strong>acer, fusta de roure i cuir</strong>, amb una estètica sòbria i atemporal inspirada en els clàssics de tub d’acer de <strong>Marcel Breuer i Mart Stam</strong>. Vaig passar per esbossos, maquetes i renders abans de construir-lo al taller, on vaig soldar l’estructura. Es completa amb accessoris, com una safata i un llum que s’acoblen al marc.',
      ],
      en: [
        '<strong>Frame</strong> is a convertible piece of furniture for Kave Home: a side table with a magazine rack that turns into a seat when you remove the top.',
        'I designed it for a <strong>nomadic user</strong>: someone who often changes home or surroundings and needs objects that are <strong>light, compact and do more than one thing</strong>. The object adapts to their rhythm, not the other way round.',
        'The name comes from the English word <em>frame</em> — structure. The <strong>tubular steel structure</strong> is the skeleton of the object: it joins the materials, gives it stability and is what makes <strong>the transformation</strong> possible.',
        'It combines <strong>steel, oak and leather</strong>, with a sober, timeless look inspired by the tubular steel classics of <strong>Marcel Breuer and Mart Stam</strong>. I went through sketches, models and renders before building it in the workshop, where I welded the structure. It is completed with accessories, such as a tray and a lamp that attach to the frame.',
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
