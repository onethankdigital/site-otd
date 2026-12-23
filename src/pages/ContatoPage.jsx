import { Helmet } from "react-helmet-async";

const WHATSAPP = "https://wa.me/5511978679090";
const MAPA = "https://www.google.com/maps/search/?api=1&query=One+Thank+Digital+Rua+Monte+Casseros+281+Santo+Andr%C3%A9";

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contato | One Thank Digital",
  "url": "https://onethank.com.br/contato/",
  "mainEntity": { "@id": "https://onethank.com.br/#organization" },
};

function marcarWhatsApp() {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "click_whatsapp", local: "contato", page_path: location.pathname });
}

export default function Contato() {
  const css = `
    .ct{background:#050505;min-height:100vh;color:#F2EFEA;font-family:'Space Grotesk',sans-serif}
    .ct-top{padding:clamp(32px,4vw,56px) clamp(24px,5vw,96px);border-bottom:2px solid #E0040B}
    .ct-top-in{max-width:1000px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
    .ct-top img{height:36px}
    .ct-top a{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#9B9792;text-decoration:none}
    .ct-top a:hover,.ct-top a:focus-visible{color:#E0040B}
    .ct-main{max-width:1000px;margin:0 auto;padding:clamp(48px,6vw,88px) clamp(24px,5vw,96px)}
    .ct-eye{font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#E0040B;margin-bottom:18px}
    .ct h1{font-size:clamp(2.2rem,5vw,4rem);line-height:1;letter-spacing:-.03em;text-transform:uppercase;margin:0 0 20px}
    .ct-lead{color:#9B9792;font-size:1.1rem;line-height:1.6;max-width:60ch;margin:0 0 48px}
    .ct-grade{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:#2B2927;border:1px solid #2B2927;margin-bottom:48px}
    .ct-item{background:#0E0D0C;padding:28px;display:flex;flex-direction:column;gap:8px;min-width:0}
    .ct-item h2{font-family:'Space Mono',monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#E0040B;margin:0}
    .ct-item p{margin:0;font-size:1.05rem;line-height:1.5;overflow-wrap:anywhere}
    .ct-item a{color:#F2EFEA;text-decoration:none;border-bottom:1px solid #E0040B}
    .ct-item a:hover,.ct-item a:focus-visible{color:#E0040B}
    .ct-item small{color:#9B9792;font-size:14px}
    .ct-diag{border:1px solid #2B2927;border-left:3px solid #E0040B;padding:28px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
    .ct-diag p{margin:0;font-size:1.1rem;line-height:1.5;max-width:52ch}
    .ct-btn{background:#E0040B;color:#fff;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:15px;padding:18px 28px;text-decoration:none;display:inline-block}
    .ct-btn:focus-visible{outline:2px solid #F2EFEA;outline-offset:3px}
    @media(max-width:700px){.ct-grade{grid-template-columns:1fr}}
  `;

  return (
    <>
      <Helmet>
        <title>Contato | One Thank Digital em Santo André</title>
        <meta name="description" content="Fale com a One Thank Digital: WhatsApp (11) 97867-9090, e-mail contato@onethank.com.br e escritório na Rua Monte Casseros, 281, Centro de Santo André. Atendimento online e presencial." />
        <link rel="canonical" href="https://onethank.com.br/contato/" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <style>{css}</style>
      <div className="ct">
        <header className="ct-top">
          <div className="ct-top-in">
            <img src="/logo.svg" alt="One Thank Digital" width="108" height="36" />
            <a href="/">← Voltar ao início</a>
          </div>
        </header>

        <main className="ct-main">
          <p className="ct-eye">Contato</p>
          <h1>Fale com quem executa.</h1>
          <p className="ct-lead">Atendimento online e presencial em Santo André, no Grande ABC e no litoral.</p>

          <div className="ct-grade">
            <section className="ct-item">
              <h2>WhatsApp</h2>
              <p><a href={WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={marcarWhatsApp}>(11) 97867-9090</a></p>
            </section>
            <section className="ct-item">
              <h2>E-mail</h2>
              <p><a href="mailto:contato@onethank.com.br">contato@onethank.com.br</a></p>
            </section>
            <section className="ct-item">
              <h2>Escritório</h2>
              <p><a href={MAPA} target="_blank" rel="noopener noreferrer">Rua Monte Casseros, 281, Centro</a></p>
              <small>Santo André, SP · CEP 09015-020</small>
            </section>
            <section className="ct-item">
              <h2>Horário</h2>
              <p>Segunda a sexta, das 9h às 18h</p>
            </section>
          </div>

          <div className="ct-diag">
            <p>Não sabe por onde começar? O diagnóstico gratuito mostra onde sua estrutura está perdendo cliente: 20 perguntas, 3 minutos.</p>
            <a className="ct-btn" href="/diagnostico/">Avaliar minha estrutura</a>
          </div>
        </main>
      </div>
    </>
  );
}
