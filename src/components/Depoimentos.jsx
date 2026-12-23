import React from 'react';

// Avaliações reais do Perfil da OTD no Google, copiadas sem alterar o texto. Publicadas com autorização das três pessoas (23/12/2026).
const DEPOIMENTOS = [
  {
    texto: 'Pessoa espetacular, sabe o que faz. Profissional, entrega o trabalho além do que foi solicitado. Show.',
    nome: 'Contábil Resta',
    sobre: 'Escritório de contabilidade',
  },
  {
    texto: 'Excelente profissional. Refez todo o site da minha empresa em poucos dias. Ágil, comunicativo e com ótimos insights.',
    nome: 'Ana Paula Afonso',
    sobre: 'Empresária',
  },
  {
    texto: 'Estou mais do que satisfeita com o trabalho. Fui surpreendida com o trabalho incrível a dedicação e o comprometimento algo absurdo. Muito obrigado o trabalho superou as minhas expectativas. Podem confiar eu RECOMENDO!!',
    nome: 'Silvia Cristina Salles',
    sobre: 'Terapeuta',
  },
];

export default function Depoimentos() {
  return (
    <section className="otd-dep" aria-labelledby="otd-dep-h">
      <div className="otd-dep-wrap">
        <p className="otd-rotulo">Avaliações no Google</p>
        <h2 className="otd-dep-h" id="otd-dep-h">Quem já tem <span>a estrutura</span></h2>
        <p className="otd-dep-nota"><span aria-hidden="true">★★★★★</span> 5,0 no Google · 16 avaliações</p>
        <ul className="otd-dep-lista">
          {DEPOIMENTOS.map((d) => (
            <li key={d.nome}>
              <figure>
                <span className="otd-dep-estrelas" role="img" aria-label="5 de 5 estrelas">★★★★★</span>
                <blockquote>“{d.texto}”</blockquote>
                <figcaption><strong>{d.nome}</strong>{d.sobre}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a className="otd-dep-link" href="https://www.google.com/maps?cid=2326291537990484464" target="_blank" rel="noopener">Ver todas as avaliações no Google →</a>
      </div>
    </section>
  );
}
