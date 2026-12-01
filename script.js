/* ============================================================
   SAMUEL RESTREPO — PORTFOLIO SCRIPT
   ============================================================

   CÓMO AGREGAR / REEMPLAZAR PROYECTOS DE LA GALERÍA
   --------------------------------------------------
   1. Coloca tu imagen dentro de: assets/portfolio/
   2. Agrega (o edita) una línea en el arreglo PORTFOLIO de abajo con
      el nombre del archivo y su información. NO necesitas tocar el
      HTML ni el CSS — la galería, el masonry, los filtros y el
      lightbox se generan solos.
   3. La orientación (horizontal/vertical/cuadrada) se detecta
      automáticamente leyendo cada imagen — no hay que configurarla.
   4. Si solo quieres REEMPLAZAR una imagen existente sin agregar un
      proyecto nuevo, simplemente sobrescribe el archivo con el mismo
      nombre dentro de assets/portfolio/. Todo seguirá funcionando.
   ============================================================ */

const PORTFOLIO = [
  { file:'thumb-01.jpg', category:'Miniaturas', title:'Reaccionando — Real Madrid vs Bayern', client:'Canal de reacciones', goal:'Miniatura de alto CTR para video de reacción', software:'Photoshop' },
  { file:'thumb-02.jpg', category:'Miniaturas', title:'Reaccionando al álbum de Blessd', client:'Sisado', goal:'Miniatura para contenido musical', software:'Photoshop' },
  { file:'cover-01.jpg', category:'Portadas Musicales', title:'COSTO — Cover Art', client:'Artista urbano', goal:'Portada para plataformas de streaming', software:'Photoshop' },
  { file:'flyer-01.jpg', category:'Flyers', title:'Kick — Stream con Pablo Sierra', client:'Amigos FC', goal:'Flyer promocional para transmisión en vivo', software:'Photoshop' },
  { file:'flyer-02.jpg', category:'Flyers', title:'Hablando de la Kings League', client:'West Santos FC', goal:'Flyer para anuncio de transmisión', software:'Photoshop' },
  { file:'thumb-03.jpg', category:'Miniaturas', title:'Futbolista Profesional', client:'Canal deportivo', goal:'Miniatura narrativa para YouTube', software:'Photoshop' },
  { file:'thumb-04.jpg', category:'Miniaturas', title:'House Tour — Mansión West Santos', client:'West Santos FC', goal:'Miniatura para contenido de entretenimiento', software:'Photoshop' },
  { file:'thumb-05.jpg', category:'Miniaturas', title:'Día de Partido — Kings League Américas', client:'West Santos FC', goal:'Miniatura para cobertura de partido', software:'Photoshop' },
  { file:'thumb-06.jpg', category:'Miniaturas', title:'¿Me quedo en Colombia?', client:'Canal personal', goal:'Miniatura con narrativa personal', software:'Photoshop' },
  { file:'thumb-07.jpg', category:'Miniaturas', title:'Hablando con West de la Kings League', client:'West Santos FC', goal:'Miniatura para entrevista', software:'Photoshop' },
  { file:'thumb-08.jpg', category:'Miniaturas', title:'Among Us — Sesión con el equipo', client:'PDesign', goal:'Miniatura para gameplay grupal', software:'Photoshop' },
  { file:'banner-01.jpg', category:'Branding', title:'SI TE VE — Banner de canción', client:'Artista urbano', goal:'Arte gráfico para lanzamiento musical', software:'Photoshop' },
];

const IMG_BASE = 'assets/portfolio/';

/* Short UI sound: only on intentional actions, never on hover or scroll. */
(function uiClickSound(){
  const sound=new Audio('assets/ui-click.wav');
  sound.preload='auto';
  let last= -Infinity;
  function play(){
    const now=performance.now();
    if(now-last<65)return;
    last=now;
    if(sound.readyState>0)sound.currentTime=0;
    sound.play().catch(()=>{});
  }
  document.addEventListener('click',event=>{
    if(!event.isTrusted || !(event.target instanceof Element))return;
    const target=event.target;
    if(target.closest('a[href],button:not(:disabled),[role="button"],.masonry-item,.about-filmstrip video') || target.matches('.hero-preview.is-open,.brand-preview.is-open,.lightbox.is-open'))play();
  },true);
  document.addEventListener('keydown',event=>{
    if(event.isTrusted && !event.repeat && (event.key==='Enter' || event.key===' ') && event.target instanceof Element && event.target.matches('.service-card[role="button"]'))play();
  },true);
})();

