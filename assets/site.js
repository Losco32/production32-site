// NAV scroll
const navEl=document.getElementById('nav');
if(navEl){addEventListener('scroll',()=>navEl.classList.toggle('sc',scrollY>50),{passive:true});}

// Mobile menu
const navLinks=document.getElementById('navLinks'),navToggle=document.getElementById('navToggle');
if(navToggle&&navLinks){
  navToggle.addEventListener('click',()=>{const o=navLinks.classList.toggle('open');navToggle.textContent=o?'Chiudi':'Menu';navEl&&navEl.classList.toggle('menu-open',o);if(!o)navLinks.querySelectorAll('.open-sub').forEach(d=>d.classList.remove('open-sub'))});
  // Su mobile "Servizi" apre il sottomenu e non deve chiudere il menu: tutte le altre voci lo chiudono
  navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(a.parentElement.classList.contains('nav-drop')&&matchMedia('(max-width:820px)').matches)return;navLinks.classList.remove('open');navToggle.textContent='Menu';navEl&&navEl.classList.remove('menu-open')}));
}

// Dropdown Servizi — toggle su mobile, hover su desktop (gestito da CSS)
document.querySelectorAll('.nav-drop > a').forEach(a=>{
  a.addEventListener('click',e=>{
    if(matchMedia('(max-width:820px)').matches){
      e.preventDefault();
      a.parentElement.classList.toggle('open-sub');
    }
  });
});

// Reveal on scroll
// Sopra la piega (e tutto ciò che sta già sopra la posizione di scorrimento) compare subito, senza effetto.
// Il resto compare quando entra nella finestra. Gli elementi saltati con uno scorrimento veloce
// (mai stati in vista, quindi non segnalati dall'osservatore) vengono mostrati dal controllo allo scroll.
const showRv=r=>{r.classList.add('vis');io.unobserve(r)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)showRv(e.target)}),{threshold:.01,rootMargin:'0px 0px -8% 0px'});
let rvTodo=[];
document.querySelectorAll('.rv').forEach(r=>{
  if(r.getBoundingClientRect().top<innerHeight){r.classList.add('rv-now','vis')}else{rvTodo.push(r);io.observe(r)}
});
let rvTick=false;
addEventListener('scroll',()=>{
  if(rvTick||!rvTodo.length)return;rvTick=true;
  requestAnimationFrame(()=>{rvTick=false;rvTodo=rvTodo.filter(r=>{if(r.classList.contains('vis'))return false;if(r.getBoundingClientRect().bottom<0){showRv(r);return false}return true})});
},{passive:true});

// Page transition — fade breve in uscita verso link interni
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest('a[href]');
    if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
    let url;try{url=new URL(a.href,location.href)}catch(err){return}
    if(url.origin!==location.origin)return;
    if(url.pathname===location.pathname&&url.search===location.search)return;
    e.preventDefault();
    document.body.classList.add('pg-out');
    setTimeout(()=>{location.href=a.href},150);
  });
}
// Ritorno dalla cache del browser (tasto Indietro): la pagina non deve restare sfumata a opacità 0
addEventListener('pageshow',()=>document.body.classList.remove('pg-out'));
