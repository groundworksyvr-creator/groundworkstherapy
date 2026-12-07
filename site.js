/* Groundworks Therapy shared scripts. Plain JavaScript, no libraries. */

/* ---------- Analytics (Google Tag Manager) ----------
   Loads Groundworks Therapy's Tag Manager container. GA4 and Google Ads tags are set up
   inside Tag Manager (tagmanager.google.com), not here. Set GTM_ID to '' to turn tracking off. */
var GTM_ID = 'GTM-WSZ5SR6H';

window.dataLayer = window.dataLayer || [];
(function(){
  if(!GTM_ID) return;
  window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
  var s=document.createElement('script'); s.async=true;
  s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;
  document.head.appendChild(s);
})();

/* Send a custom event to Tag Manager, e.g. {event:'book_click', cta_location:'hero'} */
function gwTrack(name, params){
  if(!GTM_ID) return;
  var data={event:name, cta_location:undefined, session_length:undefined, topic:undefined, action:undefined, video_id:undefined};
  for(var k in params) data[k]=params[k];
  window.dataLayer.push(data);
}

/* Where on the page a link was tapped: nav, hero, sticky, footer, or the section id */
function gwWhere(el){
  if(el.closest('.mbar')) return 'sticky_bar';
  if(el.closest('nav')) return 'nav';
  if(el.closest('footer')) return 'footer';
  var sec=el.closest('section,header');
  if(sec && sec.id && sec.id!=='top') return sec.id;
  if(sec && (sec.classList.contains('hero')||sec.classList.contains('page-hero'))) return 'hero';
  return sec ? (sec.className.split(' ')[0]||'page') : 'page';
}

/* Book, phone, email and review taps (key events to import into Google Ads) */
document.addEventListener('click', function(e){
  var a=e.target.closest('a'); if(!a) return;
  var href=a.getAttribute('href')||'', where=gwWhere(a);
  if(href.indexOf('janeapp.com')>-1){
    var m=href.match(/treatment\/(\d+)/), lengths={'42':'45','44':'60','117':'75','118':'90'};
    gwTrack('book_click',{cta_location:where, session_length:m?(lengths[m[1]]||m[1]):'any'});
  }else if(href.indexOf('tel:')===0){
    gwTrack('phone_click',{cta_location:where});
  }else if(href.indexOf('mailto:')===0){
    gwTrack('email_click',{cta_location:where, topic:a.closest('#icbc,.icbc-page')?'icbc':'general'});
  }else if(href.indexOf('maps.app.goo.gl')>-1||href.indexOf('google.com/maps')>-1||href.indexOf('maps.google.com')>-1){
    gwTrack(/review/i.test(a.textContent)?'review_click':'map_click',{cta_location:where, action:/leave/i.test(a.textContent)?'leave':'read'});
  }
});

/* ---------- Mobile menu ---------- */
(function(){
  var btn=document.querySelector('.menu-btn'), nav=document.querySelector('.nav');
  if(!btn||!nav) return;
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',open?'true':'false');
    btn.textContent=open?'Close':'Menu';
  });
  nav.querySelectorAll('.nav-links a').forEach(function(a){
    a.addEventListener('click',function(){ nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); btn.textContent='Menu'; });
  });
})();

/* ---------- FAQ accordion ---------- */
document.querySelectorAll('.q button').forEach(function(btn){
  btn.addEventListener('click',function(){
    var q=btn.closest('.q'), a=q.querySelector('.a'), open=q.getAttribute('data-open')==='true';
    if(open){q.setAttribute('data-open','false');btn.setAttribute('aria-expanded','false');a.style.maxHeight=null;}
    else{q.setAttribute('data-open','true');btn.setAttribute('aria-expanded','true');a.style.maxHeight=a.scrollHeight+'px';}
  });
});

/* ---------- Fade sections in as they scroll into view ---------- */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var els=document.querySelectorAll('.reveal');
  if(!reduce && 'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0.1});
    els.forEach(function(el){io.observe(el);});
  }else{ els.forEach(function(el){el.classList.add('in');}); }
})();

/* ---------- Sticky Book / Call bar: show once the hero has scrolled away ---------- */
(function(){
  var bar=document.getElementById('mbar'), hero=document.getElementById('top');
  if(!bar||!hero||!('IntersectionObserver' in window)) return;
  new IntersectionObserver(function(entries){
    bar.classList.toggle('show',!entries[0].isIntersecting);
  }).observe(hero);
})();

/* ---------- YouTube: load the real player only when someone taps play ---------- */
document.querySelectorAll('.yt').forEach(function(btn){
  btn.addEventListener('click',function(){
    gwTrack('video_play',{video_id:btn.dataset.yt, cta_location:gwWhere(btn)});
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+btn.dataset.yt+'?autoplay=1&rel=0&playsinline=1';
    f.title=btn.dataset.title;
    f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.referrerPolicy='strict-origin-when-cross-origin';
    f.allowFullscreen=true;
    btn.replaceWith(f);
  });
});