/* ============================================================
   LOADER
   ============================================================ */
(function loader(){
  const loaderEl = document.getElementById('loader');
  const barFill = document.getElementById('loaderBarFill');
  const pct = document.getElementById('loaderPct');
  const scene = document.getElementById('studioScene');
  const sceneImage = document.getElementById('studioSceneImage');
  const skip = document.getElementById('studioSkip');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let finished = false, started = false, ready = false;
  document.body.style.overflow = 'hidden';
  function finish(){
    if(finished) return;
    finished = true;
    loaderEl.classList.add('is-done');
    loaderEl.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  function sceneReady(){
    if(sceneImage.naturalWidth){ready=true;loaderEl.classList.add('scene-ready')}
  }
  if(sceneImage.complete) sceneReady();
  else sceneImage.addEventListener('load',sceneReady,{once:true});
  skip.addEventListener('click',finish);
  requestAnimationFrame(()=> loaderEl.classList.add('is-filled'));
  function start(){
    if(started || finished)return;
    started=true;
    const startTime=performance.now();
    const duration=reduced?250:1000;
    function tick(now){
      if(finished)return;
      const progress=Math.min(100,Math.round((now-startTime)/duration*100));
      barFill.style.width=progress+'%';
      pct.textContent=String(progress).padStart(2,'0')+'%';
      if(progress<100){requestAnimationFrame(tick);return}
      if(!ready || reduced){setTimeout(finish,180);return}
      const framed = window.matchMedia('(min-width:1100px) and (min-aspect-ratio:4/3)').matches;
      if(!framed){
        loaderEl.classList.add('is-mobile-transition');
        setTimeout(finish,550);
        return;
      }
      const widthZoom=window.innerWidth/(scene.offsetWidth*.3965);
      const heightZoom=window.innerHeight/(scene.offsetHeight*.367);
      const zoom=framed?Math.min(widthZoom,heightZoom)*.82:Math.max(widthZoom,heightZoom)*1.07;
      scene.style.setProperty('--studio-zoom',zoom);
      setTimeout(()=>{if(!finished){loaderEl.classList.add('is-zooming');setTimeout(finish,850)}},100);
    }
    requestAnimationFrame(tick);
  }
  if(ready || reduced) start();
  else {sceneImage.addEventListener('load',start,{once:true});sceneImage.addEventListener('error',start,{once:true});setTimeout(start,1200)}
  setTimeout(finish,3200);
})();

/* Keep the full reel off the initial network queue; show lightweight posters first. */
(function deferredFilmstrip(){
  const videos=[...document.querySelectorAll('.about-filmstrip video[data-src]')];
  if(!videos.length) return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const active=new WeakSet();
  function loadVideo(video){
    if(!video.hasAttribute('src')){video.preload='auto';video.src=video.dataset.src;video.load();}
  }
  function play(video){
    video.muted=true;video.defaultMuted=true;video.playsInline=true;
    loadVideo(video);
    video.play().catch(()=>{});
  }
  videos.forEach(video=>{
    video.setAttribute('muted','');
    video.setAttribute('playsinline','');
    video.setAttribute('webkit-playsinline','');
    if(!reduced) video.autoplay=true;
    video.addEventListener('canplay',()=>{if(active.has(video)&&!reduced)video.play().catch(()=>{});});
    video.addEventListener('click',()=>{active.add(video);play(video);});
  });
  if(reduced)return;
  if(!('IntersectionObserver' in window)){videos.forEach(play);return}
  const preloader=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{if(isIntersecting){loadVideo(target);preloader.unobserve(target);}});
  },{rootMargin:'240px 80px',threshold:0});
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting){active.add(target);play(target);}
      else {active.delete(target);target.pause();}
    });
  },{threshold:.1});
  videos.forEach(video=>{preloader.observe(video);observer.observe(video);});
})();

