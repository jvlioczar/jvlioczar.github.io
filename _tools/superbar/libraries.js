/*!
 * BiblioVerse Superbar · Bibliotecas v1 · https://biblioverse.org/superbar_libraries.js
 * Barra das bibliotecas da BiblioVerse. Irmã de superbar_specials.js (projetos especiais).
 *
 * ── O QUE A BARRA MOSTRA ─────────────────────────────────────────────────────
 *   Esquerda: "Um projeto BiblioVerse" (só "BiblioVerse" em telas estreitas), link para o hub.
 *   Direita: "Outras bibliotecas" com o total de bibliotecas menos a atual.
 *   Painel: todas as bibliotecas, por tema, e um botão que sugere os projetos especiais.
 *
 * ── COR ──────────────────────────────────────────────────────────────────────
 *   Sempre a cor da BiblioVerse. Esta barra ignora as cores do site em que está.
 *
 * ── ARQUIVO GERADO ───────────────────────────────────────────────────────────
 *   superbar_libraries.js é gerado: não o edite. A lista vem de _tools/catalog.json, os textos e as cores de
 *   _tools/superbar/libraries.js e o código de _tools/superbar/core.js (o mesmo das duas barras).
 *   Depois de editar, rode: python _tools/build.py
 *
 * ── COMO INSTALAR EM UMA BIBLIOTECA (uma vez só) ─────────────────────────────
 *   Logo após <body>:
 *   <nav id="bvbar" class="bvbar" data-current="CHAVE" aria-label="BiblioVerse"
 *        style="position:fixed;top:0;left:0;right:0;height:36px;z-index:9000;background:linear-gradient(90deg,#3b66e6,#6a4be8)">
 *     <a href="https://biblioverse.org" style="color:#fff;line-height:36px;padding:0 14px;font-weight:700;text-decoration:none">BiblioVerse</a>
 *   </nav>
 *   No <head>:
 *   <script src="/superbar_libraries.js" defer></script>
 *
 *   data-current = chave da biblioteca (ex.: "web3"); vazio em páginas sem biblioteca (404).
 *   Opcionais: data-lang="es" (força um idioma), data-offset="none"
 *   (não empurra o conteúdo para baixo; use se o site já reservar o espaço da barra).
 *   Cabeçalhos fixos devem ficar em top: var(--bvbar-h).
 *
 * ── IDIOMA ───────────────────────────────────────────────────────────────────
 *   A barra lê o atributo lang do <html> e se retraduz sozinha quando ele muda.
 *   Para forçar: window.BiblioVerseBar.setLang('es'). Idiomas sem tradução usam o inglês.
 *
 * ── API ──────────────────────────────────────────────────────────────────────
 *   window.BiblioVerseBar = { kind: 'libraries', version, items, libs, groups, text, open, close, ... }
 *   O seletor das bibliotecas (/assets/libbar.js) lê libs, groups e text daqui.
 */
  // tagline: {b} vira a marca "BiblioVerse" em negrito. list: rótulo do botão quando a página não é uma biblioteca.
  // ctaTitle / ctaText: botão do painel que sugere os projetos especiais.
  var BAR = {
    kind: 'libraries',
    ctaUrl: 'https://biblioverse.org/#projetos',
    currentGroupFirst: false,
    colors: { bg: 'linear-gradient(90deg,#3b66e6,#6a4be8)', fg: '#fff', accent: '#6a4be8', current: '#6a4be8', hover: '#4f7cff', link: 'var(--p-link)',
              thumb: 'linear-gradient(180deg,#4f7cff,#7a5cff,#b445ff)', countBg: 'rgba(255,255,255,.92)', ctaText: '#fff' },
    text: {
      pt: { tagline: 'Um projeto {b}', others: 'Outras bibliotecas', list: 'Bibliotecas', panel: 'Bibliotecas BiblioVerse', ctaTitle: 'Conheça os projetos especiais', ctaText: 'Guias e sites sobre ética, IA, música, cultura e esportes.', close: 'Fechar', home: 'Página inicial da BiblioVerse', here: 'você está aqui', all: 'Conhecer a BiblioVerse', open: 'Abrir a lista de bibliotecas', by: 'Criado por' },
      en: { tagline: 'A {b} project', others: 'Other libraries', list: 'Libraries', panel: 'BiblioVerse libraries', ctaTitle: 'Discover the special projects', ctaText: 'Guides and sites on ethics, AI, music, culture and sports.', close: 'Close', home: 'BiblioVerse home page', here: 'you are here', all: 'Visit BiblioVerse', open: 'Open the library list', by: 'Created by' },
      es: { tagline: 'Un proyecto {b}', others: 'Otras bibliotecas', list: 'Bibliotecas', panel: 'Bibliotecas BiblioVerse', ctaTitle: 'Conoce los proyectos especiales', ctaText: 'Guías y sitios sobre ética, IA, música, cultura y deportes.', close: 'Cerrar', home: 'Página de inicio de BiblioVerse', here: 'estás aquí', all: 'Conocer BiblioVerse', open: 'Abrir la lista de bibliotecas', by: 'Creado por' },
      fr: { tagline: 'Un projet {b}', others: 'Autres bibliothèques', list: 'Bibliothèques', panel: 'Bibliothèques BiblioVerse', ctaTitle: 'Découvrez les projets spéciaux', ctaText: 'Guides et sites sur l’éthique, l’IA, la musique, la culture et le sport.', close: 'Fermer', home: "Page d'accueil de BiblioVerse", here: 'vous êtes ici', all: 'Découvrir BiblioVerse', open: 'Ouvrir la liste des bibliothèques', by: 'Créé par' },
      de: { tagline: 'Ein {b}-Projekt', others: 'Weitere Bibliotheken', list: 'Bibliotheken', panel: 'BiblioVerse-Bibliotheken', ctaTitle: 'Entdecke die Sonderprojekte', ctaText: 'Guides und Websites zu Ethik, KI, Musik, Kultur und Sport.', close: 'Schließen', home: 'BiblioVerse-Startseite', here: 'Sie sind hier', all: 'BiblioVerse entdecken', open: 'Bibliotheksliste öffnen', by: 'Erstellt von' },
      it: { tagline: 'Un progetto {b}', others: 'Altre biblioteche', list: 'Biblioteche', panel: 'Biblioteche BiblioVerse', ctaTitle: 'Scopri i progetti speciali', ctaText: 'Guide e siti su etica, IA, musica, cultura e sport.', close: 'Chiudi', home: 'Pagina iniziale di BiblioVerse', here: 'sei qui', all: 'Scopri BiblioVerse', open: "Apri l'elenco delle biblioteche", by: 'Creato da' }
    }
  };
