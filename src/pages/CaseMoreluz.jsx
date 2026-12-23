import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Fatos conferidos em 23/12/2026: sitemap do site (52 páginas, 25 artigos), Lighthouse da versão de lançamento
// (out/2026) e entregas no Drive. Sem nome do cliente corporativo, sem números de resultado e sem fala da Laís (decisão do Robson).
const ENTREGAS = [
  { titulo: 'Site com dois caminhos', texto: 'Uma entrada para Empresas (NR-1, riscos psicossociais, lideranças, palestras e SIPAT) e outra para Pessoas (terapia, psicanálise, carreira e práticas integrativas). Cada público encontra a sua resposta sem passar pela do outro.' },
  { titulo: '25 artigos publicados', texto: '14 para gestores e RH e 11 para quem procura terapia, escritos a partir das dúvidas de cada público. O mesmo material virou uma coletânea para revista.' },
  { titulo: 'Ferramentas para empresas', texto: 'Checklist e diagnóstico de NR-1 no próprio site: o gestor entende onde a empresa está antes de pedir uma conversa.' },
  { titulo: 'Identidade visual', texto: 'Logo redesenhado em todas as versões de uso (assinatura, selo e símbolo), para tela e para gráfica.' },
  { titulo: 'Sigilo e LGPD', texto: 'Ficha de consentimento com revisão jurídica, prazo de guarda definido e painel de atendimentos com login em duas etapas. Em saúde mental, o cuidado com o dado faz parte do serviço.' },
  { titulo: 'Programa corporativo', texto: 'Treinamentos de feedback para gestores e colaboradores de uma multinacional do setor de feiras e eventos, com guias de bolso, e-books e pesquisa de retorno que chega sozinha à planilha.' },
];

const LINHA = [
  { quando: 'Out/2026', texto: 'Estrutura das páginas, fotos aprovadas e site no ar. Primeiros pedidos de indexação no Google.' },
  { quando: 'Nov/2026', texto: 'Identidade visual, artigos, documentos de LGPD e o primeiro programa corporativo, com os treinamentos.' },
  { quando: 'Dez/2026', texto: 'Acompanhamento da indexação página a página e continuidade do programa corporativo.' },
];

const NOTAS = [
  { nome: 'Desempenho', faixa: '99–100' },
  { nome: 'Acessibilidade', faixa: '95–100' },
  { nome: 'Boas práticas', faixa: '96–100' },
  { nome: 'SEO', faixa: '100' },
];

const CSS = `
.cm{background:#050505;color:#fff;font-family:'DM Sans','Manrope',system-ui,sans-serif}
.cm-in{max-width:1120px;margin:0 auto;padding:0 24px}
.cm-topo{padding:150px 0 64px;border-bottom:1px solid #1c1c1c}
.cm-h1{font-family:'Bebas Neue',sans-serif;font-size:clamp(44px,7vw,88px);line-height:.95;letter-spacing:.5px;margin:0 0 22px;max-width:900px}
.cm-h1 span{color:#e0040b}
.cm-intro{font-size:clamp(17px,1.5vw,20px);line-height:1.65;color:#bdbdbd;max-width:720px;margin:0}
.cm-ficha{display:flex;flex-wrap:wrap;gap:12px 32px;margin:32px 0 0;padding:0;list-style:none;font-size:14px;color:#8a8a8a}
.cm-ficha strong{display:block;color:#fff;font-size:16px;font-weight:600}
.cm-sec{padding:72px 0;border-bottom:1px solid #1c1c1c}
.cm-h2{font-family:'Bebas Neue',sans-serif;font-size:clamp(34px,4.5vw,52px);line-height:1;margin:0 0 20px}
.cm-p{font-size:17px;line-height:1.7;color:#bdbdbd;max-width:760px;margin:0 0 16px}
.cm-print{display:block;max-width:800px;margin:40px 0 0;border:1px solid #222;border-radius:16px;overflow:hidden}
.cm-print img{display:block;width:100%;height:auto}
.cm-grid{display:grid;gap:16px;margin:32px 0 0;padding:0;list-style:none}
.cm-card{background:#111;border:1px solid #222;border-radius:16px;padding:26px}
.cm-card h3{font-size:19px;margin:0 0 10px;color:#fff}
.cm-card p{font-size:16px;line-height:1.65;color:#a9a9a9;margin:0}
.cm-notas{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin:32px 0 16px;padding:0;list-style:none}
.cm-notas li{background:#111;border:1px solid #222;border-radius:16px;padding:22px}
.cm-notas strong{display:block;font-family:'Bebas Neue',sans-serif;font-size:44px;line-height:1;color:#e0040b}
.cm-notas span{font-size:15px;color:#bdbdbd}
.cm-obs{font-size:14px;color:#777;margin:0}
.cm-linha{margin:32px 0 0;padding:0;list-style:none;border-left:1px solid #333}
.cm-linha li{position:relative;padding:0 0 28px 28px}
.cm-linha li::before{content:"";position:absolute;left:-6px;top:6px;width:11px;height:11px;border-radius:50%;background:#e0040b}
.cm-linha strong{display:block;font-size:15px;color:#e0040b;margin:0 0 4px}
.cm-linha p{font-size:16px;line-height:1.65;color:#bdbdbd;margin:0;max-width:680px}
.cm-cta{padding:80px 0;text-align:center}
.cm-cta .cm-p{margin:0 auto 28px}
.cm-btns{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}
.cm-btn{display:inline-block;padding:16px 28px;border-radius:999px;font-weight:700;font-size:15px;text-decoration:none;transition:opacity .2s}
.cm-btn:hover{opacity:.85}
.cm-btn.prim{background:#e0040b;color:#fff}
.cm-btn.sec{border:1px solid #444;color:#fff}
.cm-link{color:#e0040b;font-weight:700;text-decoration:none}
@media(min-width:768px){.cm-grid{grid-template-columns:repeat(2,1fr)}.cm-notas{grid-template-columns:repeat(4,1fr)}}
@media(min-width:1024px){.cm-grid{grid-template-columns:repeat(3,1fr)}}
`;