/* Warm the tiny local thumbnails just before visitors reach the service cards. */
(function warmProjectPreviews(){
  const services=document.getElementById('servicios');
  if(!services || !('IntersectionObserver' in window)) return;
  const observer=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return;
    observer.disconnect();
    const unique=new Set([...document.querySelectorAll('#videoShowcase img,#featuredProjects img')].map(img=>img.getAttribute('src')).filter(Boolean));
    unique.forEach(src=>{const image=new Image();image.decoding='async';image.src=src;});
  },{rootMargin:'360px',threshold:0});
  observer.observe(services);
})();

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
(function cursor(){
  const cursorEl = document.getElementById('cursor');
  if(window.matchMedia('(hover: none)').matches) return;
  let mx=0,my=0, rx=0, ry=0;
  window.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; });
  function loop(){
    rx += (mx-rx)*0.18; ry += (my-ry)*0.18;
    cursorEl.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  }
  loop();

  const hoverTargets = 'a, button, .masonry-item, .service-card, .filter-btn';
  document.addEventListener('mouseover', e=>{
    if(e.target.closest(hoverTargets)) cursorEl.classList.add('is-hover');
  });
  document.addEventListener('mouseout', e=>{
    if(e.target.closest(hoverTargets)) cursorEl.classList.remove('is-hover');
  });
  document.addEventListener('mousedown', ()=> cursorEl.classList.add('is-click'));
  document.addEventListener('mouseup', ()=> cursorEl.classList.remove('is-click'));
})();

/* ============================================================
   SCROLL PROGRESS + NAV STATE + BACK TO TOP
   ============================================================ */
(function scrollFx(){
  const fill = document.getElementById('scrollFill');
  const nav = document.getElementById('nav');
  const backToTop = document.getElementById('backToTop');

  function onScroll(){
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    fill.style.width = scrolled + '%';
    nav.classList.toggle('is-scrolled', h.scrollTop > 40);
    backToTop.classList.toggle('is-visible', h.scrollTop > 600);
  }
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  backToTop.addEventListener('click', ()=> window.scrollTo({ top:0, behavior:'smooth' }));
})();

/* ============================================================
   MOBILE MENU
   ============================================================ */
(function mobileMenu(){
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('mobileMenu');
  burger.addEventListener('click', ()=>{
    burger.classList.toggle('is-open');
    menu.classList.toggle('is-open');
  });
  menu.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=>{
    burger.classList.remove('is-open'); menu.classList.remove('is-open');
  }));
})();

/* ============================================================
   LIVE CLOCK (HUD)
   ============================================================ */
(function clock(){
  const el = document.getElementById('hudClock');
  function tick(){
    const d = new Date();
    el.textContent = d.toLocaleTimeString('es-CO', { hour12:false });
  }
  tick(); setInterval(tick, 1000);
})();

/* ============================================================
   ROLE ROTATOR
   ============================================================ */
(function roleRotator(){
  const roles = ['Diseñador Gráfico','Visual Designer','Brand Designer','Thumbnail Designer','Creative Director'];
  const el = document.getElementById('roleRotator');
  let i = 0;
  setInterval(()=>{
    i = (i+1) % roles.length;
    el.style.opacity = 0;
    setTimeout(()=>{ el.textContent = roles[i]; el.style.opacity = 1; }, 260);
  }, 2400);
  el.style.transition = 'opacity .26s ease';
})();

/* ============================================================
   GLITCH ON HERO NAME (periodic)
   ============================================================ */
(function glitch(){
  const wraps = document.querySelectorAll('.glitch-wrap');
  function fire(){
    const el = wraps[Math.floor(Math.random()*wraps.length)];
    el.classList.add('is-glitching');
    setTimeout(()=> el.classList.remove('is-glitching'), 360);
  }
  setInterval(fire, 3200);
})();

