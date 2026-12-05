/* Comum às páginas de projeto */
(function(){
  var REDUZ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // 1. Aberta direto (fora do portfólio)? Mostra o link de volta.
  var noPortfolio = false;
  try { noPortfolio = window.self !== window.top && !!window.parent.document.getElementById('frame'); } catch(e){}
  if (!noPortfolio){
    var a = document.createElement('a');
    a.className = 'volta-portfolio';
    a.href = '../../index.html#portfolio';
    a.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 9H4M8 5L4 9l4 4"/></svg>Voltar ao portfólio';
    document.body.insertBefore(a, document.body.firstChild);
  }

  // 2. Vídeos abaixo da dobra: só carregam e tocam quando aparecem na tela.
  //    Com "reduzir movimento" ligado, ficam parados (com controles para dar play).
  var vids = Array.prototype.slice.call(document.querySelectorAll('video[data-autoplay]'));
  function toca(v){ v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function(){}); }
  if (REDUZ){
    document.querySelectorAll('video').forEach(function(v){ v.pause(); v.removeAttribute('autoplay'); v.controls = true; });
    return;
  }
  if (!('IntersectionObserver' in window)){ vids.forEach(toca); return; }
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) toca(e.target); else e.target.pause(); });
  }, { rootMargin: '300px 0px' });
  vids.forEach(function(v){ io.observe(v); });
})();
