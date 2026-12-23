// Bloco de autor dos artigos e guias (autor-artigos.md): topo abaixo do H1 e fim do texto.
const NOME = "Robson Sant Ana";
const CARGO = "Fundador da One Thank Digital";
const FOTO = "/img/robson-sant-ana.webp";
const INSTAGRAM = "https://www.instagram.com/onethankdigital/";
const LINKEDIN = "https://br.linkedin.com/company/one-thank-digital";

// Para o JSON-LD Article: author Person ligado ao #organization da home.
export const AUTOR_SCHEMA = {
  "@type": "Person",
  name: NOME,
  jobTitle: CARGO,
  image: `https://onethank.com.br${FOTO}`,
  worksFor: { "@id": "https://onethank.com.br/#organization" },
  sameAs: [INSTAGRAM, LINKEDIN],
};

export const PUBLISHER_SCHEMA = {
  "@type": "Organization",
  "@id": "https://onethank.com.br/#organization",
  name: "One Thank Digital",
  logo: { "@type": "ImageObject", url: "https://onethank.com.br/logo.svg" },
};

const dataBr = (iso) => iso.slice(0, 10).split("-").reverse().join("/");

const css = `
  .autor-topo { display:flex; align-items:center; gap:14px; margin-top:20px; text-align:left; }
  .autor-topo img, .autor-fim img { border-radius:50%; object-fit:cover; flex-shrink:0; }
  .autor-topo .autor-nome { font-weight:600; font-size:15px; }
  .autor-topo .autor-nome span { font-weight:400; opacity:.75; }
  .autor-topo .autor-datas { font-size:13px; opacity:.7; margin-top:3px; }
  .autor-fim { display:flex; gap:18px; align-items:flex-start; margin:48px 0 32px; padding:24px; border:1px solid rgba(128,128,128,.3); border-radius:12px; text-align:left; }
  .autor-fim .autor-titulo { font-weight:700; font-size:16px; margin:0 0 6px; }
  .autor-fim p { font-size:15px; line-height:1.6; margin:0 0 10px; opacity:.85; }
  .autor-fim .autor-links { font-size:14px; }
  .autor-fim .autor-links a { color:#e0040b; text-decoration:underline; text-underline-offset:3px; }
  @media (max-width:560px){ .autor-fim { flex-direction:column; gap:12px; padding:20px; } }
`;

export function AutorTopo({ publicado, atualizado, minutos }) {
  const mudou = atualizado && atualizado.slice(0, 10) !== publicado.slice(0, 10);
  return (
    <div className="autor-topo">
      <style>{css}</style>
      <img src={FOTO} alt={`${NOME}, fundador da One Thank Digital`} width="48" height="48" />
      <div>
        <div className="autor-nome">{NOME} <span>— {CARGO}</span></div>
        <div className="autor-datas">
          Publicado em <time dateTime={publicado.slice(0, 10)}>{dataBr(publicado)}</time>
          {mudou && <> · Atualizado em <time dateTime={atualizado.slice(0, 10)}>{dataBr(atualizado)}</time></>}
          {minutos && <> · {minutos} min de leitura</>}
        </div>
      </div>
    </div>
  );
}

export function AutorFim() {
  return (
    <aside className="autor-fim" aria-label="Sobre o autor">
      <img src={FOTO} alt={`${NOME}, fundador da One Thank Digital`} width="72" height="72" loading="lazy" />
      <div>
        <p className="autor-titulo">Escrito por {NOME}</p>
        <p>Fundador da One Thank Digital, em Santo André. Mais de 20 anos em telecom e TI e mais de 5 anos construindo presença digital para empresas do Grande ABC: Google Meu Negócio, sites, SEO e busca por IA e automação no WhatsApp. Você fala com quem executa, do diagnóstico à entrega.</p>
        <div className="autor-links">
          <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a> · <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a> · <a href="/diagnostico/">Diagnóstico gratuito</a>
        </div>
      </div>
    </aside>
  );
}