/* Hover each title letter independently, preserving words and existing markup. */
(function titleLedHover(){
  const mouse=window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const selector='.hero-name, #sobre-mi .about-heading h2, #servicios .section-title, #galeria .section-title, .testimonials .section-title, #proceso .section-title, #contacto .cta-title';
  const segmenter=typeof Intl.Segmenter==='function' ? new Intl.Segmenter('es',{granularity:'grapheme'}) : null;
  function prepare(){
    if(!mouse.matches)return;
    document.querySelectorAll(selector).forEach(title=>{
      if(title.dataset.ledReady)return;
      title.dataset.ledReady='true';
      title.setAttribute('aria-label',title.innerText.replace(/\s+/g,' ').trim());
      const walker=document.createTreeWalker(title,NodeFilter.SHOW_TEXT);
      const nodes=[];
      while(walker.nextNode())nodes.push(walker.currentNode);
      nodes.forEach(node=>{
        if(!node.data.trim())return;
        const chars=segmenter ? Array.from(segmenter.segment(node.data),part=>part.segment) : Array.from(node.data);
        const fragment=document.createDocumentFragment();
        chars.forEach(char=>{
          if(!/\p{L}/u.test(char)){fragment.append(char);return;}
          const letter=document.createElement('span');
          letter.className='title-led-letter';
          letter.textContent=char;
          fragment.append(letter);
        });
        node.replaceWith(fragment);
      });
    });
  }
  prepare();
  if(mouse.addEventListener)mouse.addEventListener('change',prepare);
})();

/* ============================================================
   HERO IMAGE STACK — MOUSE PARALLAX
   ============================================================ */
(function heroParallax(){
  const stack = document.getElementById('heroStack');
  const cards = document.querySelectorAll('.hero-stack-card');
  const hero = document.getElementById('hero');
  if(!stack) return;
  hero.addEventListener('mousemove', e=>{
    const { innerWidth:w, innerHeight:h } = window;
    const dx = (e.clientX - w/2) / w;
    const dy = (e.clientY - h/2) / h;
    cards.forEach(card=>{
      const depth = parseFloat(card.dataset.depth);
      card.style.transform = `translate(${dx*30*depth}px, ${dy*30*depth}px)`;
    });
  });
})();

/* ============================================================
   HERO PROJECT PREVIEW
   ============================================================ */
