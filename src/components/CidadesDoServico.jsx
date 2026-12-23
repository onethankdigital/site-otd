import { servicosCidade } from '../data/landings';

// Faixa no fim da página de serviço com as páginas desse serviço por cidade (landings.js)
export default function CidadesDoServico({ base }) {
  const paginas = servicosCidade.filter((l) => l.path.startsWith(base));
  if (!paginas.length) return null;
  return (
    <nav aria-label="Atendimento por cidade" style={{ background: '#050505', borderTop: '1px solid #111', padding: '40px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '12px 28px', alignItems: 'baseline', fontFamily: "'DM Sans', sans-serif" }}>
        <span style={{ color: '#888', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase' }}>Atendimento por cidade:</span>
        {paginas.map((l) => (
          <a key={l.path} href={l.path} style={{ color: '#fff', fontSize: 16, textDecoration: 'underline', textUnderlineOffset: 4, textDecorationColor: '#e0040b' }}>
            {l.nomeCurto}
          </a>
        ))}
      </div>
    </nav>
  );
}
