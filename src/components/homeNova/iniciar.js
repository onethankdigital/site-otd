// Interações da home (gerado a partir da prévia aprovada em 24/11/2026).
// Devolve uma função de limpeza: relógios, observadores e eventos param quando o visitante sai da página.
export default function iniciarHome(acoes = {}) {
  const _timers = [], _ouvintes = [], _obs = [];
  const _si = (f, ms) => { const id = setInterval(f, ms); _timers.push(id); return id; };
  const _on = (alvo, ev, f) => { alvo.addEventListener(ev, f, ev === 'click' ? undefined : { passive: true }); _ouvintes.push([alvo, ev, f]); };
  const _io = (o) => { _obs.push(o); return o; };


(function(){
  var stops=[].slice.call(document.querySelectorAll('.stop')),fio=document.getElementById('fio'),lista=document.getElementById('paradas');
  var atual=0,timer=null,movimento=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ir(i){
    atual=i;
    stops.forEach(function(s,k){s.setAttribute('aria-current',k===i?'true':'false');s.classList.toggle('feito',k<i)});
    var no=stops[i].querySelector('.no'),l=lista.getBoundingClientRect(),n=no.getBoundingClientRect();
    fio.style.height=Math.max(0,n.top-l.top+n.height/2-30)+'px';
  }
  function auto(){if(!movimento)return;clearInterval(timer);timer=_si(function(){ir((atual+1)%stops.length)},4200)}
  stops.forEach(function(s,k){s.addEventListener('click',function(){ir(k);auto()})});
  function relogio(){var d=new Date(),f=function(x){return String(x).padStart(2,'0')};document.getElementById('hh').textContent=f(d.getHours())+':'+f(d.getMinutes())}
  relogio();_si(relogio,15000);
  ir(0);auto();
  _on(window,'resize',function(){ir(atual)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ir(atual)});
})();

  // fundo do topo acompanha o mouse de leve (só com mouse e sem "reduzir movimento"), como na home anterior
  const bg = document.querySelector('.homepg .hero-bg');
  if (bg && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    bg.style.transition = 'transform 1.5s cubic-bezier(.22,.61,.36,1)';
    _on(window, 'mousemove', (e) => {
      const x = (e.clientX / innerWidth - 0.5) * 40, y = (e.clientY / innerHeight - 0.5) * 40;
      bg.style.transform = `translate3d(${-x * 0.2}px, ${-y * 0.2}px, 0)`;
    });
  }
  // botões que abrem as janelas do site (diagnóstico, pilares, história)
  const raiz = document.querySelector('.homepg');
  _on(raiz, 'click', (e) => {
    // medição (Tag Manager): qual serviço foi clicado e de qual bloco; WhatsApp usa o mesmo evento do botão flutuante
    const s = e.target.closest('[data-servico]');
    const w = e.target.closest('[data-wa]');
    if (s || w) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(s
        ? { event: 'click_servico', servico: s.dataset.servico, bloco: s.dataset.bloco, page_path: location.pathname }
        : { event: 'click_whatsapp', local: w.dataset.wa, page_path: location.pathname });
    }
    const a = e.target.closest('[data-acao]');
    if (!a || !acoes[a.dataset.acao]) return;
    e.preventDefault();
    acoes[a.dataset.acao]();
  });

  return () => { _timers.forEach(clearInterval); _obs.forEach((o) => o.disconnect()); _ouvintes.forEach(([a, e, f]) => a.removeEventListener(e, f)); };
}
