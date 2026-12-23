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
- [ ] /contato/ no sitemap: a rota não existe (404); aguardando decisão do Robson
- [x] llms.txt já é UTF-8; faltava o cabeçalho: `AddCharset utf-8 .txt` no `.htaccess`
- [x] `<link rel="sitemap">` duplicado: o vite-plugin-sitemap já injeta um; removido o do `index.html`
- [ ] Aprovação do Robson e push

## Etapa 2: nova home
- [ ] Decisões pendentes (ver Ponto de parada)
- [ ] Aplicar home-textos.md na ordem: hero, jornada, pilares, quem cuida, CTA diagnóstico, FAQ, insights
- [ ] Remover Posicionamento e O problema; 1 H1; botão único para /diagnostico/
- [ ] FAQPage com as 7 perguntas novas

## Etapa 3: autor e data nos artigos
- [ ] Componente de autor (topo e fim) + JSON-LD Article com author Person
- [ ] Aplicar nos artigos de /insights/ e nos 4 guias; padronizar "Robson Sant'Ana"

## Etapa 4: páginas serviço + cidade
- [ ] 4 páginas, rotas em App.jsx + registry.js + vite.config.js (sitemap/prerender) + EXPECTED_SITEMAP_URLS
- [ ] Links de entrada: página do serviço, /atendimento/<cidade>/, rodapé

## Ponto de parada
- Feito: Etapa 1 (menos /contato/), commit local, sem push.
- Próximo passo: mostrar o diff da Etapa 1 e as perguntas abaixo; esperar resposta.
- Perguntas abertas ao Robson:
  1. /contato/ não existe (o rodapé usa mailto). Criar página ou pular o item?
  2. URLs da home-textos.md (/google-meu-negocio/, /criacao-de-sites/, /seo-e-busca-por-ia/, /automacoes-ia-whatsapp/) não são as do site (/servicos/...). Usar as atuais?
  3. URL /servicos/automacoes-ia/santo-andre/ vs serviço atual /servicos/automacao-digital/.
  4. Lista de clientes inclui Silvia Salles (removida hoje); "12 sites ativos" vs 10 ativos + 2 em desenvolvimento no portfólio.
  5. Grafia: home-textos usa "Robson Sant Ana", autor-artigos manda "Robson Sant'Ana".
  6. URL do LinkedIn para o bloco de autor e o sameAs.
