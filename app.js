(function(){
  var nag=document.getElementById('nag'),burger=document.getElementById('burger'),menu=document.getElementById('menu');
  function przew(){nag.classList.toggle('przew',window.scrollY>40)}
  przew();window.addEventListener('scroll',przew,{passive:true});
  function zamknij(){menu.classList.remove('otw');nag.classList.remove('menu-otw');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Otwórz menu')}
  burger.addEventListener('click',function(){
    var o=!menu.classList.contains('otw');
    menu.classList.toggle('otw',o);nag.classList.toggle('menu-otw',o);
    burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu');
  });
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',zamknij)});

  // aktywna pozycja menu
  var linki=[].slice.call(menu.querySelectorAll('a[href^="#"]'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(w){w.forEach(function(e){if(e.isIntersecting){linki.forEach(function(l){l.classList.toggle('akt',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    linki.forEach(function(l){var s=document.querySelector(l.getAttribute('href'));if(s)io.observe(s)});
  }

  // karty: przeciąganie myszą i strzałki
  var k=document.querySelector('[data-przewijane]');
  if(k){
    var down=false,sx=0,sl=0,ruch=false;
    k.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;ruch=false;sx=e.clientX;sl=k.scrollLeft;k.style.scrollSnapType='none'});
    window.addEventListener('pointermove',function(e){if(!down)return;var d=e.clientX-sx;if(Math.abs(d)>4)ruch=true;k.scrollLeft=sl-d});
    window.addEventListener('pointerup',function(){if(!down)return;down=false;k.style.scrollSnapType=''});
    k.addEventListener('click',function(e){if(ruch){e.preventDefault();e.stopPropagation()}},true);
    k.addEventListener('dragstart',function(e){e.preventDefault()});
    document.querySelectorAll('.strz').forEach(function(b){b.addEventListener('click',function(){
      var karta=k.querySelector('.karta');k.scrollBy({left:(karta.offsetWidth+16)*+b.dataset.kier,behavior:'smooth'})})});
  }

  // mapa Google dopiero przy przewinięciu albo po kliknięciu
  var mb=document.getElementById('mapa-btn'),mapaJest=false;
  function pokazMape(){
    if(mapaJest)return;mapaJest=true;
    var f=document.createElement('iframe');
    f.src='https://www.google.com/maps?q='+encodeURIComponent('Bohaterów Westerplatte 14, 65-034 Zielona Góra')+'&output=embed';
    f.title='Mapa dojazdu: ul. Bohaterów Westerplatte 14, Zielona Góra';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';
    var m=document.getElementById('mapa');m.innerHTML='';m.appendChild(f);
  }
  if(mb){mb.addEventListener('click',pokazMape);
    if('IntersectionObserver' in window){var mo=new IntersectionObserver(function(w){if(w[0].isIntersecting){pokazMape();mo.disconnect()}},{rootMargin:'300px'});mo.observe(document.getElementById('mapa'))}}
  var r=document.getElementById('rok');if(r)r.textContent=new Date().getFullYear();
})();
