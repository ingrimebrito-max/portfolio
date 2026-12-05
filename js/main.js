/*
  TRABALHOS — para editar, mexa só nesta lista.
  cover: imagem da capa (ou video + poster)
  gallery: imagens da página do projeto
    size: 'full' (largura toda), 'half' (metade), 'quarter' (um quarto)
    ar: proporção fixa opcional, ex. '3/4' — sem ela a imagem mostra o tamanho natural
*/
var WORKS = [
  { cat:'Advertising', client:'CAIXA Cartões', title:'azulzinha', page:'projetos/azulzinha/index.html',
    text:'Campanha de posicionamento da maquininha da CAIXA, com varejistas reais no centro das imagens. Internet, rádio e mídia exterior.',
    role:'Direção de arte · Direção de fotografia',
    ramp:['#071A44','#0B4FB3','#3C8CE8','#F28C28','#FFE3C2'], rampName:'Azul e laranja',
    cover:{ video:'video/azulzinha-capa.mp4', img:'img/azulzinha-capa-poster.jpg', bg:'#0B4FB3' },
    gallery:[
      { src:'img/azulzinha-kv.jpg', size:'full' },
      { src:'img/azulzinha-maquininha.jpg', size:'full' },
      { src:'img/azulzinha-restaurante.jpg', size:'half', ar:'16/9' },
      { src:'img/azulzinha-dia-das-maes.jpg', size:'half', ar:'16/9' },
      { src:'img/azulzinha-construcao.jpg', size:'quarter', ar:'431/584' },
      { src:'img/azulzinha-mercado.jpg', size:'quarter', ar:'431/584' },
      { src:'img/azulzinha-cena-restaurante.jpg', size:'quarter', ar:'431/584' },
      { src:'img/azulzinha-vestuario.jpg', size:'quarter', ar:'431/584' }
    ] },
  { cat:'Campanha de incentivo', client:'CAIXA', title:'Arriba Lotérica', page:'projetos/arriba/index.html',
    text:'Campanha de incentivo para os empresários lotéricos que mais aderiram às soluções de pagamento, com uma viagem a Punta Cana como prêmio.',
    role:'Direção de arte',
    ramp:['#061A3A','#0067B2','#29B6E6','#9FCB3A','#FEAE17'], rampName:'Azul-CAIXA, limão e tangerina',
    cover:{ video:'video/arriba.mp4', img:'img/arriba-capa.jpg', bg:'#0067B2' },
    gallery:[
      { video:'video/arriba.mp4', src:'img/arriba-capa.jpg', size:'full', ar:'16/9' },
      { src:'img/arriba-mala.jpg', size:'half', ar:'3/4' },
      { src:'img/arriba-capa-mala.jpg', size:'half', ar:'3/4' },
      { src:'img/arriba-textura.jpg', size:'full' },
      { src:'img/arriba-guia.jpg', size:'full' },
      { src:'img/arriba-camiseta.jpg', size:'half', ar:'1/1', contain:true, bg:'#FFFFFF' },
      { src:'img/arriba-etiqueta.png', size:'half', ar:'1/1', contain:true, bg:'#0067B2' }
    ] },
  { cat:'Ativação', client:'SINOG', title:'Movimento Julho Neon', page:'projetos/julho-neon/index.html', neon:true,
    text:'O mês da saúde bucal: caras-pintadas com as cores da bandeira pela saúde bucal. Mais de 40 operadoras, Cristo Redentor e Maracanã iluminados, Odontomóvel nas comunidades. Virou lei em 2026.',
    role:'Head de arte · Key visual, conceito e manifesto',
    ramp:['#5A0A24','#C8104F','#0C8A2E','#3EE04A','#FFE600'], rampName:'Bordô, verde e amarelo neon',
    cover:{ video:'video/neon-capa.mp4', img:'img/neon-capa-poster.jpg', bg:'#30302F', selo:'img/selo-lei.png' },
    gallery:[
      { src:'img/neon-kv-mulher.jpg', size:'full' },
      { src:'img/neon-kv-menina.jpg', size:'half', ar:'16/9' },
      { src:'img/neon-kv-menino.jpg', size:'half', ar:'16/9' },
      { src:'img/neon-maracana.jpg', size:'full' },
      { src:'img/neon-cristo.jpg', size:'half', ar:'1/1' },
      { src:'img/neon-kit.jpg', size:'half', ar:'1/1' },
      { src:'img/neon-vitrine.jpg', size:'full' },
      { src:'img/neon-odontomovel.jpg', size:'full' }
    ] },
  { cat:'Ambientação', client:'Odontoprev', title:'Ambientação da sede', page:'projetos/odontoprev/index.html',
    text:'A nova marca levada para o espaço físico: recepção, elevadores e áreas de convivência que conectam as pessoas ao novo momento da empresa.',
    role:'Direção de arte · Ativação, CI e Arquitetura',
    ramp:['#000A3A','#0B2A8C','#1E6BFF','#7FD3FF','#EAF8FF'], rampName:'Marinho ao neon',
    cover:{ img:'img/odontoprev-neon.gif', bg:'#000A3A' },
    gallery:[
      { src:'img/odontoprev-neon.gif', size:'full' },
      { src:'img/odontoprev-recepcao.jpg', size:'full' },
      { src:'img/odontoprev-lounge.jpg', size:'half', ar:'4/3' },
      { src:'img/odontoprev-copa.jpg', size:'half', ar:'4/3' },
      { src:'img/odontoprev-arquibancada.jpg', size:'full' },
      { src:'img/odontoprev-elevadores.jpg', size:'half', ar:'4/3' },
      { src:'img/odontoprev-convivencia.jpg', size:'half', ar:'4/3' }
    ] },
  { cat:'Branding', client:'Canteiro do Empreiteiro', title:'Canteiro do Empreiteiro', page:'projetos/canteiro/index.html',
    text:'Marca e manual para um app de locação de equipamentos de obra. O símbolo une o C e o E num caminho: a entrega mais rápida do Brasil.',
    role:'Identidade visual · Manual de marca',
    ramp:['#061131','#0B1A3A','#1D4BD0','#3FA2FF','#D6ECFF'], rampName:'Marinho ao azul-claro',
    cover:{ video:'video/canteiro-betoneira2.mp4', img:'img/canteiro-betoneira2-poster.jpg', bg:'#5E86C8', pos:'62% 50%' },
    gallery:[
      { src:'img/canteiro-logo.jpg', size:'full' },
      { video:'video/canteiro-betoneira.mp4', src:'img/canteiro-betoneira-poster.jpg', size:'half', ar:'16/9' },
      { video:'video/canteiro-betoneira2.mp4', src:'img/canteiro-betoneira2-poster.jpg', size:'half', ar:'16/9' },
      { src:'img/canteiro-versoes.jpg', size:'full' },
      { src:'img/canteiro-fachada.jpg', size:'third', ar:'2/3' },
      { video:'video/canteiro-rota.mp4', src:'img/canteiro-rota-poster.jpg', size:'third', ar:'2/3' },
      { src:'img/canteiro-capacete.jpg', size:'third', ar:'2/3' },
      { src:'img/canteiro-app.jpg', size:'full' },
      { src:'img/canteiro-texturas.jpg', size:'full' }
    ] },
  { cat:'Ilustração', client:'Brasil a Gosto', title:'Ipê-amarelo', page:'projetos/brasil-a-gosto/index.html',
    text:'Conceito visual do restaurante Brasil a Gosto, da chef Ana Luiza Trajano. Criei a ilustração digital do ipê-amarelo; dela nasceram os padrões, a fachada e as peças da casa.',
    role:'Ilustração: Ingrid Brito · Direção de arte: Regina Yuki',
    ramp:['#3A0508','#A80B1E','#E5591F','#F5C400','#FFF6CC'], rampName:'Vermelho ao amarelo-ipê',
    cover:{ img:'img/ipe-capa5.gif', bg:'#FFD800', pos:'center' },
    gallery:[
      { src:'img/ipe-ilustracao.jpg', size:'full' },
      { eyebrow:'Conceito visual · Restaurante', heading:'A árvore símbolo do Brasil é o ipê-amarelo',
        text:'O ipê-amarelo é considerado um dos símbolos da identidade brasileira. Sua floração acontece entre julho e setembro, tendo geralmente seu auge em agosto, período em que suas flores amarelas transformam a paisagem e remetem às cores da nossa bandeira.' },
      { src:'img/ipe-galhos.jpg', size:'half', ar:'4/5' },
      { src:'img/ipe-laranja.jpg', size:'half', ar:'4/5' },
      { eyebrow:'A ilustração', heading:'Ipê-amarelo',
        text:'Eu criei a ilustração digital da árvore ipê-amarelo, cheia de detalhes e flores. A partir dela, a diretora de arte Regina Yuki criou as peças gráficas do restaurante.' },
      { eyebrow:'A premissa', heading:'Um olhar para o Brasil',
        text:'O Brasil a Gosto, comandado pela chef Ana Luiza Trajano, percorreu o país adentro em busca da cultura e dos sabores regionais. Elaborou pratos tão rústicos quanto requintados, usando do pirarucu à tartaruga, do biju ao purê de mandioquinha. O conceito visual do restaurante foi criado a partir dessa premissa.' },
      { eyebrow:'Detalhes da ilustração', heading:'Tronco e flores',
        text:'O tronco em vermelho e as flores em amarelo, laranja e branco, desenhadas uma a uma.' },
      { src:'img/ipe-tronco.jpg', size:'half', ar:'9/8', cap:'Tronco' },
      { src:'img/ipe-flores-branco.jpg', size:'half', ar:'9/8', cap:'Flores sobre branco' },
      { eyebrow:'Padrões', heading:'Da árvore ao padrão',
        text:'A ilustração virou superfície: fundos laranja, vinho e vermelho para as peças do restaurante.' },
      { src:'img/ipe-padrao.jpg', size:'third', ar:'3/2', cap:'Padrão laranja' },
      { src:'img/ipe-arvore-vinho.jpg', size:'third', ar:'3/2', cap:'Árvore sobre vinho' },
      { src:'img/ipe-padrao-vermelho.jpg', size:'third', ar:'3/2', cap:'Padrão vermelho' },
      { eyebrow:'Fachada', heading:'A árvore na fachada',
        text:'A ilustração aplicada na parede do pátio do restaurante, com as flores em relevo dourado.' },
      { src:'img/ipe-fachada.jpg', size:'full', ar:'16/9', pos:'center 35%', cap:'Fachada · a árvore aplicada na parede do pátio' },
      { eyebrow:'Aplicações', heading:'Por todo o restaurante',
        text:'Ao todo, foram criadas desde fachadas, marmitas e porta-copos até detalhes em aventais, botons e caixinhas de fósforo.' },
      { src:'img/ipe-marmitas.jpg', size:'third', ar:'4/3', cap:'Marmitas' },
      { src:'img/ipe-porta-copos.jpg', size:'third', ar:'4/3', cap:'Porta-copos' },
      { src:'img/ipe-aventais.jpg', size:'third', ar:'4/3', pos:'center 40%', cap:'Aventais' },
      { src:'img/ipe-botons.jpg', size:'half', ar:'4/3', cap:'Botons' },
      { src:'img/ipe-fosforos.jpg', size:'half', ar:'4/3', cap:'Caixinhas de fósforo' },
      { eyebrow:'Cardápio e carta', heading:'As sementes pelo espaço',
        text:'As sementes foram espalhadas por todo o espaço, ressaltando a beleza e os sabores brasileiros.' },
      { src:'img/ipe-cardapio.jpg', size:'full', cap:'Cardápio e carta' },
      { eyebrow:'Ficha técnica', heading:'Créditos',
        text:'Projeto de conceito visual para o restaurante Brasil a Gosto, em São Paulo.',
        credits:[['Cliente','Brasil a Gosto'],['Chef','Ana Luiza Trajano'],['Ilustração','Ingrid Brito'],['Direção de arte','Regina Yuki']] }
    ] }
];