export default function CaseMoreluz() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Helmet>
        <title>Case MoreLuz: estrutura digital para saúde mental corporativa | One Thank Digital</title>
        <meta name="description" content="Como a One Thank Digital estruturou a presença digital da MoreLuz: site com caminhos para empresas e pessoas, 25 artigos, ferramentas de NR-1, LGPD e programa corporativo." />
        <link rel="canonical" href="https://onethank.com.br/cases/moreluz/" />
        <meta property="og:title" content="Case MoreLuz | One Thank Digital" />
        <meta property="og:url" content="https://onethank.com.br/cases/moreluz/" />
        <meta property="og:image" content="https://onethank.com.br/img/cases/moreluzterapia.com.br.webp" />
      </Helmet>
      <style>{CSS}</style>

      <Navbar
        onOpenQuiz={() => { window.location.href = '/diagnostico/'; }}
        onOpenPilares={() => { window.location.href = '/pilares/'; }}
        onOpenHistoria={() => { window.location.href = '/historia/'; }}
      />

      <main className="cm">
        <section className="cm-topo">
          <div className="cm-in">
            <p className="otd-rotulo"><a href="/cases/" className="cm-link">Cases</a>&nbsp;· Saúde mental corporativa</p>
            <h1 className="cm-h1">MoreLuz: uma marca, <span>dois públicos</span>, uma estrutura</h1>
            <p className="cm-intro">A MoreLuz, da terapeuta Laís Moreira, atende empresas que precisam cuidar da saúde mental das equipes e pessoas que procuram terapia. A One Thank Digital construiu a estrutura digital que fala com os dois, sem misturar as conversas.</p>
            <ul className="cm-ficha">
              <li><strong>Saúde mental e NR-1</strong>Segmento</li>
              <li><strong>Site, conteúdo, LGPD e programa corporativo</strong>Escopo</li>
              <li><strong>Desde outubro de 2026</strong>Parceria</li>
            </ul>
          </div>
        </section>

        <section className="cm-sec">
          <div className="cm-in">
            <p className="otd-rotulo">O ponto de partida</p>
            <h2 className="cm-h2">Quem decide numa empresa não busca o mesmo que quem procura terapia</h2>
            <p className="cm-p">O gestor de RH quer saber o que a NR-1 exige, quanto risco a empresa corre e como montar um programa contínuo. Quem procura terapia quer acolhimento, sigilo e saber como funciona a primeira sessão.</p>
            <p className="cm-p">As duas conversas precisavam caber na mesma marca, com a mesma credibilidade, e cada uma levar ao seu próximo passo: a conversa com a empresa ou o agendamento da sessão.</p>
            <a className="cm-print" href="https://moreluzterapia.com.br/" target="_blank" rel="noopener">
              <img src="/img/cases/moreluzterapia.com.br.webp" alt="Página inicial do site da MoreLuz" width="800" height="400" loading="lazy" decoding="async" />
            </a>
          </div>
        </section>

        <section className="cm-sec">
          <div className="cm-in">
            <p className="otd-rotulo">O que construímos</p>
            <h2 className="cm-h2">52 páginas organizadas por quem chega</h2>
            <ul className="cm-grid">
              {ENTREGAS.map((e) => (
                <li className="cm-card" key={e.titulo}><h3>{e.titulo}</h3><p>{e.texto}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cm-sec">
          <div className="cm-in">
            <p className="otd-rotulo">Qualidade medida</p>
            <h2 className="cm-h2">Notas do Google Lighthouse no lançamento</h2>
            <ul className="cm-notas">
              {NOTAS.map((n) => (<li key={n.nome}><strong>{n.faixa}</strong><span>{n.nome}</span></li>))}
            </ul>
            <p className="cm-obs">Faixa das notas nas sete páginas principais, no celular e no computador, na versão de lançamento (outubro de 2026). A nota máxima é 100.</p>
          </div>
        </section>

        <section className="cm-sec">
          <div className="cm-in">
            <p className="otd-rotulo">Como foi</p>
            <h2 className="cm-h2">Do primeiro rascunho ao programa corporativo</h2>
            <ol className="cm-linha">
              {LINHA.map((l) => (<li key={l.quando}><strong>{l.quando}</strong><p>{l.texto}</p></li>))}
            </ol>
          </div>
        </section>

        <section className="cm-cta">
          <div className="cm-in">
            <h2 className="cm-h2">Sua empresa também fala com mais de um público?</h2>
            <p className="cm-p">Começamos pelo diagnóstico: em poucos minutos você vê o que falta na sua estrutura digital, pilar por pilar.</p>
            <div className="cm-btns">
              <a className="cm-btn prim" href="/servicos/criacao-de-sites/">Conhecer a criação de sites</a>
              <a className="cm-btn sec" href="/diagnostico/">Fazer o diagnóstico gratuito</a>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenQuiz={() => { window.location.href = '/diagnostico/'; }}
        onOpenPilares={() => { window.location.href = '/pilares/'; }}
        onOpenHistoria={() => { window.location.href = '/historia/'; }}
      />
    </>
  );
}
