/* Engine shared by every BiblioVerse library page (biblioverse.org/<library>/).
   Each page brings three JSON blocks:
     #library-config  hand-edited: languages, category/subcategory labels and icons, order, people groups
     #library-page    written by _tools/build.py: name, tagline, description, last catalogue update
     #preloaded-data  the items                                                                        */
(function () {
  'use strict';

  const byId = id => document.getElementById(id);
  const readJson = id => {
    const el = byId(id);
    try { return el ? JSON.parse(el.textContent) : null; } catch (e) { return null; }
  };

  const CONFIG = readJson('library-config') || {};
  const PAGE = readJson('library-page') || {};
  const ITEMS = readJson('preloaded-data') || [];
  const LANGS = CONFIG.languages || ['pt', 'en'];
  const CATS = CONFIG.categories || {};
  const SUBS = CONFIG.subcategories || {};
  const PEOPLE = new Set(CONFIG.people || []);
  const ORDER = CONFIG.categoryOrder || [];

  const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es', zh: 'zh-CN', hi: 'hi', ar: 'ar', de: 'de' };

  const UI = {
    pt: {
      skip: 'Pular para o conteúdo', cats: 'Categorias', favorite: 'Favoritar', privacy: 'Privacidade',
      search: 'Buscar por nome', allCats: 'Todas as categorias', total: 'Total', items: 'itens', noResults: 'Nenhum resultado.',
      leadPost: 'reúne itens selecionados e revisados por curadores humanos.',
      bookmarkShare: 'Salve esse projeto nos seus favoritos e compartilhe!', thanks: 'Obrigado pela visita!',
      footernav: 'Acesse as bibliotecas de outros temas úteis na <strong class="bverse-strong">BiblioVerse</strong>.',
      share: 'Compartilhar', copied: 'Link copiado!', favHelp: 'Use Ctrl+D (Windows) ou Cmd+D (Mac) para favoritar esta página.',
      updated: 'Última atualização: {month}/{year}',
      months: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
      kbd: ['Atalhos de teclado', '/ – Ativa a barra de busca', 'T – Alterna cor do tema', 'L – Alterna idioma', 'B – Abre o menu da BiblioVerse'],
      featured: 'Destaque', ended: 'Encerrado', deceased: 'Falecido(a)', disbanded: 'Banda encerrada',
      openSite: 'abrir site', noLink: 'Sem link disponível', copyCatLink: 'Copiar link da categoria',
      filterByCat: 'Filtrar por categoria', toggleTheme: 'Alternar tema', toggleLang: 'Alternar idioma', info: 'Informações',
      backToTop: 'Voltar ao topo', expandMenu: 'Expandir menu', collapseMenu: 'Recolher menu',
      hint: '← Para navegar pelas subcategorias, abra o menu lateral esquerdo. Clique no título de uma subcategoria abaixo para explorá-la. ↓',
    },
    en: {
      skip: 'Skip to content', cats: 'Categories', favorite: 'Bookmark', privacy: 'Privacy',
      search: 'Search by name', allCats: 'All categories', total: 'Total', items: 'items', noResults: 'No results.',
      leadPost: 'showcases items selected and reviewed by human curators.',
      bookmarkShare: 'Bookmark this project and share it!', thanks: 'Thanks for visiting!',
      footernav: 'Access libraries on other useful topics at <strong class="bverse-strong">BiblioVerse</strong>.',
      share: 'Share', copied: 'Link copied!', favHelp: 'Use Ctrl+D (Windows) or Cmd+D (Mac) to bookmark this page.',
      updated: 'Last update: {month}/{year}',
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      kbd: ['Keyboard shortcuts', '/ – Focus search', 'T – Toggle theme', 'L – Toggle language', 'B – Open the BiblioVerse menu'],
      featured: 'Featured', ended: 'Ended', deceased: 'Deceased', disbanded: 'Disbanded',
      openSite: 'open site', noLink: 'No link available', copyCatLink: 'Copy link to category',
      filterByCat: 'Filter by category', toggleTheme: 'Toggle theme', toggleLang: 'Toggle language', info: 'Information',
      backToTop: 'Back to top', expandMenu: 'Expand menu', collapseMenu: 'Collapse menu',
      hint: '← To navigate subcategories, open the left sidebar. Click the title of a subcategory below to explore it. ↓',
    },
    es: {
      skip: 'Saltar al contenido', cats: 'Categorías', favorite: 'Guardar en favoritos', privacy: 'Privacidad',
      search: 'Buscar por nombre', allCats: 'Todas las categorías', total: 'Total', items: 'elementos', noResults: 'Sin resultados.',
      leadPost: 'reúne elementos seleccionados y revisados por curadores humanos.',
      bookmarkShare: '¡Guarda este proyecto en tus favoritos y compártelo!', thanks: '¡Gracias por tu visita!',
      footernav: 'Accede a las bibliotecas de otros temas útiles en <strong class="bverse-strong">BiblioVerse</strong>.',
      share: 'Compartir', copied: '¡Enlace copiado!', favHelp: 'Usa Ctrl+D (Windows) o Cmd+D (Mac) para marcar esta página.',
      updated: 'Última actualización: {month}/{year}',
      months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
      kbd: ['Atajos de teclado', '/ – Activar la barra de búsqueda', 'T – Cambiar color del tema', 'L – Cambiar idioma', 'B – Abre el menú de BiblioVerse'],
      featured: 'Destacado', ended: 'Finalizado', deceased: 'Fallecido(a)', disbanded: 'Banda separada',
      openSite: 'abrir sitio', noLink: 'Sin enlace disponible', copyCatLink: 'Copiar enlace de la categoría',
      filterByCat: 'Filtrar por categoría', toggleTheme: 'Cambiar tema', toggleLang: 'Cambiar idioma', info: 'Información',
      backToTop: 'Volver arriba', expandMenu: 'Expandir menú', collapseMenu: 'Contraer menú',
      hint: '← Para navegar por las subcategorías, abre el menú lateral izquierdo. Haz clic en el título de una subcategoría para explorarla. ↓',
    },
    zh: {
      skip: '跳到内容', cats: '类别', favorite: '收藏', privacy: '隐私',
      search: '按名称搜索', allCats: '所有类别', total: '总计', items: '项目', noResults: '无结果。',
      leadPost: '收录了由人工编辑精选和审核的内容。',
      bookmarkShare: '将此项目加入收藏并分享！', thanks: '感谢您的访问！',
      footernav: '在 <strong class="bverse-strong">BiblioVerse</strong> 上访问其他有用主题的图书馆。',
      share: '分享', copied: '链接已复制！', favHelp: '使用 Ctrl+D（Windows）或 Cmd+D（Mac）将此页面加入书签。',
      updated: '最后更新：{year}年{m}月',
      kbd: ['键盘快捷键', '/ – 激活搜索栏', 'T – 切换主题颜色', 'L – 切换语言', 'B – 打开 BiblioVerse 菜单'],
      featured: '精选', ended: '已停止', deceased: '已故', disbanded: '已解散',
      openSite: '打开网站', noLink: '无可用链接', copyCatLink: '复制类别链接',
      filterByCat: '按类别筛选', toggleTheme: '切换主题', toggleLang: '切换语言', info: '信息',
      backToTop: '返回顶部', expandMenu: '展开菜单', collapseMenu: '收起菜单',
      hint: '← 要浏览子类别，请打开左侧菜单。点击下方子类别的标题即可展开。↓',
    },
    hi: {
      skip: 'सामग्री पर जाएं', cats: 'श्रेणियां', favorite: 'बुकमार्क करें', privacy: 'गोपनीयता',
      search: 'नाम से खोजें', allCats: 'सभी श्रेणियां', total: 'कुल', items: 'आइटम', noResults: 'कोई परिणाम नहीं।',
      leadPost: 'मानव क्यूरेटर द्वारा चुने और समीक्षित आइटम प्रस्तुत करती है।',
      bookmarkShare: 'इस परियोजना को बुकमार्क करें और साझा करें!', thanks: 'आपकी यात्रा के लिए धन्यवाद!',
      footernav: '<strong class="bverse-strong">BiblioVerse</strong> पर अन्य उपयोगी विषयों की लाइब्रेरी देखें।',
      share: 'साझा करें', copied: 'लिंक कॉपी हो गया!', favHelp: 'इस पृष्ठ को बुकमार्क करने के लिए Ctrl+D (Windows) या Cmd+D (Mac) का उपयोग करें।',
      updated: 'अंतिम अपडेट: {month}/{year}',
      months: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
      kbd: ['कीबोर्ड शॉर्टकट', '/ – सर्च बार सक्रिय करें', 'T – थीम रंग बदलें', 'L – भाषा बदलें', 'B – BiblioVerse मेनू खोलें'],
      featured: 'विशेष', ended: 'बंद', deceased: 'दिवंगत', disbanded: 'बैंड भंग',
      openSite: 'साइट खोलें', noLink: 'कोई लिंक उपलब्ध नहीं', copyCatLink: 'श्रेणी का लिंक कॉपी करें',
      filterByCat: 'श्रेणी के अनुसार फ़िल्टर करें', toggleTheme: 'थीम बदलें', toggleLang: 'भाषा बदलें', info: 'जानकारी',
      backToTop: 'ऊपर जाएं', expandMenu: 'मेनू खोलें', collapseMenu: 'मेनू बंद करें',
      hint: '← उप-श्रेणियां देखने के लिए बाईं ओर का मेनू खोलें। नीचे किसी उप-श्रेणी के शीर्षक पर क्लिक करें। ↓',
    },
    ar: {
      skip: 'انتقل إلى المحتوى', cats: 'الفئات', favorite: 'إضافة إلى المفضلة', privacy: 'الخصوصية',
      search: 'البحث بالاسم', allCats: 'جميع الفئات', total: 'الإجمالي', items: 'عناصر', noResults: 'لا توجد نتائج.',
      leadPost: 'تجمع عناصر مختارة ومراجعة من قبل منسقين بشريين.',
      bookmarkShare: 'احفظ هذا المشروع في المفضلة وشاركه!', thanks: 'شكراً على زيارتك!',
      footernav: 'تصفح مكتبات مواضيع مفيدة أخرى في <strong class="bverse-strong">BiblioVerse</strong>.',
      share: 'مشاركة', copied: 'تم نسخ الرابط!', favHelp: 'استخدم Ctrl+D (ويندوز) أو Cmd+D (ماك) لحفظ هذه الصفحة في المفضلة.',
      updated: 'آخر تحديث: {month}/{year}',
      months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
      kbd: ['اختصارات لوحة المفاتيح', '/ – تفعيل شريط البحث', 'T – تبديل لون السمة', 'L – تبديل اللغة', 'B – فتح قائمة BiblioVerse'],
      featured: 'مميز', ended: 'متوقف', deceased: 'متوفى', disbanded: 'فرقة منحلة',
      openSite: 'فتح الموقع', noLink: 'لا يوجد رابط', copyCatLink: 'نسخ رابط الفئة',
      filterByCat: 'التصفية حسب الفئة', toggleTheme: 'تبديل السمة', toggleLang: 'تبديل اللغة', info: 'معلومات',
      backToTop: 'العودة إلى الأعلى', expandMenu: 'توسيع القائمة', collapseMenu: 'طي القائمة',
      hint: '← لتصفح الفئات الفرعية، افتح القائمة الجانبية. انقر على عنوان فئة فرعية أدناه لاستكشافها. ↓',
    },
    de: {
      skip: 'Zum Inhalt springen', cats: 'Kategorien', favorite: 'Als Lesezeichen speichern', privacy: 'Datenschutz',
      search: 'Nach Name suchen', allCats: 'Alle Kategorien', total: 'Gesamt', items: 'Einträge', noResults: 'Keine Ergebnisse.',
      leadPost: 'vereint von menschlichen Kuratoren ausgewählte und geprüfte Einträge.',
      bookmarkShare: 'Speichere dieses Projekt in deinen Lesezeichen und teile es!', thanks: 'Danke für deinen Besuch!',
      footernav: 'Entdecke Bibliotheken zu anderen nützlichen Themen auf <strong class="bverse-strong">BiblioVerse</strong>.',
      share: 'Teilen', copied: 'Link kopiert!', favHelp: 'Benutze Strg+D (Windows) oder Cmd+D (Mac), um diese Seite zu bookmarken.',
      updated: 'Letzte Aktualisierung: {month}/{year}',
      months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
      kbd: ['Tastenkürzel', '/ – Suchleiste fokussieren', 'T – Design wechseln', 'L – Sprache wechseln', 'B – BiblioVerse-Menü öffnen'],
      featured: 'Hervorgehoben', ended: 'Eingestellt', deceased: 'Verstorben', disbanded: 'Aufgelöst',
      openSite: 'Website öffnen', noLink: 'Kein Link verfügbar', copyCatLink: 'Link zur Kategorie kopieren',
      filterByCat: 'Nach Kategorie filtern', toggleTheme: 'Design wechseln', toggleLang: 'Sprache wechseln', info: 'Informationen',
      backToTop: 'Nach oben', expandMenu: 'Menü öffnen', collapseMenu: 'Menü schließen',
      hint: '← Öffne das linke Menü, um durch die Unterkategorien zu navigieren. Klicke auf den Titel einer Unterkategorie, um sie zu öffnen. ↓',
    },
  };

  // ── Language ──────────────────────────────────────────────────────────────
  function initialLang() {
    let saved = null;
    // bv-lang: the hub's own key until 2026-12
    try { saved = localStorage.getItem('libia-lang') || localStorage.getItem('bv-lang'); } catch (e) { /* storage blocked: fall back to the browser */ }
    if (saved && LANGS.includes(saved)) return saved;
    if (saved) return LANGS.includes('en') ? 'en' : LANGS[0];
    const browser = (navigator.language || 'pt').toLowerCase().slice(0, 2);
    if (LANGS.includes(browser)) return browser;
    return LANGS.includes('en') ? 'en' : LANGS[0];
  }
  let lang = initialLang();
  const t = key => (UI[lang] && UI[lang][key] != null ? UI[lang][key] : UI.en[key]);
  const pick = obj => (obj ? obj[lang] || obj.en || obj.pt || '' : '');

  // English ids spell "&" as "and"; other languages drop it (the ids existing links point to)
  const slug = (s, l = lang) => (s || '').toLowerCase().replace(/&/g, l === 'en' ? 'and' : '').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const fold = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  const catLabel = (c, l = lang) => (l === 'pt' ? c : (CATS[c] && (CATS[c][l] || CATS[c].en)) || c);
  const subLabel = (s, l = lang) => (l === 'pt' ? s : (SUBS[s] && (SUBS[s][l] || SUBS[s].en)) || s);
  const catIcon = c => (CATS[c] && CATS[c].icon) || '📦';
  const subIcon = s => (SUBS[s] && SUBS[s].icon) || '•';
  // Labels in scripts without Latin letters slug to nothing, so those ids fall back to English.
  const catId = (c, l = lang) => slug(catLabel(c, l), l) || slug((CATS[c] && CATS[c].en) || c, l);
  const subSlug = (s, l = lang) => slug(subLabel(s, l), l) || slug((SUBS[s] && SUBS[s].en) || s, l);
  const subId = (c, s) => catId(c) + '--' + subSlug(s);

  const itemName = it => (lang === 'en' && it.name_en) || it.name || '';
  const itemUrl = it => (lang === 'en' && it.url_en) || it.url || '';
  const hasSub = it => !!(it.subcategory && it.subcategory.trim());

  function compareCats(a, b) {
    const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
    if (ia !== ib) return (ia < 0 ? 1e9 : ia) - (ib < 0 ? 1e9 : ib);
    return catLabel(a).localeCompare(catLabel(b), undefined, { sensitivity: 'base' });
  }
  const rank = it => (it.featured ? 0 : it.ended ? 2 : 1);
  const sortItems = items => items.slice().sort((a, b) =>
    rank(a) - rank(b) || itemName(a).localeCompare(itemName(b), undefined, { sensitivity: 'base' }));

  function groupBy(items, key) {
    const out = new Map();
    items.forEach(it => {
      const k = (it[key] || '').trim();
      if (!out.has(k)) out.set(k, []);
      out.get(k).push(it);
    });
    return out;
  }
  const categories = () => [...groupBy(ITEMS, 'category').keys()].sort(compareCats);

  function endedLabel(it) {
    if (it.band) return t('disbanded');
    if (PEOPLE.has(it.category) || PEOPLE.has(it.subcategory)) return t('deceased');
    return t('ended');
  }

  // "Company — Product", "Company - Product" and "Company: Product" show the product with the company below.
  // The separators are tried in this order, so "Title: Subtitle — Publisher" splits at the dash.
  const SEPARATORS = [/\s+—\s+/, /\s+-\s+/, /\s*:\s+/];
  function splitName(name) {
    name = (name || '').trim();
    for (const sep of SEPARATORS) {
      const m = sep.exec(name);
      if (m && m.index > 0) return { company: name.slice(0, m.index).trim(), item: name.slice(m.index + m[0].length).trim() };
    }
    return { company: '', item: name };
  }

  // ── Favicons ──────────────────────────────────────────────────────────────
  const FAVICON_SOURCE = new Map();
  const PROVIDERS = {
    google: host => 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(host) + '&sz=64',
    duckduckgo: host => 'https://icons.duckduckgo.com/ip3/' + host + '.ico',
    direct: host => 'https://' + host + '/favicon.ico',
  };
  function hostOf(url) {
    try { return new URL(url).hostname; } catch (e) {
      try { return new URL('https://' + url).hostname; } catch (e2) { return ''; }
    }
  }
  function faviconEl(url, name) {
    const span = document.createElement('span');
    span.className = 'favicon';
    const initial = () => { span.classList.add('fallback'); span.textContent = (name || '?').trim().charAt(0).toUpperCase() || '?'; };
    const host = hostOf(url);
    if (!host) { initial(); return span; }
    const order = Object.keys(PROVIDERS);
    const known = FAVICON_SOURCE.get(host);
    if (known) order.sort((a, b) => (b === known) - (a === known));
    const img = document.createElement('img');
    img.alt = ''; img.referrerPolicy = 'no-referrer'; img.decoding = 'async'; img.loading = 'lazy';
    let step = 0;
    const next = () => {
      if (step >= order.length) { img.remove(); initial(); return; }
      img.dataset.provider = order[step++];
      img.src = PROVIDERS[img.dataset.provider](host);
    };
    img.addEventListener('error', next);
    img.addEventListener('load', () => {
      // 16px icons from the aggregators are usually their generic globe
      const tiny = (img.naturalWidth || 0) <= 16 || (img.naturalHeight || 0) <= 16;
      if (tiny && img.dataset.provider !== 'direct') { next(); return; }
      FAVICON_SOURCE.set(host, img.dataset.provider);
    });
    span.appendChild(img);
    next();
    return span;
  }

  // ── Rendering ─────────────────────────────────────────────────────────────
  function createCard(item) {
    const card = document.createElement('a');
    card.className = 'card card-link';
    const url = itemUrl(item);
    const parts = splitName(itemName(item));
    card.href = url || '#';
    if (url) {
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.setAttribute('aria-label', itemName(item) + ' — ' + t('openSite'));
    } else {
      card.setAttribute('aria-disabled', 'true');
      card.title = t('noLink');
      card.addEventListener('click', e => e.preventDefault());
    }
    const title = document.createElement('p');
    title.className = 'title-line';
    (window.requestIdleCallback || window.requestAnimationFrame)(() => title.insertBefore(faviconEl(url, parts.item), title.firstChild));

    // A trailing "(...)" goes to its own line so long names are not truncated
    const name = document.createElement('span');
    name.className = 'name';
    const paren = /^(.*?)\s*(\(.*\))\s*$/.exec(parts.item);
    if (paren && paren[1]) {
      name.appendChild(document.createTextNode(paren[1].trim()));
      const p = document.createElement('span');
      p.className = 'paren';
      p.textContent = paren[2];
      name.appendChild(p);
    } else {
      name.textContent = parts.item;
    }
    title.appendChild(name);
    const badge = (cls, label, symbol) => {
      const s = document.createElement('span');
      s.className = cls; s.title = label; s.textContent = symbol;
      title.appendChild(s);
    };
    if (item.featured) badge('featured-star', t('featured'), '★');
    if (item.ended) badge('featured-star ended-badge', endedLabel(item), '🪦');
    if (item.featured && item.ended) title.classList.add('has-two-badges');
    card.appendChild(title);
    if (parts.company) {
      const sub = document.createElement('p');
      sub.className = 'subtitle';
      sub.textContent = parts.company;
      card.appendChild(sub);
    }
    return card;
  }

  function grid(items) {
    const g = document.createElement('div');
    g.className = 'grid';
    sortItems(items).forEach((it, i) => {
      const c = createCard(it);
      c.style.animationDelay = (i * 15) + 'ms';
      g.appendChild(c);
    });
    return g;
  }

  function setSubOpen(sec, open) {
    sec.classList.toggle('is-collapsed', !open);
    const btn = sec.querySelector('.subcat-inline-toggle');
    if (btn) btn.textContent = open ? '−' : '+';
    const head = sec.querySelector('.subcat-btn');
    if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function buildCategory(cat, items) {
    const sec = document.createElement('section');
    sec.className = 'category';
    sec.id = catId(cat);
    const h2 = document.createElement('h2');
    const ico = document.createElement('span');
    ico.className = 'cat-ico'; ico.textContent = catIcon(cat); ico.setAttribute('aria-hidden', 'true');
    const title = document.createElement('span');
    title.className = 'cat-title'; title.textContent = catLabel(cat);
    const anchor = document.createElement('a');
    anchor.className = 'cat-anchor';
    anchor.href = '#' + sec.id;
    anchor.setAttribute('aria-label', t('copyCatLink'));
    anchor.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.59 13.41a1 1 0 0 0 1.41 1.41l4.24-4.24a3 3 0 0 0-4.24-4.24l-1.06 1.06a1 1 0 1 0 1.41 1.41l1.06-1.06a1 1 0 1 1 1.41 1.41l-4.24 4.24Zm2.82-2.82a1 1 0 0 0-1.41-1.41L7.35 13.4a3 3 0 1 0 4.24 4.24l1.06-1.06a1 1 0 1 0-1.41-1.41l-1.06 1.06a1 1 0 0 1-1.41-1.41l4.24-4.24Z"/></svg>';
    anchor.addEventListener('click', async e => {
      e.preventDefault();
      setHash(sec.id);
      scrollToEl(sec);
      try { await navigator.clipboard.writeText(location.origin + location.pathname + '#' + sec.id); showToast(t('copied')); } catch (err) { /* clipboard denied: the link is still in the address bar */ }
    });
    h2.append(ico, title, anchor);
    sec.appendChild(h2);

    const subs = groupBy(items, 'subcategory');
    if (subs.has('')) sec.appendChild(grid(subs.get('')));
    [...subs.keys()].filter(Boolean)
      .sort((a, b) => subLabel(a).localeCompare(subLabel(b), undefined, { sensitivity: 'base' }))
      .forEach(sub => {
        const box = document.createElement('div');
        box.className = 'subcategory';
        box.id = subId(cat, sub);
        const h3 = document.createElement('h3');
        h3.className = 'subcat-h3';
        const head = document.createElement('button');
        head.type = 'button'; head.className = 'subcat-btn';
        const sIco = document.createElement('span');
        sIco.className = 'cat-ico'; sIco.textContent = subIcon(sub); sIco.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.className = 'subcat-lbl-text'; label.textContent = ' ' + subLabel(sub);
        const btn = document.createElement('span');
        btn.className = 'subcat-inline-toggle'; btn.setAttribute('aria-hidden', 'true');
        head.append(sIco, label, btn);
        h3.appendChild(head);
        const toggle = () => {
          const open = box.classList.contains('is-collapsed');
          setSubOpen(box, open);
          if (open) setHash(box.id);
        };
        head.addEventListener('click', toggle);
        box.append(h3, grid(subs.get(sub)));
        setSubOpen(box, !!search.value.trim()); // a search opens the groups, or its results would stay hidden
        sec.appendChild(box);
      });
    const sep = document.createElement('div');
    sep.className = 'category-sep';
    sec.appendChild(sep);
    return sec;
  }

  const select = byId('categoryFilter');
  const search = byId('search');
  const root = byId('root');

  function populateSelect() {
    select.replaceChildren();
    const all = document.createElement('option');
    all.value = 'all'; all.textContent = t('allCats');
    select.appendChild(all);
    categories().forEach(c => {
      const op = document.createElement('option');
      op.value = catId(c); op.textContent = catLabel(c);
      select.appendChild(op);
    });
  }

  // Screen readers hear only the total, once typing pauses
  let statusTimer = 0;
  function announce(n) {
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      const el = byId('resultStatus');
      if (el) el.textContent = n ? t('total') + ': ' + n + ' ' + t('items') : t('noResults');
    }, 500);
  }

  function render() {
    const q = fold(search.value.trim());
    const only = select.value;
    const shown = ITEMS.filter(it => {
      if (only !== 'all' && catId(it.category) !== only) return false;
      if (!q) return true;
      const hay = [it.name, it.name_en, it.category, it.subcategory, catLabel(it.category), it.subcategory ? subLabel(it.subcategory) : ''];
      return fold(hay.join(' ')).includes(q);
    });
    byId('count').textContent = shown.length;
    const groups = groupBy(shown, 'category');
    if (!groups.size) {
      const p = document.createElement('p');
      p.className = 'no-results'; p.textContent = t('noResults');
      root.replaceChildren(p);
      return 0;
    }
    const frag = document.createDocumentFragment();
    [...groups.keys()].sort(compareCats).forEach(c => frag.appendChild(buildCategory(c, groups.get(c))));
    root.replaceChildren(frag);
    return shown.length;
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  function currentHash() {
    const h = (location.hash || '').replace(/^#/, '');
    try { return decodeURIComponent(h); } catch (e) { return h; }
  }
  function setHash(id) {
    const target = id ? '#' + id : location.pathname + location.search;
    if (history.replaceState) history.replaceState(null, '', target); else location.hash = id || '';
  }
  function headerOffset() {
    const header = document.querySelector('.site-header');
    const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bvbar-h')) || 36;
    return bar + (header ? header.offsetHeight : 0) + 12;
  }
  function scrollToEl(el, extra) {
    if (!el) return;
    const y = window.scrollY + el.getBoundingClientRect().top - headerOffset() - (extra || 0);
    requestAnimationFrame(() => window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }));
  }

  function showCategory(id) {
    if (select.value === id && !search.value) return;
    search.value = ''; // an old search would hide the chosen category
    select.value = id;
    render();
  }

  // Links made before 2026-12 spelled "&" as nothing in English ids too ("#art-design", now "#art-and-design")
  const legacy = id => id.replace(/-and-/g, '-');
  // #category or #category--subcategory, written in any language of the library
  function openHash(h) {
    const [head, ...rest] = h.split('--');
    const tail = rest.join('--');
    // The current language wins, then the old spelling, then the other languages
    const find = (list, idOf, wanted) => list.find(x => idOf(x) === wanted) ||
      list.find(x => legacy(idOf(x)) === legacy(wanted)) ||
      list.find(x => LANGS.some(l => legacy(idOf(x, l)) === legacy(wanted)));
    const cat = head && find(categories(), (c, l) => catId(c, l), head);
    if (!cat) return false;
    const cid = catId(cat);
    showCategory(cid);
    const subs = [...groupBy(ITEMS.filter(it => it.category === cat), 'subcategory').keys()].filter(Boolean);
    const sub = tail && find(subs, (s, l) => subSlug(s, l), tail);
    const id = sub ? subId(cat, sub) : cid;
    if (id !== h) setHash(id);
    const box = sub && byId(id);
    if (box) { setSubOpen(box, true); menu.open = cid; scrollToEl(box, 24); } else scrollToEl(byId(cid));
    menu.build();
    return true;
  }

  function showAll(keepSearch) {
    if (!keepSearch) search.value = '';
    select.value = 'all';
    render();
    setHash('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    menu.build();
  }

  // ── Side menu ─────────────────────────────────────────────────────────────
  const isNarrow = () => window.innerWidth < 900;
  const isOverlay = () => window.matchMedia('(max-width: 768px), (max-width: 1024px) and (orientation: portrait)').matches;
  function setMenuOpen(open) {
    document.body.classList.toggle('side-open', open);
    const btn = byId('menuToggle');
    if (btn) {
      btn.textContent = open ? '◀' : '▶';
      btn.setAttribute('aria-label', t(open ? 'collapseMenu' : 'expandMenu'));
      btn.title = t(open ? 'collapseMenu' : 'expandMenu');
    }
    document.body.style.overflow = open && isOverlay() ? 'hidden' : '';
  }

  const menu = {
    open: null,
    build() {
      const ul = byId('sideMenu');
      if (!ul) return;
      const hash = currentHash();
      ul.replaceChildren();
      const row = (icon, label, href, active, expandable, expanded, onClick) => {
        const li = document.createElement('li');
        const wrap = document.createElement('div');
        wrap.className = 'sidepush-item-row';
        const a = document.createElement('a');
        a.href = href; a.className = 'sidepush-item' + (active ? ' active' : '');
        a.innerHTML = '<span class="ico"></span><span class="label"></span>' + (expandable ? '<span class="sidepush-expand-icon" aria-hidden="true">' + (expanded ? '−' : '+') + '</span>' : '');
        a.querySelector('.ico').textContent = icon;
        a.querySelector('.label').textContent = label;
        a.addEventListener('click', e => { e.preventDefault(); onClick(); });
        wrap.appendChild(a);
        li.appendChild(wrap);
        ul.appendChild(li);
      };
      row('🏠', t('allCats'), '#', !hash, false, false, () => {
        menu.open = null;
        showAll();
        if (isNarrow()) setMenuOpen(false);
      });
      const byCat = groupBy(ITEMS, 'category');
      categories().forEach(cat => {
        const id = catId(cat);
        const subs = [...groupBy(byCat.get(cat), 'subcategory').keys()].filter(Boolean)
          .sort((a, b) => subLabel(a).localeCompare(subLabel(b), undefined, { sensitivity: 'base' }));
        const expanded = menu.open === id;
        row(catIcon(cat), catLabel(cat), '#' + id, hash === id || hash.startsWith(id + '--'), subs.length > 0, expanded, () => {
          setMenuOpen(true);
          showCategory(id);
          setHash(id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          if (subs.length) menu.open = expanded ? null : id;
          else if (isNarrow()) setMenuOpen(false);
          menu.build();
        });
        if (!expanded) return;
        subs.forEach(sub => {
          const sid = subId(cat, sub);
          const li = document.createElement('li');
          li.className = 'sidepush-subcat-li';
          const a = document.createElement('a');
          a.href = '#' + sid; a.className = 'sidepush-subitem' + (hash === sid ? ' active' : '');
          a.innerHTML = '<span class="label"></span>';
          a.querySelector('.label').textContent = subLabel(sub);
          a.addEventListener('click', e => {
            e.preventDefault();
            setHash(sid);
            openHash(sid);
            if (isNarrow()) setMenuOpen(false);
          });
          li.appendChild(a);
          ul.appendChild(li);
        });
      });
      const active = ul.querySelector('.active');
      const scroller = byId('sideScroll');
      if (active && scroller) {
        const item = active.closest('li');
        const top = item.offsetTop - 8, bottom = top + item.offsetHeight;
        if (top < scroller.scrollTop || bottom > scroller.scrollTop + scroller.clientHeight) {
          scroller.scrollTo({ top: Math.max(0, top - Math.max(0, (scroller.clientHeight - item.offsetHeight) / 2)), behavior: 'smooth' });
        }
      }
    },
  };

  // ── Page chrome ───────────────────────────────────────────────────────────
  function setText(selector, value, html) {
    document.querySelectorAll(selector).forEach(el => { if (html) el.innerHTML = value; else el.textContent = value; });
  }
  function updatedText() {
    const m = /^(\d{4})-(\d{2})/.exec(PAGE.updated || '');
    if (!m) return '';
    const month = Number(m[2]);
    const names = t('months');
    return t('updated').replace('{year}', m[1]).replace('{m}', month).replace('{month}', names ? names[month - 1] : month);
  }
  function legend() {
    const lines = t('kbd').slice();
    lines.push('', '★ – ' + t('featured'));
    if (ITEMS.some(it => it.ended)) {
      const people = ITEMS.some(it => it.ended && (it.band || PEOPLE.has(it.category) || PEOPLE.has(it.subcategory)));
      lines.push('🪦 – ' + (people ? t('deceased') + ' / ' + t('ended') : t('ended')));
    }
    return lines.join('\n');
  }
  function nextLang() { return LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length]; }
  function applyLanguage() {
    const html = document.documentElement;
    html.lang = HTML_LANG[lang] || lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const name = pick(PAGE.name);
    setText('.i18n-brand', name);
    setText('.i18n-project-name', name);
    setText('.i18n-footer-lead-post', t('leadPost'));
    setText('.i18n-total', t('total'));
    setText('.i18n-items', t('items'));
    setText('.i18n-bookmarkShare', t('bookmarkShare'));
    setText('.i18n-footernav', t('footernav'), true);
    setText('.i18n-thanks', t('thanks'));
    setText('.i18n-share', t('share'));
    setText('.i18n-lastupdate', updatedText());
    setText('.i18n-skip', t('skip'));
    setText('.i18n-privacy', t('privacy'));
    search.placeholder = t('search');
    search.setAttribute('aria-label', t('search'));
    select.title = t('filterByCat');
    select.setAttribute('aria-label', t('filterByCat'));
    byId('sideScroll').setAttribute('aria-label', t('cats'));
    byId('favBtn').setAttribute('aria-label', t('favorite'));
    const tip = byId('infoTip');
    if (tip) tip.textContent = legend();
    const hint = byId('subcatNavHint');
    if (hint) hint.textContent = t('hint');
    const theme = byId('themeToggle');
    if (theme) theme.setAttribute('aria-label', t('toggleTheme'));
    const info = byId('infoBtn');
    if (info) info.setAttribute('aria-label', t('info'));
    const langBtn = byId('langToggle');
    if (langBtn) {
      // Text codes: Windows has no flag emoji. The picker shows the current language, the plain button the next one.
      const code = (byId('langPicker') ? lang : nextLang()).toUpperCase();
      langBtn.setAttribute('aria-label', t('toggleLang') + ' (' + code + ')');
      langBtn.textContent = code;
    }
    const top = byId('toTopBtn');
    if (top) top.title = t('backToTop');
    document.title = 'BiblioVerse — ' + name + ' — ' + pick(PAGE.tagline);
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', pick(PAGE.description));
    setMenuOpen(document.body.classList.contains('side-open'));
  }
  function setLanguage(next) {
    lang = next;
    try { localStorage.setItem('libia-lang', lang); } catch (e) { /* not remembered, still applied */ }
    applyLanguage();
    populateSelect();
    menu.open = null;
    showAll(true);
  }

  // The first theme comes from the small script in <head>; only a choice made here is stored
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = byId('themeToggle');
    if (btn) btn.textContent = theme === 'light' ? '🌙' : '☀️';
  }
  function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem('libia-theme', next); } catch (e) { /* not remembered, still applied */ }
  }
  function showToast(msg) {
    let box = byId('toast');
    if (!box) { box = document.createElement('div'); box.id = 'toast'; document.body.appendChild(box); }
    box.textContent = msg;
    box.classList.remove('show');
    void box.offsetWidth;
    box.classList.add('show');
    setTimeout(() => box.classList.remove('show'), 1600);
  }

  function topButton() {
    const b = document.createElement('button');
    b.id = 'toTopBtn';
    b.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l-7 7h4v9h6v-9h4z"/></svg>';
    b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(b);
    window.addEventListener('scroll', () => b.classList.toggle('show', window.scrollY > 200), { passive: true });
  }

  function bindControls() {
    search.addEventListener('input', () => announce(render()));
    select.addEventListener('change', () => {
      announce(render());
      if (select.value === 'all') { setHash(''); window.scrollTo({ top: 0, behavior: 'smooth' }); } else { setHash(select.value); scrollToEl(byId(select.value)); }
      menu.build();
    });
    byId('themeToggle').addEventListener('click', toggleTheme);

    const picker = byId('langPicker');
    const langBtn = byId('langToggle');
    const togglePicker = () => {
      picker.classList.toggle('open');
      picker.querySelectorAll('.lang-option').forEach(o => o.classList.toggle('active', o.dataset.lang === lang));
    };
    if (picker) {
      langBtn.addEventListener('click', e => { e.stopPropagation(); togglePicker(); });
      picker.querySelectorAll('.lang-option').forEach(o => o.addEventListener('click', e => {
        e.stopPropagation();
        picker.classList.remove('open');
        setLanguage(o.dataset.lang);
      }));
      document.addEventListener('click', () => picker.classList.remove('open'));
    } else if (langBtn) {
      langBtn.addEventListener('click', () => setLanguage(nextLang()));
    }

    window.addEventListener('hashchange', () => {
      const h = currentHash();
      if (h) openHash(h); else if (select.value !== 'all') showAll(); else menu.build();
    });

    const share = byId('shareBtn');
    if (share) share.addEventListener('click', async () => {
      if (navigator.share) {
        try { await navigator.share({ title: document.title, url: location.href }); return; } catch (e) { /* cancelled: copy instead */ }
      }
      try { await navigator.clipboard.writeText(location.href); alert(t('copied')); } catch (e) { /* clipboard denied */ }
    });
    const fav = byId('favBtn');
    if (fav) fav.addEventListener('click', () => alert(t('favHelp')));
    const info = byId('infoBtn'), tip = byId('infoTip');
    if (info && tip) {
      const show = v => () => tip.setAttribute('aria-hidden', v ? 'false' : 'true');
      info.addEventListener('mouseenter', show(true));
      info.addEventListener('focus', show(true));
      info.addEventListener('mouseleave', show(false));
      info.addEventListener('blur', show(false));
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { setMenuOpen(false); if (tip) tip.setAttribute('aria-hidden', 'true'); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
      const key = (e.key || '').toLowerCase();
      if (key === '/') { e.preventDefault(); search.focus(); }
      if (key === 't') { e.preventDefault(); toggleTheme(); }
      if (key === 'l') { e.preventDefault(); if (picker) togglePicker(); else setLanguage(nextLang()); }
    });

    const toggle = byId('menuToggle');
    if (toggle) toggle.addEventListener('click', () => { setMenuOpen(!document.body.classList.contains('side-open')); menu.build(); });
    const scrim = document.createElement('div');
    scrim.className = 'side-scrim';
    scrim.addEventListener('click', () => setMenuOpen(false), { passive: true });
    document.body.appendChild(scrim);
    window.addEventListener('resize', () => setMenuOpen(document.body.classList.contains('side-open')));
  }

  // ── Start ─────────────────────────────────────────────────────────────────
  setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  topButton();
  applyLanguage();
  populateSelect();
  select.value = 'all';
  render();
  bindControls();
  menu.build();
  const start = currentHash();
  if (start) openHash(start);
  window.addEventListener('load', () => root.classList.add('hydrated'));
})();