var grad = function(c){ return 'linear-gradient(90deg,' + c.join(',') + ')'; };
var idx = 0;
var $ = function(id){ return document.getElementById(id); };
// Quem pediu "reduzir movimento" no sistema não vê as animações pesadas
var REDUZ = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

// Imagem com WebP (tamanhos responsivos) e o JPG/PNG/GIF original como reserva.
// A lista de tamanhos vem de js/imagens.js (gerado na otimização).
function picture(src, alt, lazy, sizes){
  var i = document.createElement('img');
  i.src = src; i.alt = alt || ''; i.decoding = 'async';
  if (lazy) i.loading = 'lazy';
  var w = window.IMG && window.IMG[src];
  if (!w) return i;
  var base = src.replace(/\.[a-z]+$/i, '');
  var p = document.createElement('picture');
  var s = document.createElement('source');
  s.type = 'image/webp';
  s.srcset = w.map(function(n, k){ return (k === w.length - 1 ? base + '.webp' : base + '-' + n + '.webp') + ' ' + n + 'w'; }).join(', ');
  s.sizes = sizes || '100vw';
  p.append(s, i);
  return p;
}

// Mídia: vídeo quando houver (se o arquivo não existir, fica a imagem)
var COVER_SIZES = '(max-width: 760px) 100vw, 66vw';
function media(item, lazy){
  var src = item.src || item.img;
  if (item.video){
    var v = document.createElement('video');
    // sem som + loop: o navegador deixa tocar sozinho
    v.muted = true; v.defaultMuted = true;
    v.setAttribute('muted',''); v.setAttribute('loop',''); v.setAttribute('playsinline','');
    v.loop = true; v.playsInline = true;
    v.preload = lazy ? 'none' : 'metadata';
    if (!lazy && !REDUZ){ v.setAttribute('autoplay',''); v.autoplay = true; }
    v.poster = src;
    v.src = item.video;
    var tryPlay = function(){ if (REDUZ || !v.closest('.atual')) return; var p = v.play(); if (p && p.catch) p.catch(function(){}); };
    v.addEventListener('loadeddata', tryPlay);
    v.addEventListener('canplay', tryPlay);
    v.addEventListener('ended', function(){ v.currentTime = 0; tryPlay(); });
    setTimeout(tryPlay, 0);
    v.addEventListener('error', function(){
      v.replaceWith(picture(src, '', false, COVER_SIZES));
    });
    return v;
  }
  return picture(src, '', lazy, COVER_SIZES);
}

