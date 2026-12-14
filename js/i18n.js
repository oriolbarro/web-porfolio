// Traducciones de la web: castellano (por defecto), catalán e inglés.
// Cada texto de la web tiene un atributo data-i18n="clave" y aquí están sus tres versiones.
// Para cambiar un texto, edítalo aquí en los tres idiomas.
(function () {
  const LANGS = [
    { code: 'es', short: 'ES', name: 'Castellano' },
    { code: 'ca', short: 'CA', name: 'Català' },
    { code: 'en', short: 'EN', name: 'English' },
    { code: 'pt', short: 'PT', name: 'Português' },
  ];

  const T = {
    // Portada
    'intro.title':   { es: ['PORFOLIO', 'BARRO'], ca: ['PORTFOLI', 'BARRO'], en: ['PORTFOLIO', 'BARRO'], pt: ["PORTFÓLIO", "BARRO"] },
    'intro.sub':     { es: 'Diseño de producto · Elisava', ca: 'Disseny de producte · Elisava', en: 'Product design · Elisava', pt: "Design de produto · Elisava" },
    'intro.start':   { es: 'Click to start', ca: 'Click to start', en: 'Click to start', pt: "Click to start" },
    'intro.fallback': { es: 'Porfolio<br>Barro', ca: 'Portfoli<br>Barro', en: 'Portfolio<br>Barro', pt: "Portfólio<br>Barro" },
    'title.home':    { es: 'Porfolio Barro', ca: 'Portfoli Barro', en: 'Portfolio Barro', pt: "Portfólio Barro" },

    // Menú
    'nav.projects':  { es: 'Proyectos', ca: 'Projectes', en: 'Projects', pt: "Projetos" },
    'nav.about':     { es: 'Sobre mí', ca: 'Sobre mi', en: 'About me', pt: "Sobre mim" },
    'nav.cv':        { es: 'Currículum', ca: 'Currículum', en: 'Curriculum', pt: "Currículo" },
    'h.cv':          { es: 'Currículum', ca: 'Currículum', en: 'Curriculum', pt: "Currículo" },
    'nav.lang':      { es: 'Idioma', ca: 'Idioma', en: 'Language', pt: "Idioma" },

    // Contacto
    'nav.contact': {es: "Contacto", ca: "Contacte", en: "Contact", pt: "Contacto"},
    'h.contact': {es: "Contacto", ca: "Contacte", en: "Contact", pt: "Contacto"},
    'title.contact': {es: "Contacto — Porfolio Barro", ca: "Contacte — Portfoli Barro", en: "Contact — Portfolio Barro", pt: "Contacto — Portfólio Barro"},
    'contact.lead': {es: "¿Tienes un proyecto, una propuesta de prácticas o simplemente quieres hablar? Escríbeme.", ca: "Tens un projecte, una proposta de pràctiques o simplement vols parlar? Escriu-me.", en: "Have a project, an internship offer or just want to talk? Get in touch.", pt: "Tens um projeto, uma proposta de estágio ou simplesmente queres conversar? Escreve-me."},
    'contact.email': {es: "Email", ca: "Correu", en: "Email", pt: "Email"},
    'contact.phone': {es: "Teléfono", ca: "Telèfon", en: "Phone", pt: "Telefone"},
    'contact.where': {es: "Ubicación", ca: "Ubicació", en: "Location", pt: "Localização"},
    'contact.copy': {es: "Copiar", ca: "Copiar", en: "Copy", pt: "Copiar"},
    'contact.copied': {es: "¡Copiado!", ca: "Copiat!", en: "Copied!", pt: "Copiado!"},

    // Títulos de página
    'title.projects': { es: 'Proyectos — Porfolio Barro', ca: 'Projectes — Portfoli Barro', en: 'Projects — Portfolio Barro', pt: "Projetos — Portfólio Barro" },
    'title.about':    { es: 'Sobre mí — Porfolio Barro', ca: 'Sobre mi — Portfoli Barro', en: 'About me — Portfolio Barro', pt: "Sobre mim — Portfólio Barro" },
    'title.cv':       { es: 'Currículum — Porfolio Barro', ca: 'Currículum — Portfoli Barro', en: 'Curriculum — Portfolio Barro', pt: "Currículo — Portfólio Barro" },
    'h.projects':     { es: 'Proyec<span>tos</span>', ca: 'Projec<span>tes</span>', en: 'Proj<span>ects</span>', pt: "Proje<span>tos</span>" },
    'h.about':        { es: 'Sobre <span>mí</span>', ca: 'Sobre <span>mi</span>', en: 'About <span>me</span>', pt: "Sobre <span>mim</span>" },

    'proj.back': { es: '← Todos los proyectos', ca: '← Tots els projectes', en: '← All projects', pt: "← Todos os projetos" },
    'proj.soon': { es: 'Pronto añadiré más información sobre este proyecto.', ca: 'Aviat afegiré més informació sobre aquest projecte.', en: 'More information about this project coming soon.', pt: "Em breve vou acrescentar mais informação sobre este projeto." },

    // Proyectos (de relleno: cámbialos por los tuyos)
    'p1.name': { es: 'Frame', ca: 'Frame', en: 'Frame', pt: "Frame" },
    'p2.name': { es: 'Proyecto dos', ca: 'Projecte dos', en: 'Project two', pt: "Projeto dois" },
    'p3.name': { es: 'Brisa', ca: 'Brisa', en: 'Brisa', pt: "Brisa" },
    'p4.name': { es: 'Proyecto cuatro', ca: 'Projecte quatre', en: 'Project four', pt: "Projeto quatro" },
    'p5.name': { es: 'Trofeu Cercle Tecnològic', ca: 'Trofeu Cercle Tecnològic', en: 'Trofeu Cercle Tecnològic', pt: "Trofeu Cercle Tecnològic" },
    'p6.name': { es: 'Proyecto seis', ca: 'Projecte sis', en: 'Project six', pt: "Projeto seis" },
    'p1.tags': { es: 'Mobiliario · 2026', ca: 'Mobiliari · 2026', en: 'Furniture · 2026', pt: "Mobiliário · 2026" },
    'p2.tags': { es: 'Materiales · 2026', ca: 'Materials · 2026', en: 'Materials · 2026', pt: "Materiais · 2026" },
    'p3.tags': { es: 'Producto · 2026', ca: 'Producte · 2026', en: 'Product · 2026', pt: "Produto · 2026" },
    'p4.tags': { es: 'Taller · 2025', ca: 'Taller · 2025', en: 'Workshop · 2025', pt: "Oficina · 2025" },
    'p5.tags': { es: 'Producto · 2025', ca: 'Producte · 2025', en: 'Product · 2025', pt: "Produto · 2025" },
    'p6.tags': { es: 'Biomateriales · 2025', ca: 'Biomaterials · 2025', en: 'Biomaterials · 2025', pt: "Biomateriais · 2025" },

    // Sobre mí
    'about.photo': { es: 'Tu foto aquí', ca: 'La teva foto aquí', en: 'Your photo here', pt: "A tua foto aqui" },
    'about.1': {
      es: 'Soy Oriol, estudiante de <strong>Diseño e Innovación</strong> con mención en <strong>Producto</strong> en Elisava, Barcelona.',
      ca: 'Soc l’Oriol, estudiant de <strong>Disseny i Innovació</strong> amb menció en <strong>Producte</strong> a Elisava, Barcelona.',
      en: 'I’m Oriol, a <strong>Design and Innovation</strong> student specialising in <strong>Product Design</strong> at Elisava, Barcelona.',
  pt: "Sou o Oriol, estudante de <strong>Design e Inovação</strong> com especialização em <strong>Produto</strong> na Elisava, em Barcelona.",
        },
    'about.2': {
      es: 'Desde siempre me ha movido la <strong>curiosidad</strong>: me gusta preguntarme por qué los objetos son cómo son, cómo están hechos y cómo podrían ser mejores. Para mí, el diseño no se queda en la pantalla, planos y bocetos. Lo que más disfruto es <strong>el trabajo en el taller</strong>, donde las ideas se convierten en realidad y se ponen a prueba de verdad.',
      ca: 'Sempre m’ha mogut la <strong>curiositat</strong>: m’agrada preguntar-me per què els objectes són com són, com estan fets i com podrien ser millors. Per a mi, el disseny no es queda a la pantalla, als plànols i als esbossos. El que més gaudeixo és <strong>el treball al taller</strong>, on les idees es converteixen en realitat i es posen a prova de debò.',
      en: 'I’ve always been driven by <strong>curiosity</strong>: I like asking why objects are the way they are, how they’re made and how they could be better. For me, design doesn’t stay on the screen, in drawings or sketches. What I enjoy most is <strong>working in the workshop</strong>, where ideas become real and are truly put to the test.',
  pt: "Desde sempre fui movido pela <strong>curiosidade</strong>: gosto de me perguntar porque é que os objetos são como são, como são feitos e como poderiam ser melhores. Para mim, o design não fica no ecrã, nas plantas e nos esboços. O que mais gosto é do <strong>trabalho na oficina</strong>, onde as ideias se tornam realidade e são postas à prova a sério.",
        },
    'about.3': {
      es: 'He experimentado con materiales muy distintos, desde <strong>maderas y metales hasta biomateriales</strong>, y he probado diferentes técnicas de trabajo manual, como la <strong>carpintería japonesa</strong> o la <strong>soldadura</strong>. Cada material y cada técnica me enseñan una manera nueva de pensar un objeto.',
      ca: 'He experimentat amb materials molt diferents, des de <strong>fustes i metalls fins a biomaterials</strong>, i he provat diverses tècniques de treball manual, com la <strong>fusteria japonesa</strong> o la <strong>soldadura</strong>. Cada material i cada tècnica m’ensenyen una manera nova de pensar un objecte.',
      en: 'I’ve experimented with very different materials, from <strong>woods and metals to biomaterials</strong>, and tried various hand techniques such as <strong>Japanese joinery</strong> and <strong>welding</strong>. Every material and every technique teaches me a new way of thinking about an object.',
  pt: "Experimentei materiais muito diferentes, desde <strong>madeiras e metais até biomateriais</strong>, e testei várias técnicas de trabalho manual, como a <strong>carpintaria japonesa</strong> ou a <strong>soldadura</strong>. Cada material e cada técnica ensinam-me uma nova maneira de pensar um objeto.",
        },
    'about.4': {
      es: 'Soy una persona <strong>muy sociable</strong> y conecto con facilidad con la gente, algo que se nota en mi manera de trabajar. Disfruto mucho del <strong>trabajo en equipo</strong>: escuchar otros puntos de vista, repartir tareas y construir algo entre todos hace que los proyectos crezcan mucho más que si los hiciera solo. Además, <strong>hablo inglés con fluidez</strong>, lo que me permite colaborar sin barreras en equipos y contextos internacionales.',
      ca: 'Soc una persona <strong>molt sociable</strong> i connecto fàcilment amb la gent, cosa que es nota en la meva manera de treballar. Gaudeixo molt del <strong>treball en equip</strong>: escoltar altres punts de vista, repartir tasques i construir alguna cosa entre tots fa que els projectes creixin molt més que si els fes sol. A més, <strong>parlo anglès amb fluïdesa</strong>, cosa que em permet col·laborar sense barreres en equips i contextos internacionals.',
      en: 'I’m a <strong>very sociable</strong> person and connect easily with people, which shows in the way I work. I really enjoy <strong>teamwork</strong>: listening to other points of view, sharing out tasks and building something together makes projects grow far more than if I did them alone. I also <strong>speak fluent English</strong>, which lets me collaborate without barriers in international teams and settings.',
  pt: "Sou uma pessoa <strong>muito sociável</strong> e crio ligação facilmente com as pessoas, algo que se nota na minha forma de trabalhar. Gosto muito do <strong>trabalho em equipa</strong>: ouvir outros pontos de vista, dividir tarefas e construir algo em conjunto faz com que os projetos cresçam muito mais do que se os fizesse sozinho. Além disso, <strong>falo inglês fluentemente</strong>, o que me permite colaborar sem barreiras em equipas e contextos internacionais.",
        },
    'about.quote': {
      es: 'Creo que hacer es la mejor forma de pensar.',
      ca: 'Crec que fer és la millor manera de pensar.',
      en: 'I believe making is the best way of thinking.',
  pt: "Acredito que fazer é a melhor forma de pensar.",
        },
    'about.5': {
      es: 'Por eso en cada proyecto trato de pasar cuanto antes <strong>de la idea al prototipo</strong>, porque es ahí donde un concepto se vuelve real.',
      ca: 'Per això, en cada projecte intento passar com més aviat millor <strong>de la idea al prototip</strong>, perquè és allà on un concepte es fa real.',
      en: 'That’s why in every project I try to move <strong>from idea to prototype</strong> as soon as possible, because that’s where a concept becomes real.',
  pt: "Por isso, em cada projeto tento passar o mais depressa possível <strong>da ideia ao protótipo</strong>, porque é aí que um conceito se torna real.",
        },

    // CV
    'cv.edu':        { es: 'Formación', ca: 'Formació', en: 'Education', pt: "Formação" },
    'cv.edu1.t':     { es: 'Grado en Diseño e Innovación, mención Diseño de Producto', ca: 'Grau en Disseny i Innovació, menció Disseny de Producte', en: 'BA in Design and Innovation, Product Design specialisation', pt: "Licenciatura em Design e Inovação, especialização em Design de Produto" },
    'cv.edu1.d':     { es: 'Elisava, Barcelona · 2024 – actualidad', ca: 'Elisava, Barcelona · 2024 – actualitat', en: 'Elisava, Barcelona · 2024 – present', pt: "Elisava, Barcelona · 2024 – atualidade" },
    'cv.edu2.t':     { es: 'Bachillerato artístico', ca: 'Batxillerat artístic', en: 'Arts Baccalaureate', pt: "Ensino secundário artístico (Bachillerato)" },
    'cv.edu2.d':     { es: 'Escola Frederic Mistral – Tècnic Eulàlia, Sarrià (Barcelona) · 2022 – 2024', ca: 'Escola Frederic Mistral – Tècnic Eulàlia, Sarrià (Barcelona) · 2022 – 2024', en: 'Escola Frederic Mistral – Tècnic Eulàlia, Sarrià (Barcelona) · 2022 – 2024', pt: "Escola Frederic Mistral – Tècnic Eulàlia, Sarrià (Barcelona) · 2022 – 2024" },
    'cv.edu3.t':     { es: '4.º ESO', ca: '4t d’ESO', en: '10th grade (4.º ESO)', pt: "10.º ano (4.º ESO)" },
    'cv.edu3.d':     { es: 'NSCA School, Rochester NY · Año académico en EE. UU. · 2021 – 2022', ca: 'NSCA School, Rochester NY · Curs acadèmic als EUA · 2021 – 2022', en: 'NSCA School, Rochester NY · Academic year in the US · 2021 – 2022', pt: "NSCA School, Rochester NY · Ano letivo nos EUA · 2021 – 2022" },
    'cv.other':      { es: 'Otras formaciones', ca: 'Altres formacions', en: 'Other training', pt: "Outras formações" },
    'cv.other1.t':   { es: 'T1 Monitor de vela', ca: 'T1 Monitor de vela', en: 'T1 Sailing Instructor', pt: "T1 Monitor de vela" },
    'cv.other1.d':   { es: 'Título formativo para impartir clases de vela', ca: 'Títol formatiu per impartir classes de vela', en: 'Qualification to teach sailing classes', pt: "Certificação para dar aulas de vela" },
    'cv.work':       { es: 'Experiencia laboral', ca: 'Experiència laboral', en: 'Work experience', pt: "Experiência profissional" },
    'cv.work1.t':    { es: 'Monitor de vela', ca: 'Monitor de vela', en: 'Sailing instructor', pt: "Monitor de vela" },
    'cv.work1.d':    { es: 'Club Nàutic Sitges · Cada verano', ca: 'Club Nàutic Sitges · Cada estiu', en: 'Club Nàutic Sitges · Every summer', pt: "Club Nàutic Sitges · Todos os verões" },
    'cv.work2.t':    { es: 'Azafato de eventos', ca: 'Hostes d’esdeveniments', en: 'Event host', pt: "Assistente de eventos" },
    'cv.work2.a':    { es: 'Trabajo en eventos de cara al público', ca: 'Treball en esdeveniments de cara al públic', en: 'Customer-facing work at events', pt: "Trabalho em eventos com atendimento ao público" },
    'cv.work2.b':    { es: 'Organización de concursos, bailarines y mascota del Joventut Badalona (equipo de baloncesto)', ca: 'Organització de concursos, ballarins i mascota del Joventut Badalona (equip de bàsquet)', en: 'Organising contests, dancers and the mascot for Joventut Badalona (basketball team)', pt: "Organização de concursos, bailarinos e mascote do Joventut Badalona (equipa de basquetebol)" },
    'cv.work3.t':    { es: 'Control de acceso', ca: 'Control d’accés', en: 'Access control', pt: "Controlo de acessos" },
    'cv.work3.d':    { es: 'Conciertos y festivales', ca: 'Concerts i festivals', en: 'Concerts and festivals', pt: "Concertos e festivais" },
    'cv.work4.t':    { es: 'Camarero', ca: 'Cambrer', en: 'Waiter', pt: "Empregado de mesa" },
    'cv.work4.d':    { es: 'Catering', ca: 'Càtering', en: 'Catering', pt: "Catering" },
    'cv.software':   { es: 'Software', ca: 'Programari', en: 'Software', pt: "Software" },
    'lvl.4':         { es: 'Alto', ca: 'Alt', en: 'Advanced', pt: "Avançado" },
    'lvl.3':         { es: 'Medio-alto', ca: 'Mitjà-alt', en: 'Upper-intermediate', pt: "Médio-alto" },
    'lvl.2':         { es: 'Medio', ca: 'Mitjà', en: 'Intermediate', pt: "Médio" },
    'lvl.1':         { es: 'Bajo', ca: 'Baix', en: 'Basic', pt: "Básico" },
    'cv.langs':      { es: 'Idiomas', ca: 'Idiomes', en: 'Languages', pt: "Idiomas" },
    'cv.lang.ca':    { es: 'Catalán — nativo', ca: 'Català — nadiu', en: 'Catalan — native', pt: "Catalão — nativo" },
    'cv.lang.es':    { es: 'Castellano — nativo', ca: 'Castellà — nadiu', en: 'Spanish — native', pt: "Espanhol — nativo" },
    'cv.lang.en':    { es: 'Inglés — nivel alto', ca: 'Anglès — nivell alt', en: 'English — advanced', pt: "Inglês — nível avançado" },
    'cv.workshop':   { es: 'Taller y materiales', ca: 'Taller i materials', en: 'Workshop & materials', pt: "Oficina e materiais" },
    'mat.wood':      { es: 'Madera', ca: 'Fusta', en: 'Wood', pt: "Madeira" },
    'mat.metal':     { es: 'Metal', ca: 'Metall', en: 'Metal', pt: "Metal" },
    'mat.bio':       { es: 'Biomateriales', ca: 'Biomaterials', en: 'Biomaterials', pt: "Biomateriais" },
    'mat.joinery':   { es: 'Carpintería japonesa', ca: 'Fusteria japonesa', en: 'Japanese joinery', pt: "Carpintaria japonesa" },
    'mat.welding':   { es: 'Soldadura', ca: 'Soldadura', en: 'Welding', pt: "Soldadura" },
    'cv.contact':    { es: 'Contacto', ca: 'Contacte', en: 'Contact', pt: "Contacto" },
  };

  function getLang() {
    try {
      const saved = localStorage.getItem('lang');
      if (LANGS.some((l) => l.code === saved)) return saved;
    } catch (e) {}
    return 'es';
  }

  let lang = getLang();
  window.I18N = { T, get lang() { return lang; } };

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const entry = T[el.dataset.i18n];
      if (entry && typeof entry[lang] === 'string') el.innerHTML = entry[lang];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const entry = T[el.dataset.i18nAlt];
      if (entry) el.alt = entry[lang];
    });
    const btn = document.querySelector('.lang-btn');
    if (btn) btn.firstChild.textContent = LANGS.find((l) => l.code === lang).short;
    document.querySelectorAll('.lang-menu button').forEach((b) => {
      b.setAttribute('aria-current', b.dataset.lang === lang ? 'true' : 'false');
    });
    window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  function setLang(code) {
    lang = code;
    try { localStorage.setItem('lang', code); } catch (e) {}
    apply();
  }

  // Pestaña de idioma dentro del menú
  function buildSwitcher() {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;
    const wrap = document.createElement('div');
    wrap.className = 'lang';
    wrap.innerHTML =
      '<button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false">ES<span class="lang-caret">▾</span></button>' +
      '<div class="lang-menu" role="menu">' +
      LANGS.map((l) => `<button type="button" role="menuitem" data-lang="${l.code}">${l.name}</button>`).join('') +
      '</div>';
    nav.appendChild(wrap);
    const btn = wrap.querySelector('.lang-btn');
    wrap.addEventListener('click', (e) => e.stopPropagation());
    wrap.addEventListener('keydown', (e) => e.stopPropagation());
    btn.addEventListener('click', () => {
      const open = wrap.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    wrap.querySelectorAll('.lang-menu button').forEach((b) => {
      b.addEventListener('click', () => {
        setLang(b.dataset.lang);
        wrap.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', () => {
      wrap.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  buildSwitcher();
  apply();
})();