(function heroPreview(){
  const preview = document.getElementById('heroPreview');
  const previewImg = document.getElementById('heroPreviewImg');
  const close = document.getElementById('heroPreviewClose');
  const cards = document.querySelectorAll('.hero-stack-card');
  if(!preview || !previewImg || !close) return;
  function closePreview(){ preview.classList.remove('is-open'); preview.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
  cards.forEach(card=> card.addEventListener('click', ()=>{
    const image = card.querySelector('img');
    previewImg.src = image.dataset.fullSrc || image.src; previewImg.alt = image.alt;
    preview.classList.add('is-open'); preview.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  }));
  close.addEventListener('click', closePreview);
  preview.addEventListener('click', event=>{ if(event.target === preview) closePreview(); });
  document.addEventListener('keydown', event=>{ if(event.key==='Escape') closePreview(); });
})();

/* ============================================================
   REVEAL ON SCROLL
   ============================================================ */
function showServiceExclusive(card, showcase){
  const wasOpen=!showcase.hidden;
  document.querySelectorAll('.service-card--interactive[aria-controls]').forEach(other=>{
    const panel=document.getElementById(other.getAttribute('aria-controls'));
    if(panel){panel.hidden=true;other.setAttribute('aria-expanded','false');}
  });
  return !wasOpen;
}
(function videoShowcase(){
  const card = document.getElementById('videoServiceCard');
  const showcase = document.getElementById('videoShowcase');
  const close = document.getElementById('videoShowcaseClose');
  if(!card || !showcase || !close) return;

  function openShowcase(){
    if(!showServiceExclusive(card,showcase))return;
    showcase.hidden = false;
    card.setAttribute('aria-expanded','true');
    requestAnimationFrame(()=> showcase.scrollIntoView({ behavior:'smooth', block:'nearest' }));
  }
  function closeShowcase(event){
    if(event) event.stopPropagation();
    showcase.hidden = true;
    card.setAttribute('aria-expanded','false');
    card.focus({ preventScroll:true });
  }

  card.addEventListener('click', openShowcase);
  card.addEventListener('keydown', event=>{
    if(event.key==='Enter' || event.key===' '){ event.preventDefault(); openShowcase(); }
  });
  close.addEventListener('click', closeShowcase);
})();

(function brandShowcase(){
  const preview = document.getElementById('brandPreview');
  const previewImg = document.getElementById('brandPreviewImg');
  const secondaryImg = document.getElementById('brandPreviewSecondary');
  const previewTitle = document.getElementById('brandPreviewTitle');
  const previewPdf = document.getElementById('brandPreviewPdf');
  const previewPdfLink = document.getElementById('brandPreviewPdfLink');
  const mobilePages = document.getElementById('brandPreviewMobilePages');
  const mobilePdfCounts={'pesque-maxsport':8,'lil-jay':4,'manual-identidad':15};
  const pdfPaths = {
    'assets/brand-showcase/project-01.png':'assets/brand-showcase/pesque-maxsport.pdf',
    'assets/brand-showcase/project-03.png':'assets/brand-showcase/lil-jay.pdf',
    'assets/brand-showcase/project-05.png':'assets/brand-showcase/manual-identidad.pdf'
  };
  const closePreviewBtn = document.getElementById('brandPreviewClose');
  if(!preview || !previewImg || !previewTitle || !closePreviewBtn) return;

  function bindShowcase(cardId, showcaseId, closeId){
  const card = document.getElementById(cardId);
  const showcase = document.getElementById(showcaseId);
  const closeShowcaseBtn = document.getElementById(closeId);
  if(!card || !showcase || !closeShowcaseBtn) return;
  function openShowcase(){
    if(!showServiceExclusive(card,showcase))return;
    showcase.hidden = false;
    card.setAttribute('aria-expanded','true');
    requestAnimationFrame(()=> showcase.scrollIntoView({ behavior:'smooth', block:'nearest' }));
  }
  function closeShowcase(event){
    if(event) event.stopPropagation();
    showcase.hidden = true;
    card.setAttribute('aria-expanded','false');
    card.focus({ preventScroll:true });
  }
  card.addEventListener('click', openShowcase);
  card.addEventListener('keydown', event=>{
    if(event.key==='Enter' || event.key===' '){ event.preventDefault(); openShowcase(); }
  });
  closeShowcaseBtn.addEventListener('click', closeShowcase);
  showcase.querySelectorAll('.brand-project').forEach(project=> project.addEventListener('click', ()=> openPreview(project)));
  }
  function openPreview(project){
    const pdfPath = pdfPaths[project.dataset.image];
    const useMobilePdf=!!pdfPath && window.matchMedia('(max-width: 900px), (hover: none) and (pointer: coarse)').matches;
    preview.classList.toggle('has-pdf', !!pdfPath);
    preview.classList.toggle('has-mobile-pdf',useMobilePdf);
    previewPdf.hidden = !pdfPath || useMobilePdf;
    mobilePages.hidden = !useMobilePdf;
    mobilePages.replaceChildren();
    previewPdfLink.hidden = !pdfPath;
    if(pdfPath){
      previewPdfLink.href=pdfPath;
      if(useMobilePdf){
        previewPdf.removeAttribute('src');
        const slug=pdfPath.split('/').pop().replace('.pdf','');
        const count=mobilePdfCounts[slug] || 0;
        for(let page=1;page<=count;page++){
          const figure=document.createElement('figure');
          const img=document.createElement('img');
          img.src='assets/pdf-pages/'+slug+'-'+String(page).padStart(2,'0')+'.webp';
          img.alt=project.dataset.title+' — página '+page+' de '+count;
          img.loading=page===1?'eager':'lazy';
          img.decoding='async';
          img.width=slug==='manual-identidad'?1131:1600;
          img.height=slug==='manual-identidad'?1600:900;
          const caption=document.createElement('figcaption');
          caption.textContent='Página '+page+' de '+count;
          figure.append(img,caption);
          mobilePages.append(figure);
        }
        mobilePages.scrollTop=0;
      }else previewPdf.src=pdfPath;
    }
    else { previewPdf.removeAttribute('src'); previewPdfLink.removeAttribute('href'); }
    const image = project.querySelector('img');
    if(pdfPath) previewImg.removeAttribute('src');
    else previewImg.src = project.dataset.image;
    previewImg.alt = image.alt;
    secondaryImg.hidden = !project.dataset.imageSecondary;
    if(project.dataset.imageSecondary) secondaryImg.src = project.dataset.imageSecondary;
    preview.classList.toggle('has-pair', !!project.dataset.imageSecondary);
    previewTitle.textContent = project.dataset.title;
    preview.classList.add('is-open');
    preview.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closePreview(){
    previewPdf.removeAttribute('src');
    mobilePages.replaceChildren();
    mobilePages.hidden=true;
    preview.classList.remove('is-open');
    preview.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  bindShowcase('brandServiceCard','brandShowcase','brandShowcaseClose');
  bindShowcase('designServiceCard','designShowcase','designShowcaseClose');
  document.querySelectorAll('#featuredProjects .brand-project').forEach(project=> project.addEventListener('click', ()=> openPreview(project)));
  closePreviewBtn.addEventListener('click', closePreview);
  preview.addEventListener('click', event=>{ if(event.target === preview) closePreview(); });
  document.addEventListener('keydown', event=>{ if(event.key==='Escape' && preview.classList.contains('is-open')) closePreview(); });
})();

(function reveal(){
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.15, rootMargin:'0px 0px -60px 0px' });
  items.forEach(i=> io.observe(i));
})();

/* ============================================================
   ANIMATED COUNTERS
   ============================================================ */
(function counters(){
  const nums = document.querySelectorAll('.counter-num');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur = 1400;
      const start = performance.now();
      function step(now){
        const t = Math.min((now-start)/dur, 1);
        const eased = 1 - Math.pow(1-t, 3);
        el.textContent = Math.floor(eased*target);
        if(t<1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold:0.5 });
  nums.forEach(n=> io.observe(n));
})();

/* ============================================================
   PROCESS LINE FILL
   ============================================================ */
(function processLine(){
  const track = document.querySelector('.process-track');
  const fillEl = document.getElementById('processFill');
  if(!track || !fillEl) return;
  const steps = [...track.querySelectorAll('.process-step')];
  if(steps.length < 2) return;
  function sizeLine(){
    const first = steps[0], last = steps[steps.length-1];
    const mobile = window.matchMedia('(max-width:900px)').matches;
    const length = mobile ? last.offsetTop-first.offsetTop : last.offsetLeft-first.offsetLeft;
    track.style.setProperty('--process-length',length+'px');
    steps.forEach(step=>{
      const distance = mobile ? step.offsetTop-first.offsetTop : step.offsetLeft-first.offsetLeft;
      step.style.setProperty('--step-delay',(length ? distance/length*2.4 : 0)+'s');
    });
  }
  sizeLine();
  window.addEventListener('resize',sizeLine);
  if(document.fonts) document.fonts.ready.then(sizeLine);
  if(typeof ResizeObserver !== 'undefined') new ResizeObserver(sizeLine).observe(track);
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        track.classList.add('is-progressing');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.4 });
  io.observe(steps[0]);
})();