// Lista de áreas
WORKS.forEach(function(w, i){
  var li = document.createElement('li');
  var b = document.createElement('button');
  b.className = 'cat';
  var m = document.createElement('span'); m.className = 'mark';
  var t = document.createElement('span'); t.textContent = w.cat;
  b.append(m, t);
  b.addEventListener('click', function(){ show(i); });
  li.appendChild(b);
  $('cats').appendChild(li);
});

function show(i){
  idx = (i + WORKS.length) % WORKS.length;
  var w = WORKS[idx];
  document.querySelectorAll('.cat').forEach(function(b, j){ b.setAttribute('aria-current', j === idx ? 'true' : 'false'); });
  var cn = $('contador'); if (cn) cn.innerHTML = String(idx+1).padStart(2,'0') + ' <i>/</i> ' + String(WORKS.length).padStart(2,'0');
  var nm = $('slide-nome'); if (nm) nm.textContent = w.cat;
  var pg = $('progresso'); if (pg) pg.style.width = ((idx + 1) / WORKS.length * 100) + '%';
  var tr = $('trilho'); tr.style.transform = 'translateX(' + (-idx * 100) + '%)';
  tr.querySelectorAll('.card').forEach(function(cd, j){
    cd.classList.toggle('atual', j === idx);
    // slides fora da tela não recebem foco do teclado nem são lidos
    if (j === idx){ cd.removeAttribute('inert'); cd.removeAttribute('aria-hidden'); } else { cd.setAttribute('inert',''); cd.setAttribute('aria-hidden','true'); }
    var v = cd.querySelector('video'); if (v){ if (j === idx && !REDUZ){ var p = v.play(); if (p && p.catch) p.catch(function(){}); } else v.pause(); }
  });
}

