(() => {
  const C = window.CONFIG || {};
  const todos = s => document.querySelectorAll(s);
  const parado = matchMedia('(prefers-reduced-motion: reduce)');
  const valido = u => typeof u === 'string' && /^https:\/\//.test(u.trim()) ? u.trim() : '';

  // Links de assets/config.js
  const loja = valido(C.LOJA), convite = valido(C.CONVITE), insta = valido(C.INSTAGRAM);
  const liga = (seletor, url) => todos(seletor).forEach(a => { a.href = url; a.hidden = false; });
  if (loja) {
    todos('[data-loja]').forEach(a => {
      a.href = loja; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = 'Baixar na Play Store';
      a.removeAttribute('aria-disabled');
      a.className = 'btn btn-principal';
      a.parentElement.prepend(a);
    });
    todos('[data-compartilhar]').forEach(a => { a.className = 'btn btn-linha'; });
    todos('[data-sem-loja]').forEach(e => { e.hidden = true; });
    todos('[data-com-loja]').forEach(e => { e.hidden = false; });
    todos('.capa .nota').forEach(e => { e.textContent = 'App para Android.'; });
    todos('meta[name=description]').forEach(m => { m.content = m.content.replace('em breve na Play Store', 'na Play Store'); });
  }
  if (convite) liga('[data-convite]', convite);
  if (insta) liga('[data-instagram]', insta);

  // Mandar para um amigo: usa o compartilhamento do aparelho; sem ele, o link do WhatsApp.
  todos('[data-compartilhar]').forEach(a => a.addEventListener('click', async e => {
    if (!navigator.share) return;
    e.preventDefault();
    try {
      await navigator.share({ title: 'Paixão.Clássicos', text: 'Olha esse app para quem tem carro clássico:', url: loja || 'https://paixaoclassicos.com.br/' });
    } catch (erro) {
      if (erro.name !== 'AbortError') location.href = a.href;
    }
  }));

  // Menu no celular
  const botao = document.querySelector('.menu-botao'), menu = document.getElementById('menu');
  const abre = sim => { menu.classList.toggle('aberto', sim); botao.setAttribute('aria-expanded', String(sim)); };
  botao.addEventListener('click', () => abre(!menu.classList.contains('aberto')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) abre(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { abre(false); botao.focus(); } });

  // Vídeo: toca sozinho só com movimento liberado e sem economia de dados nem rede 2G; para fora da tela.
  const video = document.querySelector('video'), ctl = document.querySelector('[data-video]');
  const rede = navigator.connection;
  const poupar = rede?.saveData || /2g$/.test(rede?.effectiveType || '') || matchMedia('(prefers-reduced-data: reduce)').matches;
  let quer = !parado.matches && !poupar, visivel = false;
  const rotulo = () => { ctl.textContent = video.paused ? 'Tocar vídeo' : 'Pausar vídeo'; };
  const aplica = () => { if (quer && visivel) video.play().catch(rotulo); else video.pause(); };
  ctl.hidden = false;
  ctl.addEventListener('click', () => { quer = video.paused; visivel = true; aplica(); });
  video.addEventListener('play', rotulo);
  video.addEventListener('pause', rotulo);
  new IntersectionObserver(([x]) => { visivel = x.isIntersecting; aplica(); }, { threshold: .25 }).observe(video);
  parado.addEventListener('change', () => { quer = !parado.matches && !poupar; aplica(); });

  // Setas da galeria de jogos
  const galeria = document.querySelector('.galeria'), setas = document.querySelector('.setas');
  setas.hidden = false;
  setas.addEventListener('click', e => {
    const b = e.target.closest('[data-seta]');
    if (b) galeria.scrollBy({ left: b.dataset.seta * (galeria.firstElementChild.offsetWidth + 18), behavior: parado.matches ? 'auto' : 'smooth' });
  });
})();
