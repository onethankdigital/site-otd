# Comunicação e SEO do site (23/12/2026)

Fonte de verdade dos textos (fora do git, na raiz do repo):
- `onethank-home-reescrita/onethank-home-reescrita/home-textos.md`
- `onethank-correcoes-seo/onethank-correcoes-seo/lista-correcoes.md`, `autor-artigos.md`, `paginas-servico-cidade.md`
- Instrução: `onethank-claude-code-instrucao.md`

Regra do Robson: uma etapa por vez, mostrar o diff, só seguir e só publicar (push) com aprovação dele.
Ao fim de cada etapa: `npm run build` + checagem de links e JSON-LD (script `links.cjs` da sessão: percorre `dist/`, confere todo `href="/..."` contra arquivos e redirects do `.htaccess`, e faz `JSON.parse` de cada `ld+json`).

## Etapa 1: correções rápidas
- [x] 4 títulos dos cards de serviço da home viram `<h3 class="tag">` (mesmo visual)
- [x] `public/og-onethank.png` 1200x630 (fundo #050505, vermelho #E0040B, logo) em og:image e twitter:image da home e de /agencias/
- [x] /contato/ criada (ContatoPage.jsx), no sitemap e no rodapé (antes era mailto)
- [x] llms.txt já é UTF-8; faltava o cabeçalho: `AddCharset utf-8 .txt` no `.htaccess`
- [x] `<link rel="sitemap">` duplicado: o vite-plugin-sitemap já injeta um; removido o do `index.html`
- [x] Aprovado e publicado em 23/12 (mais MoreLuz no portfólio e na home, nome Robson Sant Ana na home, AddDefaultCharset UTF-8)

## Etapa 2: nova home
- [x] Decisões tomadas (11 sites ativos)
- [x] Aplicar home-textos.md na ordem: hero, jornada, pilares, quem cuida, CTA diagnóstico, FAQ, insights
- [x] Remover Posicionamento e O problema; 1 H1; botão único para /diagnostico/
- [x] FAQPage com as 7 perguntas novas

## Etapa 3: autor e data nos artigos
- [x] Componente de autor (topo e fim) + JSON-LD Article com author Person
- [x] Aplicar nos artigos de /insights/ e nos 4 guias; padronizar "Robson Sant Ana"

## Etapa 4: páginas serviço + cidade
- [ ] 4 páginas, rotas em App.jsx + registry.js + vite.config.js (sitemap/prerender) + EXPECTED_SITEMAP_URLS
- [ ] Links de entrada: página do serviço, /atendimento/<cidade>/, rodapé

## Ponto de parada
- Feito: Etapas 1 e 2 publicadas (23/12), com frase do rodapé unificada ("Não é falta de cliente. É falta de estrutura."). Etapa 3 commitada localmente, sem push.
- Etapa 3: datas reais tiradas do git (1ª aparição do texto / última mudança do texto; agendados = publishDate). Campos dataPublicacao/dataAtualizacao em blogPosts.js; lastmod real dos artigos no sitemap (postbuild.js).
- Decisões do Robson (23/12): /contato/ criada; URLs atuais dos serviços (/servicos/...); automação em Santo André = /servicos/automacao-digital/santo-andre/; 11 sites ativos; nome "Robson Sant Ana" (sem apóstrofo); LinkedIn = https://br.linkedin.com/company/one-thank-digital; MoreLuz no lugar da Costa Lima na home.
- Próximo passo: aprovação da Etapa 3 pelo Robson, publicar, depois Etapa 4 (4 páginas serviço+cidade).