var nextIdx = 0;
function openCase(i){ renderCase(WORKS[i], (i + 1) % WORKS.length); }
function renderCase(w, nxt){
  nextIdx = nxt;
  $('c-next-name').textContent = 'Próximo: ' + WORKS[nxt].title;
  var f = $('frame');
  f.style.height = '100vh';
  f.src = w.page;
  go('projeto');
}
// a altura do quadro acompanha a página do projeto
function fitFrame(){
  var f = $('frame');
  try {
    var d = f.contentDocument;
    if (d && d.body){
      var h = Math.max(d.documentElement.scrollHeight, d.body.scrollHeight);
      if (h > 200) f.style.height = h + 'px';
    }
  } catch(e){}
}
$('frame').addEventListener('load', function(){
  fitFrame();
  var n = 0, t = setInterval(function(){ fitFrame(); if (++n > 20) clearInterval(t); }, 500);
  try { new ResizeObserver(fitFrame).observe($('frame').contentDocument.body); } catch(e){}
});
window.addEventListener('resize', fitFrame);

$('prev').addEventListener('click', function(){ show(idx - 1); });
$('next').addEventListener('click', function(){ show(idx + 1); });
// Teclado: setas ← → trocam de trabalho dentro do carrossel; ↑ ↓ andam na lista de áreas
$('trabalhos').addEventListener('keydown', function(e){
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  var naLista = e.target.classList && e.target.classList.contains('cat');
  var noCarrossel = e.target.closest && e.target.closest('.visual-col');
  var d = 0;
  if (noCarrossel && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) d = e.key === 'ArrowLeft' ? -1 : 1;
  if (naLista && (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight')) d = (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 1;
  if (!d) return;
  e.preventDefault();
  show(idx + d);
  if (naLista) document.querySelectorAll('.cat')[idx].focus();
  else if (e.target.classList.contains('cover') || e.target.classList.contains('btn-corner')) { var c = document.querySelectorAll('.card')[idx].querySelector('.cover'); if (c) c.focus(); }
});
WORKS.forEach(function(w, j){
  var cd = document.createElement('div'); cd.className = 'card'; cd.style.background = w.cover.bg || '#F0F0F0';
  var cv = document.createElement('button'); cv.className = 'cover'; cv.setAttribute('aria-label', 'Ver projeto ' + w.title);
  var el = media(w.cover, j > 0); if (w.cover.pos) (el.querySelector ? (el.querySelector('img') || el) : el).style.objectPosition = w.cover.pos; cv.appendChild(el);
  cv.addEventListener('click', function(){ if (j === idx) openCase(j); else show(j); });
  var bt = document.createElement('button'); bt.className = 'btn btn-corner';
  bt.innerHTML = 'Ver projeto <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5l7-7M6 4.5h5.5V10"/></svg>';
  bt.addEventListener('click', function(){ openCase(j); });
  cd.append(cv, bt);
  cd.setAttribute('role', 'group'); cd.setAttribute('aria-roledescription', 'slide'); cd.setAttribute('aria-label', (j + 1) + ' de ' + WORKS.length + ': ' + w.title);
  if (w.cover.selo){ var sl = picture(w.cover.selo, 'Selo Julho Neon: agora é lei', j > 0, '140px'); (sl.querySelector('img') || sl).className = 'selo'; cd.appendChild(sl); }
  $('trilho').appendChild(cd);
});
$('back').addEventListener('click', function(){ go('trabalhos'); });
$('c-next').addEventListener('click', function(){ show(nextIdx); openCase(nextIdx); });

function setTab(name){
  document.querySelectorAll('.tab').forEach(function(t){
    var key = t.id === 'tab-neon' ? 'neon' : t.dataset.go;
    if (key === name) t.setAttribute('aria-current','page'); else t.removeAttribute('aria-current');
  });
}

function go(view){
  if (view === 'portfolio') view = 'trabalhos';
  ['trabalhos','projeto','sobre','contato'].forEach(function(v){ $(v).hidden = v !== view; });
  setTab(view === 'projeto' ? 'trabalhos' : view);
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-go]').forEach(function(el){
  el.addEventListener('click', function(){ go(el.dataset.go); });
});

