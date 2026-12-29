/*!
 * BiblioVerse Superbar · Projetos especiais v1 · https://biblioverse.org/superbar_specials.js
 * Barra dos projetos especiais da BiblioVerse. Irmã de superbar_libraries.js (bibliotecas).
 *
 * ── O QUE A BARRA MOSTRA ─────────────────────────────────────────────────────
 *   Esquerda: "Um projeto BiblioVerse" (só "BiblioVerse" em telas estreitas), link para o hub.
 *   Direita: "Outros projetos" com o total de projetos especiais menos o atual.
 *   Painel: todos os projetos especiais (primeiro os do mesmo grupo do site atual)
 *   e um botão que sugere as bibliotecas.
 *
 * ── COR (só a cor muda; tipografia, tamanho e layout são sempre os mesmos) ───
 *   Sem configuração, a barra usa a cor da BiblioVerse. Cada projeto pode adaptar a cor
 *   ao seu tema de duas formas:
 *   1. No CSS do site (acompanha tema claro/escuro, se o site redefinir as variáveis):
 *        :root { --bvbar-bg: #0b3d2e; --bvbar-fg: #ffffff; --bvbar-accent: #1f9d6b; }
 *   2. Na própria tag da barra (tem prioridade sobre o CSS):
 *        <nav id="bvbar" ... data-bg="#0b3d2e" data-fg="#ffffff" data-accent="#1f9d6b">
 *   --bvbar-bg     fundo da barra e do botão das bibliotecas (cor ou gradiente)
 *   --bvbar-fg     texto e ícones sobre esse fundo
 *   --bvbar-accent destaques: número da pílula, bordas ao passar o mouse, rolagem.
 *                  O item atual ("você está aqui") usa sempre o roxo da BiblioVerse, igual em todos os sites.
 *                  Se não contrastar com --bvbar-fg (4,5:1), o número da pílula usa a cor de --bvbar-bg.
 *   Use no placeholder da barra o mesmo fundo de --bvbar-bg, para a cor não piscar ao carregar.
 *
 * ── ARQUIVO GERADO ───────────────────────────────────────────────────────────
 *   superbar_specials.js é gerado: não o edite. A lista vem de _tools/catalog.json, os textos e as cores de
 *   _tools/superbar/specials.js e o código de _tools/superbar/core.js (o mesmo das duas barras).
 *   Depois de editar, rode: python _tools/build.py
 *
 * ── COMO INSTALAR EM UM PROJETO (uma vez só) ─────────────────────────────────
 *   Logo após <body>:
 *   <nav id="bvbar" class="bvbar" data-current="CHAVE" aria-label="BiblioVerse"
 *        style="position:fixed;top:0;left:0;right:0;height:36px;z-index:9000;background:linear-gradient(90deg,#3b66e6,#6a4be8)">
 *     <a href="https://biblioverse.org" style="color:#fff;line-height:36px;padding:0 14px;font-weight:700;text-decoration:none">BiblioVerse</a>
 *   </nav>
 *   No <head>:
 *   <script src="https://biblioverse.org/superbar_specials.js" defer></script>
 *
 *   data-current = chave do projeto (ex.: "typesofrock").
 *   Opcionais: data-lang="es" (força um idioma), data-offset="none"
 *   (não empurra o conteúdo para baixo; use se o site já reservar o espaço da barra).
 *   Sites com cabeçalho fixo devem posicioná-lo em top: var(--bvbar-h).
 *
 * ── IDIOMA ───────────────────────────────────────────────────────────────────
 *   A barra lê o atributo lang do <html> e se retraduz sozinha quando ele muda.
 *   Para forçar: window.BiblioVerseBar.setLang('es'). Idiomas sem tradução usam o inglês.
 *   Os links do painel levam à versão de cada site nesse idioma, se houver ("barUrl" ou "url" no catálogo).
 *
 * ── API ──────────────────────────────────────────────────────────────────────
 *   window.BiblioVerseBar = { kind: 'specials', version, items, projects, libs, groups, text, open, close, ... }
 */
  // tagline: {b} vira a marca "BiblioVerse" em negrito. moreIn: {g} é o nome do grupo.
  // list: rótulo do botão quando a página não é um projeto. ctaTitle / ctaText: botão que sugere as bibliotecas.
  var BAR = {
    kind: 'specials',
    ctaUrl: 'https://biblioverse.org/#bibliotecas',
    currentGroupFirst: true,
    colors: { bg: 'var(--bvbar-bg,linear-gradient(90deg,#3b66e6,#6a4be8))', fg: 'var(--bvbar-fg,#fff)', accent: 'var(--bvbar-accent,#6a4be8)',
              hover: 'var(--bvbar-accent,#6a4be8)', link: 'var(--p-text)', thumb: 'var(--bvbar-accent,#6a4be8)', current: '#6a4be8',
              countBg: 'var(--bvbar-fg,#fff)', ctaText: 'var(--bvbar-fg,#fff)' },
    text: {
      pt: { tagline: 'Um projeto {b}', others: 'Outros projetos', list: 'Projetos especiais', panel: 'Projetos especiais', moreOthers: 'Outros projetos especiais', moreIn: 'Mais em {g}', ctaTitle: 'Conheça as bibliotecas', ctaText: 'Bibliotecas temáticas com os melhores sites, apps e ferramentas.', close: 'Fechar', home: 'Página inicial da BiblioVerse', here: 'você está aqui', all: 'Conhecer a BiblioVerse', open: 'Abrir a lista de projetos especiais', by: 'Criado por' },
      en: { tagline: 'A {b} project', others: 'Other projects', list: 'Special projects', panel: 'Special projects', moreOthers: 'Other special projects', moreIn: 'More in {g}', ctaTitle: 'Discover the libraries', ctaText: 'Themed libraries with the best sites, apps and tools.', close: 'Close', home: 'BiblioVerse home page', here: 'you are here', all: 'Visit BiblioVerse', open: 'Open the special project list', by: 'Created by' },
      es: { tagline: 'Un proyecto {b}', others: 'Otros proyectos', list: 'Proyectos especiales', panel: 'Proyectos especiales', moreOthers: 'Otros proyectos especiales', moreIn: 'Más en {g}', ctaTitle: 'Conoce las bibliotecas', ctaText: 'Bibliotecas temáticas con los mejores sitios, apps y herramientas.', close: 'Cerrar', home: 'Página de inicio de BiblioVerse', here: 'estás aquí', all: 'Conocer BiblioVerse', open: 'Abrir la lista de proyectos especiales', by: 'Creado por' },
      fr: { tagline: 'Un projet {b}', others: 'Autres projets', list: 'Projets spéciaux', panel: 'Projets spéciaux', moreOthers: 'Autres projets spéciaux', moreIn: 'Plus dans {g}', ctaTitle: 'Découvrez les bibliothèques', ctaText: 'Des bibliothèques thématiques avec les meilleurs sites, applis et outils.', close: 'Fermer', home: "Page d'accueil de BiblioVerse", here: 'vous êtes ici', all: 'Découvrir BiblioVerse', open: 'Ouvrir la liste des projets spéciaux', by: 'Créé par' },
      de: { tagline: 'Ein {b}-Projekt', others: 'Weitere Projekte', list: 'Sonderprojekte', panel: 'Sonderprojekte', moreOthers: 'Weitere Sonderprojekte', moreIn: 'Mehr in {g}', ctaTitle: 'Entdecke die Bibliotheken', ctaText: 'Themenbibliotheken mit den besten Websites, Apps und Tools.', close: 'Schließen', home: 'BiblioVerse-Startseite', here: 'Sie sind hier', all: 'BiblioVerse entdecken', open: 'Liste der Sonderprojekte öffnen', by: 'Erstellt von' },
      it: { tagline: 'Un progetto {b}', others: 'Altri progetti', list: 'Progetti speciali', panel: 'Progetti speciali', moreOthers: 'Altri progetti speciali', moreIn: 'Altro in {g}', ctaTitle: 'Scopri le biblioteche', ctaText: 'Biblioteche tematiche con i migliori siti, app e strumenti.', close: 'Chiudi', home: 'Pagina iniziale di BiblioVerse', here: 'sei qui', all: 'Scopri BiblioVerse', open: "Apri l'elenco dei progetti speciali", by: 'Creato da' }
    }
  };
