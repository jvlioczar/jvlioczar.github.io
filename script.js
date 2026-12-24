(function(){
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const langToggle  = document.getElementById('langToggle');

  const I18N = {
    pt: {
      'meta.description': 'BiblioVerse — A Biblioteca de Tudo. Portal central para acessar as bibliotecas temáticas e conhecer o projeto e seus curadores.',
      'brand.name': 'BiblioVerse',
      'footer.lead': '<strong class="proj-name">BiblioVerse</strong> é um projeto colaborativo para organizar e facilitar o acesso a bibliotecas úteis em diferentes temas.',
      'hero.tagline': 'A biblioteca de tudo',
      'hero.lead': 'Bibliotecas temáticas e projetos especiais com curadoria humana: os melhores sites, apps e referências de cada área, em páginas mínimas e rápidas. Gratuito e sem anúncios.',
      'hero.people': 'Escolhido por pessoas, não por algoritmo',
      'doors.label': 'Escolha o que você quer explorar',
      'doors.hint': 'toque em um dos blocos para filtrar',
      'filter.all': 'Tudo',
      'filter.special.short': 'Projetos',
      'doors.libs.desc': 'Diretórios curados com os melhores sites, apps e referências de cada tema.',
      'doors.libs.cta': 'Ver só as bibliotecas',
      'doors.special.desc': 'Sites autorais, cada um mergulhando fundo em um só tema, sempre com fontes.',
      'doors.special.cta': 'Ver só os projetos',
      'doors.all': 'Mostrar tudo',
      'mod.libs': 'Bibliotecas',
      'mod.libs.sub': 'Diretórios curados dos melhores sites, apps e referências de cada tema.',
      'mod.special': 'Projetos especiais',
      'mod.special.sub': 'Sites autorais, cada um dedicado a um só tema, sempre com fontes.',
      'section.about.title': 'Sobre a BiblioVerse',
      'section.about.p1': 'A BiblioVerse tem bibliotecas temáticas com curadoria humana: os melhores sites, apps e referências de cada área, em páginas mínimas e rápidas. A missão é simples: <em>acesso rápido, claro e verificado</em> ao melhor conteúdo. Foco em três pilares: utilidade, transparência e performance. Se um link não ajuda, ele não entra. Tudo gratuito, sem anúncios e de código aberto.',
      'section.about.p2': 'Além disso, há projetos especiais que exploram um só tema em profundidade, de cultura, música e esportes a ética, ciência e política, em guias autorais com ferramentas interativas e sempre com fontes.',
      'section.creator.title': 'Sobre o criador',
      'section.creator.p1': 'A BiblioVerse nasceu de um hábito antigo de Julio Cesar Prava, que há anos reúne em planilhas do Google os melhores sites, aplicativos, blogs e ferramentas para designers. Com a explosão da inteligência artificial, surgiu uma segunda biblioteca, dedicada às IAs, e, a partir dela, todas as outras ideias ganharam forma.',
      'section.creator.p2': 'Curador e organizador de informação por natureza, Julio tem como valores a busca pelo bem comum, a cooperação, a transparência, a informação livre, o acesso ao conhecimento, a inclusão digital e o pensamento crítico. É fã de projetos como a Wikipédia e o Software Livre, por organizarem e democratizarem o conhecimento.',
      'about.title': 'Sobre',
      'actions.about': 'Sobre',
      'actions.close': 'Fechar',
      'links.companyLinkedin': 'BiblioVerse no LinkedIn',
      'links.creatorLinkedin': 'LinkedIn do Julio',
      'links.creatorInstagram': 'Instagram do Julio',
      'section.curators.title': 'Outros curadores e colaboradores',
      'curators.roney.desc': 'Revisor do projeto e curador nas bibliotecas de IA e Programação.',
      'curators.aline.desc': 'Curadora na biblioteca de Idiomas.',
      'curators.flavia.desc': 'Curadora na biblioteca de Web3.',
      'curators.taina.desc': 'Ilustradora em alguns projetos especiais da BiblioVerse.',
      'section.creator.role': 'Criador e curador da BiblioVerse',
      'links.linkedin': 'LinkedIn',
      'links.instagram': 'Instagram',
      'footer.thanks': 'Obrigado pela visita!',
      'actions.share': 'Compartilhar',
      'actions.skip': 'Pular para o conteúdo',
      'links.privacy': 'Privacidade',
    },
    en: {
      'meta.description': 'BiblioVerse — The Library of Everything. Central portal to access themed libraries and meet the project and its curators.',
      'brand.name': 'BiblioVerse',
      'footer.lead': '<strong class="proj-name">BiblioVerse</strong> is a collaborative project to organize and facilitate access to useful libraries across different topics.',
      'hero.tagline': 'The library of everything',
      'hero.lead': 'Themed libraries and special projects curated by humans: the best websites, apps and references in each area, on minimal, fast pages. Free and ad-free.',
      'hero.people': 'Picked by people, not by an algorithm',
      'doors.label': 'Choose what you want to explore',
      'doors.hint': 'tap a block to filter',
      'filter.all': 'All',
      'filter.special.short': 'Projects',
      'doors.libs.desc': 'Curated directories of the best websites, apps and references on each topic.',
      'doors.libs.cta': 'Show only libraries',
      'doors.special.desc': 'Standalone sites, each diving deep into a single topic, always with sources.',
      'doors.special.cta': 'Show only projects',
      'doors.all': 'Show everything',
      'mod.libs': 'Libraries',
      'mod.libs.sub': 'Curated directories of the best websites, apps and references on each topic.',
      'mod.special': 'Special projects',
      'mod.special.sub': 'Standalone sites, each devoted to a single topic, always with sources.',
      'section.about.title': 'About BiblioVerse',
      'section.about.p1': 'BiblioVerse has themed libraries curated by humans: the best websites, apps and references in each area, on minimal, fast pages. The mission is simple: <em>fast, clear, verified access</em> to the best content. We focus on three pillars: usefulness, transparency, and performance. If a link doesn\'t help, it\'s out. All free, ad-free and open source.',
      'section.about.p2': 'There are also special projects that explore a single topic in depth, from culture, music and sports to ethics, science and politics, in original guides with interactive tools and sources throughout.',
      'section.creator.title': 'About the creator',
      'section.creator.p1': 'BiblioVerse grew out of a long-standing habit of Julio Cesar Prava, who has spent years collecting the best websites, apps, blogs and tools for designers in Google Sheets. When the AI boom arrived, a second library, dedicated to AI tools, was born, and from there all the other ideas took shape.',
      'section.creator.p2': 'A curator and organizer of information by nature, Julio values the pursuit of the common good, cooperation, transparency, free information, access to knowledge, digital inclusion and critical thinking. He is a fan of projects like Wikipedia and Free Software, which organize and democratize knowledge.',
      'about.title': 'About',
      'actions.about': 'About',
      'actions.close': 'Close',
      'links.companyLinkedin': 'BiblioVerse on LinkedIn',
      'links.creatorLinkedin': "Julio's LinkedIn",
      'links.creatorInstagram': "Julio's Instagram",
      'section.curators.title': 'Other curators and contributors',
      'curators.roney.desc': 'Project reviewer and curator in the AI and Programming libraries.',
      'curators.aline.desc': 'Curator in the Languages library.',
      'curators.flavia.desc': 'Curator in the Web3 library.',
      'curators.taina.desc': 'Illustrator on some of the BiblioVerse special projects.',
      'section.creator.role': 'Creator and curator of BiblioVerse',
      'links.linkedin': 'LinkedIn',
      'links.instagram': 'Instagram',
      'footer.thanks': 'Thanks for visiting!',
      'actions.share': 'Share',
      'actions.skip': 'Skip to content',
      'links.privacy': 'Privacy',
    }
  };

  const CATALOG = JSON.parse(document.getElementById('hub-i18n').textContent);
  Object.keys(I18N).forEach(lang => Object.assign(I18N[lang], CATALOG[lang]));

  function detectBrowserLang(){
    try {
      const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
      for(const l of langs){
        const code = l.toLowerCase().split('-')[0];
        if(code === 'en' || code === 'pt') return code;
      }
    }catch(e){}
    return 'pt';
  }

  // Same keys as the libraries (assets/library.js); bv-lang was the hub's own key until 2026-12
  function initialLang(){
    let saved = null;
    try { saved = localStorage.getItem('libia-lang') || localStorage.getItem('bv-lang'); } catch(e){}
    if(!saved) return detectBrowserLang();
    return saved === 'pt' ? 'pt' : 'en';
  }
  let curLang  = initialLang();
  // Set by the small script in <head>: the saved choice, or the device preference
  let curTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  function remember(key, value){ try{ localStorage.setItem(key, value); }catch(e){} }

  function setLangToggleIcon(lang){
    if(!langToggle) return;
    langToggle.querySelectorAll('[data-l]').forEach(s => s.classList.toggle('on', s.getAttribute('data-l') === lang));
    const label = lang === 'en' ? 'Switch to Portuguese' : 'Mudar para inglês';
    langToggle.setAttribute('title', label);
    langToggle.setAttribute('aria-label', label);
  }
  function setThemeIcon(theme){
    if(!themeToggle) return;
    const label = (curLang === 'en')
      ? (theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme')
      : (theme === 'light' ? 'Mudar para o tema escuro' : 'Mudar para o tema claro');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }

  // Inside each group, cards follow the name in the current language; libraries use the short theme name ("IA", not "Biblioteca de IAs")
  function sortCards(lang){
    const nameOf = card => I18N[lang]['libs.' + card.getAttribute('data-key') + '.short'] || card.querySelector('.lib-name').textContent;
    document.querySelectorAll('.lib-grid').forEach(grid => {
      Array.from(grid.querySelectorAll('.lib-card'))
        .sort((a, b) => nameOf(a).localeCompare(nameOf(b), lang === 'en' ? 'en' : 'pt-BR', {sensitivity:'base'}))
        .forEach(c => grid.appendChild(c));
    });
  }

  function applyI18n(lang){
    document.title = (lang === 'en') ? 'BiblioVerse - The Library of Everything' : 'BiblioVerse - A Biblioteca de Tudo';
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if(dict[key] != null) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => (s || '').trim());
        if(attr && key && dict[key] != null) el.setAttribute(attr, dict[key]);
      });
    });
    sortCards(lang);
    root.lang = (lang === 'en') ? 'en' : 'pt-BR';
    setLangToggleIcon(lang);
    setThemeIcon(root.getAttribute('data-theme'));
  }

  // Logos with their own dark-theme version (e.g. Senciência e Ética in white)
  function swapThemeLogos(theme){
    document.querySelectorAll('img[data-src-dark]').forEach(img => {
      if(!img.hasAttribute('data-src-light')) img.setAttribute('data-src-light', img.getAttribute('src'));
      const want = img.getAttribute(theme === 'light' ? 'data-src-light' : 'data-src-dark');
      if(img.getAttribute('src') !== want) img.setAttribute('src', want);
    });
  }

  function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    swapThemeLogos(theme);
    setThemeIcon(theme);
  }

  // Web Share API, with copying the link as the fallback
  function setupShare(){
    const shareBtn = document.getElementById('shareBtn');
    if(!shareBtn) return;
    const copyLink = async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        const prev = shareBtn.textContent;
        shareBtn.textContent = '✓ ' + (curLang === 'en' ? 'Link copied!' : 'Link copiado!');
        setTimeout(() => { shareBtn.textContent = prev; }, 1800);
      } catch (e) {
        alert(curLang === 'en' ? 'Copy failed. Please copy the URL manually.' : 'Falha ao copiar. Copie o link manualmente, por favor.');
      }
    };
    shareBtn.addEventListener('click', async ev => {
      ev.preventDefault();
      const data = { title: document.title, text: I18N[curLang]['footer.lead'].replace(/<[^>]*>/g, ''), url: location.href };
      try {
        if(navigator.share) await navigator.share(data);
        else await copyLink();
      } catch(e){
        if(e && e.name !== 'AbortError') await copyLink();
      }
    });
  }

  function setupAbout(){
    const btn = document.getElementById('aboutToggle');
    const modal = document.getElementById('aboutModal');
    if(!btn || !modal) return;
    const sheet = modal.querySelector('.about-sheet');
    const closeBtn = document.getElementById('aboutClose');
    const open = () => {
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      root.classList.add('about-open');
      sheet.scrollTop = 0;
      (closeBtn || sheet).focus();
    };
    const close = () => {
      if(modal.hidden) return;
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      root.classList.remove('about-open');
      btn.focus();
    };
    btn.addEventListener('click', () => modal.hidden ? open() : close());
    if(closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', ev => { if(ev.target === modal) close(); });
    document.addEventListener('keydown', ev => { if(ev.key === 'Escape') close(); });
  }

  // Doors (hero) and the sticky filter bar show one module or both; the hash keeps the choice
  const MODS = { libs: 'bibliotecas', special: 'projetos' };
  let curShow = 'all';
  function applyShow(show, scroll){
    curShow = MODS[show] ? show : 'all';
    Object.keys(MODS).forEach(k => {
      const sec = document.getElementById(MODS[k]);
      if(sec){ sec.hidden = (curShow !== 'all' && curShow !== k); sec.classList.toggle('mod-first', curShow === k); }
    });
    document.querySelectorAll('.door, .seg-btn').forEach(d => d.setAttribute('aria-pressed', String(d.getAttribute('data-show') === curShow)));
    try{ history.replaceState(null, '', curShow === 'all' ? location.pathname + location.search : '#' + MODS[curShow]); }catch(e){}
    if(scroll && curShow !== 'all'){
      const sec = document.getElementById(MODS[curShow]);
      const doors = document.querySelector('.doors');
      // Scroll only when the module is off screen (on phones the doors fill almost the whole height)
      if(sec && doors && doors.getBoundingClientRect().bottom > window.innerHeight * 0.6) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  function setupDoors(){
    document.querySelectorAll('.door').forEach(d => d.addEventListener('click', () => {
      const k = d.getAttribute('data-show');
      applyShow(curShow === k ? 'all' : k, true);
    }));
    // Filter bar: switches the module; when it is already stuck to the top, goes back to the start of the list
    document.querySelectorAll('.seg-btn').forEach(b => b.addEventListener('click', () => {
      applyShow(b.getAttribute('data-show'), false);
      const main = document.querySelector('main');
      if(main){ const y = main.getBoundingClientRect().top + window.scrollY; if(window.scrollY > y) window.scrollTo({ top: y, behavior: 'smooth' }); }
    }));
    const fromHash = Object.keys(MODS).find(k => '#' + MODS[k] === location.hash);
    if(fromHash) applyShow(fromHash, false);
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupDoors();
    setupShare();
    setupAbout();
    applyTheme(curTheme);
    applyI18n(curLang);
    if(langToggle) langToggle.addEventListener('click', () => {
      curLang = (curLang === 'pt') ? 'en' : 'pt';
      applyI18n(curLang);
      remember('libia-lang', curLang);
    });
    if(themeToggle) themeToggle.addEventListener('click', () => {
      curTheme = (root.getAttribute('data-theme') === 'light') ? 'dark' : 'light';
      applyTheme(curTheme);
      remember('libia-theme', curTheme);
    });
  });
})();