(function(){
  var box = $('intro-fotos'), imgs = box ? box.querySelectorAll('img') : [], i = 0, on = false, timer = null;
  var am = $('intro-amarelo');
  function pinga(){ var d = document.querySelector('.idot.i1'); if (!d) return; d.style.animation = 'none'; void d.offsetWidth; d.style.animation = 'idrop 1.6s both'; document.querySelectorAll('.intro-l .arc').forEach(function(a){ a.style.animation = 'none'; void a.offsetWidth; a.style.animation = 'arcIn 1.5s .4s cubic-bezier(.3,.1,.3,1) both'; }); }
  function cycle(){
    if ($('intro').hidden) return;
    am.classList.add('abre'); box.parentNode.classList.add('aberta'); box.classList.add('on');
    var L = box.parentNode; clearInterval(window.__pisca); L.classList.remove('volta'); window.__pisca = setTimeout(function(){ L.classList.add('escuro'); window.__pisca = setTimeout(function(){ L.classList.add('volta'); L.classList.remove('escuro'); }, 3000); }, 4500);
    timer = setTimeout(function(){
      clearInterval(window.__pisca); clearTimeout(window.__pisca); box.parentNode.classList.remove('escuro','volta');
      am.classList.remove('abre'); box.parentNode.classList.remove('aberta');
      timer = setTimeout(function(){ box.classList.remove('on'); pinga(); timer = setTimeout(cycle, 3200); }, 900);
    }, 15000);
  }
  function start(){ if (!box || REDUZ) return; stop(); timer = setTimeout(cycle, 3600); }
  function stop(){ if (!box) return; clearTimeout(timer); clearInterval(window.__pisca); clearTimeout(window.__pisca); box.parentNode.classList.remove('escuro','volta'); am.classList.remove('abre'); box.parentNode.classList.remove('aberta'); box.classList.remove('on'); }
  window.__introStart = start; window.__introStop = stop;
  start();
})();
(function(){
  var chips = document.querySelectorAll('.chip'), n = 0;
  chips.forEach(function(c){ c.querySelector('img').classList.add('on'); });
  setTimeout(function(){ var it = $('intro'); if (it) it.classList.add('vivo'); }, 1300);
  if (!chips.length) return;
  setInterval(function(){
    n++;
    chips.forEach(function(c, k){
      if ((n + k) % 2) return;
      var im = c.querySelectorAll('img'), cur = c.querySelector('img.on'), idx = Array.prototype.indexOf.call(im, cur);
      cur.classList.remove('on'); im[(idx + 1) % im.length].classList.add('on');
    });
  }, 700);
})();
(function(){
  var P = $('parede'); if (!P) return;
  // usa WebP quando o navegador aceita (quase todos); senão, o JPG
  var ext = (function(){ try { return document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') === 0; } catch(e){ return false; } })() || /Version\/(1[4-9]|[2-9]\d).*Safari/.test(navigator.userAgent) ? '.webp' : '.jpg';
  var lista = ['00','f1','13','n1','09','21b','f2','n2','20','27','n3','23','16','n4','18','19','n5','01'].map(function(f){ return 'img/intro/m/' + f + (f === '20' ? '.jpg' : ext); }); // a 20 fica menor em JPG
  var cels = [], vis = [], prox = 0, t = null;
  for (var k = 0; k < 6; k++){
    var c = document.createElement('div'); c.className = 'cel';
    var im = document.createElement('img'); im.alt = ''; im.className = 'on';
    im.onerror = function(){ if (/\.webp$/.test(this.src)) this.src = this.src.replace(/\.webp$/, '.jpg'); };
    im.src = lista[k];
    c.appendChild(im); P.appendChild(c); cels.push(c); vis.push(k);
  }
  prox = 6;
  function vivas(){ return window.innerWidth <= 700 ? 4 : 6; }
  function troca(){
    var n = vivas(), k = Math.floor(Math.random() * n), c = cels[k];
    var usadas = vis.slice(0, n), idx = prox % lista.length, tent = 0;
    function flor(i){ return /\/f\d\.jpg$/.test(lista[i]); }
    var temFlor = usadas.some(function(u, j){ return j !== k && flor(u); });
    while ((usadas.indexOf(idx) > -1 || (temFlor && flor(idx))) && tent < lista.length){ idx = (idx + 1) % lista.length; tent++; }
    prox = idx + 1; vis[k] = idx;
    var velha = c.querySelector('img.on'), nova = new Image();
    nova.alt = '';
    nova.onerror = function(){ if (/\.webp$/.test(nova.src)) nova.src = nova.src.replace(/\.webp$/, '.jpg'); };
    nova.onload = function(){
      c.appendChild(nova); void nova.offsetWidth;
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ nova.classList.add('on'); if (velha){ velha.classList.remove('on'); velha.classList.add('sai'); setTimeout(function(){ velha.remove(); }, 1300); } }); });
    };
    nova.src = lista[idx];
  }
  if (REDUZ) return; // sem troca de fotos para quem reduziu o movimento
  (function loop(){ if (!$('intro').hidden) troca(); t = setTimeout(loop, 1100); })();
})();
(function(){
  var f = $('form-contato'); if (!f) return;
  function dados(){
    var foco = Array.prototype.map.call(f.querySelectorAll('input[name=foco]:checked'), function(x){ return x.value; }).join(', ');
    return { nome: f.nome.value.trim(), email: f.email.value.trim(), msg: f.msg.value.trim(), foco: foco };
  }
  function ok(d){
    var av = $('f-aviso');
    if (!d.nome || !d.msg){ av.textContent = 'Preencha o nome e a mensagem.'; return false; }
    // e-mail é opcional: só confere o formato se a pessoa preencher
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){ av.textContent = 'Confira o e-mail.'; return false; }
    av.textContent = ''; return true;
  }
  function texto(d){ return 'Nome: ' + d.nome + (d.email ? '\nE-mail: ' + d.email : '') + (d.foco ? '\nFoco: ' + d.foco : '') + '\n\n' + d.msg; }
  /*
    FORMULÁRIO — hoje o botão "Enviar por e-mail" abre o programa de e-mail
    da pessoa já preenchido (mailto). Para receber as mensagens direto,
    sem depender do e-mail de quem escreve, dá para usar o Formspree (grátis):
      1. Crie uma conta em https://formspree.io e um formulário novo;
         ele vai te dar um endereço tipo https://formspree.io/f/abcdwxyz
      2. No index.html, troque  <form class="form" id="form-contato" novalidate>
         por  <form class="form" id="form-contato" action="https://formspree.io/f/abcdwxyz" method="POST" novalidate>
      3. Aqui embaixo, troque a linha  location.href = 'mailto:...'  por:
           fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
             .then(function(r){ $('f-aviso').textContent = r.ok ? 'Mensagem enviada. Obrigada!' : 'Não foi possível enviar. Tente pelo WhatsApp.'; if (r.ok) f.reset(); });
    O botão do WhatsApp continua igual.
  */
  f.addEventListener('submit', function(e){
    e.preventDefault(); var d = dados(); if (!ok(d)) return;
    location.href = 'mailto:ingrimebrito@gmail.com?subject=' + encodeURIComponent('Contato pelo site — ' + d.nome) + '&body=' + encodeURIComponent(texto(d));
  });
  $('f-zap').addEventListener('click', function(){
    var d = dados(); if (!ok(d)) return;
    window.open('https://wa.me/5511979960231?text=' + encodeURIComponent('Olá, Ingrid!\n\n' + texto(d)), '_blank', 'noopener');
  });
})();
function fechaIntro(view){
  go(view);
  var i = $('intro'); i.classList.add('out');
  document.body.classList.remove('intro-open');
  $('pagina').removeAttribute('inert');
  setTimeout(function(){ i.hidden = true; i.classList.remove('out'); window.__introStop(); }, REDUZ ? 0 : 700);
}
document.querySelectorAll('[data-intro]').forEach(function(b){
  b.addEventListener('click', function(){ fechaIntro(b.dataset.intro); var t = document.querySelector('[data-go="' + b.dataset.intro + '"]'); if (t) t.focus({ preventScroll: true }); });
});
// Esc na abertura vai direto para o portfólio
document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !$('intro').hidden) fechaIntro('trabalhos'); });
$('brand').addEventListener('click', function(){
  var i = $('intro'); i.classList.remove('out'); i.hidden = false; window.__introStart();
  document.body.classList.add('intro-open');
  $('pagina').setAttribute('inert', '');
  var b = i.querySelector('[data-intro]'); if (b) b.focus();
});