/* ============================================================
   CLIENTS MARQUEE — duplicate content for seamless loop
   ============================================================ */
(function marquee(){
  const track = document.getElementById('clientsTrack');
  if(!track) return;
  const names = [...track.children].map(item=>item.cloneNode(true));
  if(!names.length) return;
  const group = document.createElement('div');
  group.className = 'clients-track-group';
  track.replaceChildren(group);
  names.forEach(name=>group.append(name.cloneNode(true)));
  function refresh(){
    const width = track.parentElement.clientWidth;
    if(!width) return;
    const clone = track.querySelector('.clients-track-group[aria-hidden="true"]');
    if(clone && group.offsetWidth >= width) return;
    if(clone) clone.remove();
    while(group.offsetWidth < width + 60){
      names.forEach(name=>{
        const repeated = name.cloneNode(true);
        repeated.setAttribute('aria-hidden','true');
        group.append(repeated);
      });
    }
    const duplicate = group.cloneNode(true);
    duplicate.setAttribute('aria-hidden','true');
    track.append(duplicate);
    track.style.setProperty('--marquee-duration', (group.offsetWidth / 65) + 's');
  }
  refresh();
  if(document.fonts) document.fonts.ready.then(refresh);
  window.addEventListener('resize', refresh);
})();

/* ============================================================
   MASONRY GALLERY + FILTERS + LIGHTBOX
   ============================================================ */
