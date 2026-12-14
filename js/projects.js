// Contenido de las páginas de cada proyecto (proyecto.html?p=ID).
// Para añadir fotos: guárdalas en img/ y añade su nombre a "images".
// Para el texto: cada idioma es una lista de párrafos. El primero sale más grande.
// Puedes usar <strong>...</strong> para resaltar palabras.
window.PROJECTS = {
  frame: {
    name: 'Frame',
    tags: 'p1.tags',
    images: [
      'img/frame.jpg', 'img/frame-2.jpg',
      'img/frame-3.jpg', 'img/frame-4.jpg', 'img/frame-5.jpg', 'img/frame-6.jpg', 'img/frame-7.jpg', 'img/frame-8.jpg', 'img/frame-9.jpg', 'img/frame-10.jpg', 'img/frame-11.jpg', 'img/frame-12.jpg',
    ],
    text: {
      es: [
        '<strong>Frame</strong> es un mueble transformable para Kave Home: una mesita auxiliar con revistero que, al quitarle el tablero, se convierte en un asiento.',
        'Lo diseñé pensando en un <strong>usuario nómada</strong>: alguien que cambia a menudo de casa o de entorno y necesita objetos <strong>ligeros, compactos y que hagan más de una función</strong>. El objeto se adapta a su ritmo, y no al revés.',
        'El nombre viene del inglés <em>frame</em>, estructura o marco. La <strong>estructura de tubo de acero</strong> es el esqueleto del objeto: une los materiales, le da estabilidad y es lo que permite <strong>la transformación</strong>.',
      ],
      ca: [
        '<strong>Frame</strong> és un moble transformable per a Kave Home: una tauleta auxiliar amb revister que, quan se li treu el tauler, es converteix en un seient.',
        'El vaig dissenyar pensant en un <strong>usuari nòmada</strong>: algú que canvia sovint de casa o d’entorn i necessita objectes <strong>lleugers, compactes i que facin més d’una funció</strong>. L’objecte s’adapta al seu ritme, i no a l’inrevés.',
        'El nom ve de l’anglès <em>frame</em>, estructura o marc. L’<strong>estructura de tub d’acer</strong> és l’esquelet de l’objecte: uneix els materials, li dona estabilitat i és el que permet <strong>la transformació</strong>.',
      ],
      en: [
        '<strong>Frame</strong> is a convertible piece of furniture for Kave Home: a side table with a magazine rack that turns into a seat when you remove the top.',
        'I designed it for a <strong>nomadic user</strong>: someone who often changes home or surroundings and needs objects that are <strong>light, compact and do more than one thing</strong>. The object adapts to their rhythm, not the other way round.',
        'The name comes from the English word <em>frame</em> — structure. The <strong>tubular steel structure</strong> is the skeleton of the object: it joins the materials, gives it stability and is what makes <strong>the transformation</strong> possible.',
      ],
    },
  },
  brisa: {
    name: 'Brisa',
    tags: 'p3.tags',
    images: ['img/brisa.jpg', 'img/brisa-boton.jpg', 'img/brisa-detalle.jpg'],
    text: {
      es: [
        '<strong>Brisa</strong> es un medidor portátil de la calidad del aire: un pequeño objeto que te dice cómo es el aire que respiras, estés donde estés.',
        'Pasamos cada vez más tiempo en espacios cerrados, y en interiores mal ventilados el <strong>CO₂</strong> puede superar fácilmente los 1.000–2.000 ppm. A partir de ahí aparecen <strong>fatiga, somnolencia y dolor de cabeza</strong>, y cuesta más concentrarse.',
        'Lo diseñé pensando sobre todo en <strong>oficinas y espacios de trabajo compartidos</strong>, pero al ser <strong>portátil</strong> también acompaña al usuario en casa, en clase o en el transporte público. Los medidores que existen son profesionales y complejos; Brisa quiere que <strong>cuidar el aire</strong> sea algo sencillo y cotidiano.',
      ],
      ca: [
        '<strong>Brisa</strong> és un mesurador portàtil de la qualitat de l’aire: un petit objecte que et diu com és l’aire que respires, siguis on siguis.',
        'Cada cop passem més temps en espais tancats, i en interiors mal ventilats el <strong>CO₂</strong> pot superar fàcilment els 1.000–2.000 ppm. A partir d’aquí apareixen <strong>fatiga, somnolència i mal de cap</strong>, i costa més concentrar-se.',
        'El vaig dissenyar pensant sobretot en <strong>oficines i espais de treball compartits</strong>, però com que és <strong>portàtil</strong> també acompanya l’usuari a casa, a classe o al transport públic. Els mesuradors que existeixen són professionals i complexos; Brisa vol que <strong>tenir cura de l’aire</strong> sigui una cosa senzilla i quotidiana.',
      ],
      en: [
        '<strong>Brisa</strong> is a portable air-quality monitor: a small object that tells you what the air you breathe is like, wherever you are.',
        'We spend more and more time indoors, and in poorly ventilated spaces <strong>CO₂</strong> can easily rise above 1,000–2,000 ppm. Beyond that, <strong>fatigue, drowsiness and headaches</strong> appear, and it becomes harder to concentrate.',
        'I designed it mainly for <strong>offices and shared workspaces</strong>, but because it is <strong>portable</strong> it also goes with the user at home, in class or on public transport. Existing monitors are professional and complex; Brisa aims to make <strong>caring for the air</strong> simple and part of everyday life.',
      ],
    },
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
    .map((src, i) => `<figure class="slide${i === 0 ? ' active' : ''}"><img src="${src}?v=33" alt="${project.name} ${i + 1}"${i ? ' loading="lazy"' : ''}></figure>`)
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