show(0);

// Link direto: index.html#portfolio, #sobre ou #contato pula a abertura
function abrePorHash(){
  var h = location.hash.replace('#', '');
  if (['portfolio','trabalhos','sobre','contato'].indexOf(h) > -1){
    var i = $('intro'); i.hidden = true; window.__introStop();
    document.body.classList.remove('intro-open'); $('pagina').removeAttribute('inert');
    go(h);
  }
}
abrePorHash();
window.addEventListener('hashchange', abrePorHash);
(function(){
var w=document.getElementById('logo-wrap'); if(!w) return;
function play(){ w.classList.remove('play'); void w.offsetWidth; w.classList.add('play'); }
play();
w.parentNode.addEventListener('mouseenter', play);
})();

(function(){
  var g = document.querySelector('#contato .grid'); if (!g) return;
  var fio = g.querySelectorAll('.fio'), itens = g.querySelectorAll(':scope > div'), atual = itens[0];
  function move(el){ if (!el || !el.offsetWidth) return; fio.forEach(function(f){ f.style.left = el.offsetLeft + 'px'; f.style.width = el.offsetWidth + 'px'; }); }
  itens.forEach(function(el){
    ['mouseenter','focusin'].forEach(function(ev){ el.addEventListener(ev, function(){ move(el); }); });
    el.addEventListener('click', function(){ atual = el; move(el); });
  });
  g.addEventListener('mouseleave', function(){ move(atual); });
  window.addEventListener('resize', function(){ move(atual); });
  new MutationObserver(function(){ requestAnimationFrame(function(){ move(atual); }); }).observe(document.getElementById('contato'), {attributes:true, attributeFilter:['hidden']});
  move(atual);
})();
