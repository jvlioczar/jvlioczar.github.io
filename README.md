# biblioverse.org

O hub da BiblioVerse e as 24 bibliotecas (`biblioverse.org/<chave>/`). Site estático, publicado
inteiro pelo GitHub Pages a cada push na `main`.

## O que se edita à mão

| Arquivo | O que guarda |
|---|---|
| `_tools/catalog.json` | Toda lista de bibliotecas, projetos especiais e grupos: chave, grupo, ícone, link, nomes, frases dos cards |
| `<biblioteca>/index.html` | Só os dois blocos JSON: `#library-config` (categorias, ícones, traduções, ordem, idiomas) e `#preloaded-data` (os itens) |
| `_tools/templates/library.html` | A página-modelo de todas as bibliotecas |
| `assets/library.js`, `assets/library.css`, `assets/libbar.js` | O comportamento e o visual de todas as bibliotecas |
| `index.html`, `script.js`, `styles.css` | O hub, fora dos trechos marcados como gerados |
| `privacidade/index.html` | A página de privacidade (português e inglês na mesma página). Atualize quando entrar ou sair um serviço externo |
| `_tools/superbar/core.js` | O código das duas superbars |
| `_tools/superbar/libraries.js`, `_tools/superbar/specials.js` | Textos, cores e comentário de cada superbar |

Depois de qualquer mudança nesses arquivos, rode na raiz:

```
python _tools/build.py
```

O script refaz tudo o que é derivado e pode rodar quantas vezes quiser. Rode dentro do clone do git:
as datas de "Última atualização" e do sitemap vêm do histórico de commits de cada biblioteca. Ele gera:

- o resto de cada `<biblioteca>/index.html` (cabeçalho, metatags, contagem, "Última atualização", JSON-LD e a lista em HTML simples para quem está sem JavaScript);
- os cards, contadores, ícones em órbita e textos traduzidos do hub (entre os marcadores `<!-- nome:start -->`/`<!-- nome:end -->`);
- `superbar_libraries.js` e `superbar_specials.js`;
- `llms.txt`, `llms-full.txt`, o `llms.txt` de cada biblioteca, `robots.txt` e `sitemap.xml`;
- a versão do cache em `service-worker.js`.

O hub e as bibliotecas guardam idioma e tema nas mesmas chaves do navegador (`libia-lang` e `libia-theme`),
gravadas só quando a pessoa usa os botões. No catálogo, `llms` é `true` quando o `llms.txt` do projeto fica junto
da página em português, ou o endereço completo quando fica em outro lugar.

Projeto com o site ainda fechado leva `"unlisted": true` no catálogo: fica fora do hub, da barra, do JSON-LD e do
`llms.txt`. Quando o site abrir, apague essa linha e rode o `build.py`.

Serviço fora do ar: use a cópia do Internet Archive e avise no nome, entre parênteses. `ended` só com prova de encerramento.

## Nova biblioteca

1. Crie `<chave>/index.html` com os blocos `#library-config` e `#preloaded-data` (copie de outra biblioteca)
   e a pasta `<chave>/images/` com `icon.svg`, `icon_192.png` e `icon_512.png`.
2. Acrescente a biblioteca em `libraries` no `_tools/catalog.json`.
3. Rode `python _tools/build.py`.

## Superbars

`superbar_libraries.js` (bibliotecas) e `superbar_specials.js` (projetos especiais, carregada pelos
sites de cada projeto) são arquivos gerados: os endereços e a API `window.BiblioVerseBar` não mudam.
Os links do painel seguem o idioma da página: quando `url` de um projeto é um endereço só, mas o site tem
outra versão de idioma, `barUrl` no catálogo guarda os endereços por idioma (só a barra o usa).
`superbar.js` só carrega uma das duas, para sites antigos que ainda apontam para ele.