(function gallery(){
  const grid = document.getElementById('masonryGrid');
  const filtersWrap = document.getElementById('galleryFilters');
  if(!grid) return;

  const categories = ['Todo', ...new Set(PORTFOLIO.map(p=>p.category))];

  categories.forEach(cat=>{
    if(cat==='Todo') return;
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.dataset.filter = cat;
    btn.textContent = cat;
    filtersWrap.appendChild(btn);
  });

  PORTFOLIO.forEach((proj, idx)=>{
    const item = document.createElement('figure');
    item.className = 'masonry-item';
    item.dataset.category = proj.category;
    item.dataset.index = idx;

    const img = document.createElement('img');
    img.src = IMG_BASE + proj.file;
    img.alt = proj.title;
    img.loading = 'lazy';
    item.appendChild(img);

    const overlay = document.createElement('div');
    overlay.className = 'masonry-overlay';
    overlay.innerHTML = `
      <span class="masonry-cat">${proj.category}</span>
      <h3 class="masonry-title">${proj.title}</h3>
      <span class="masonry-view">Ver proyecto →</span>
    `;
    item.appendChild(overlay);

    item.addEventListener('click', ()=> openLightbox(idx));
    grid.appendChild(item);

    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ item.classList.add('is-visible'); io.unobserve(item); }
      });
    }, { threshold:0.1 });
    io.observe(item);
  });

  filtersWrap.addEventListener('click', e=>{
    const btn = e.target.closest('.filter-btn');
    if(!btn) return;
    filtersWrap.querySelectorAll('.filter-btn').forEach(b=> b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.masonry-item').forEach(item=>{
      const show = filter==='all' || filter==='Todo' || item.dataset.category === filter;
      item.style.display = show ? '' : 'none';
    });
  });

  /* ---- Lightbox ---- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCat = document.getElementById('lightboxCat');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbClient = document.getElementById('lightboxClient');
  const lbGoal = document.getElementById('lightboxGoal');
  const lbSoftware = document.getElementById('lightboxSoftware');
  const lbDesc = document.getElementById('lightboxDesc');
  let current = 0;

  function openLightbox(idx){
    current = idx;
    renderLightbox();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  function renderLightbox(){
    const proj = PORTFOLIO[current];
    lbImg.src = IMG_BASE + proj.file;
    lbImg.alt = proj.title;
    lbCat.textContent = proj.category;
    lbTitle.textContent = proj.title;
    lbClient.textContent = proj.client;
    lbGoal.textContent = proj.goal;
    lbSoftware.textContent = proj.software;
    lbDesc.textContent = `Proyecto de ${proj.category.toLowerCase()} desarrollado para ${proj.client}, enfocado en ${proj.goal.toLowerCase()}.`;
  }
  function next(){ current = (current+1) % PORTFOLIO.length; renderLightbox(); }
  function prev(){ current = (current-1+PORTFOLIO.length) % PORTFOLIO.length; renderLightbox(); }

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxNext').addEventListener('click', next);
  document.getElementById('lightboxPrev').addEventListener('click', prev);
  lightbox.addEventListener('click', e=>{ if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e=>{
    if(!lightbox.classList.contains('is-open')) return;
    if(e.key==='Escape') closeLightbox();
    if(e.key==='ArrowRight') next();
    if(e.key==='ArrowLeft') prev();
  });
})();

/* ============================================================
   FOOTER YEAR
   ============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();

(function startProject(){
  const link = document.getElementById('startProjectInstagram');
  const note = document.getElementById('projectContactNote');
  if(!link || !note) return;
  const message = 'Hola, ¿cómo estás Samuel? Quiero trabajar contigo.';
  link.addEventListener('click', ()=>{
    function copied(){ note.textContent = 'Mensaje copiado. Pégalo en tu chat de Instagram.'; }
    function fallback(){
      const field = document.createElement('textarea');
      field.value = message;
      field.style.cssText = 'position:fixed;left:-9999px';
      document.body.appendChild(field);
      field.select();
      const success = document.execCommand('copy');
      field.remove();
      if(success) copied();
      else note.textContent = message;
    }
    if(navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(message).then(copied, fallback);
    else fallback();
  });
})();

/* ============================================================
   SMOOTH ANCHOR SCROLL (with nav offset)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    if(id.length<2) return;
    const target = document.querySelector(id);
    if(!target) return;
    e.preventDefault();
    const edge = window.matchMedia('(min-width:1100px) and (min-aspect-ratio:4/3)').matches ? document.getElementById('nav').getBoundingClientRect().top : 0;
    const y = target.getBoundingClientRect().top + window.scrollY - edge - 70;
    window.scrollTo({ top:y, behavior:'smooth' });
  });
});
