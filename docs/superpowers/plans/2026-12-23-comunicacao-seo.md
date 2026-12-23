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
- [x] 4 páginas, rotas em App.jsx + registry.js + vite.config.js (sitemap/prerender) + EXPECTED_SITEMAP_URLS
- [x] Links de entrada: página do serviço, /atendimento/<cidade>/, rodapé

## Lote 2 de páginas serviço+cidade (agendado)
- [x] Textos aprovados (onethank-correcoes-seo/.../paginas-servico-cidade-lote2.md)
- [x] Agendamento: campo publicaEm em landings.js (página, rodapé, sitemap e links só a partir da data; build diário 08:00)
- [ ] 30/12/2026: Sites em Santo André + SEO e busca por IA em Santo André
- [ ] 06/01/2027: Google Meu Negócio em São Bernardo + Automação em São Bernardo
- [ ] 13/01/2027: Google Meu Negócio em Diadema + Sites em São Caetano

## Ponto de parada
- Feito: Etapas 1 a 4 publicadas (23/12). Lote 2 (6 páginas) no código, publicação automática nas datas acima.
- Em cada data: conferir no site que as 2 páginas entraram; Robson pede indexação no Search Console e publica post da cidade no LinkedIn e no perfil do Google.
- Decisões do Robson (23/12): URLs atuais (/servicos/...); 11 sites ativos; nome Robson Sant Ana; LinkedIn br.linkedin.com/company/one-thank-digital; calendário às quartas.
