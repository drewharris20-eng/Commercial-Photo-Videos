
const cpvMenuStyles=document.createElement('style');
cpvMenuStyles.textContent=`
  .desktop-nav,.navlinks,.mobile-panel,.pancake,.menu-btn,.menu-toggle,[data-open-menu]{
    display:none!important;
  }
  body.cpv-rm-is-open{
    overflow:hidden;
  }
  .cpv-rm-open-btn{
    position:fixed;
    top:18px;
    right:max(22px, calc((100vw - 1180px)/2 + 18px));
    z-index:10020;
    width:76px;
    height:46px;
    border:1px solid rgba(255,255,255,.2);
    border-radius:16px;
    background:linear-gradient(145deg,rgba(13,14,18,.92),rgba(31,33,39,.82));
    box-shadow:0 18px 46px rgba(0,0,0,.28), inset 0 0 0 1px rgba(255,255,255,.08);
    cursor:pointer;
    display:grid;
    place-items:center;
  }
  .cpv-rm-open-btn span{
    display:block;
    color:#fff;
    font-size:11px;
    font-weight:900;
    letter-spacing:.22em;
    text-transform:uppercase;
    text-shadow:0 0 18px rgba(255,255,255,.32);
  }
  .cpv-rm-is-open .cpv-rm-open-btn{
    opacity:0;
    pointer-events:none;
  }
  .cpv-rm-overlay{
    position:fixed;
    inset:0;
    z-index:10010;
    pointer-events:none;
    opacity:0;
    background:rgba(5,6,9,.58);
    backdrop-filter:blur(14px);
    transition:opacity .26s ease;
  }
  .cpv-rm-is-open .cpv-rm-overlay{
    opacity:1;
    pointer-events:auto;
  }
  .cpv-rm-panel{
    position:absolute;
    top:8px;
    right:max(8px, calc((100vw - 1180px)/2 + 8px));
    bottom:8px;
    width:min(522px, calc(100vw - 16px));
    overflow:hidden;
    border:1px solid rgba(255,255,255,.14);
    border-radius:24px;
    background:
      radial-gradient(circle at 85% 8%, rgba(255,176,63,.16), transparent 30%),
      linear-gradient(150deg,rgba(12,13,18,.98),rgba(22,24,31,.96) 48%,rgba(8,9,13,.98));
    box-shadow:0 35px 100px rgba(0,0,0,.52), inset 0 0 0 1px rgba(255,255,255,.05);
    transform:translateX(calc(100% + 40px));
    transition:transform .34s cubic-bezier(.2,.78,.18,1);
  }
  .cpv-rm-is-open .cpv-rm-panel{
    transform:translateX(0);
  }
  .cpv-rm-head{
    height:106px;
    padding:26px 28px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    border-bottom:1px solid rgba(255,255,255,.1);
  }
  .cpv-rm-brand strong,
  .cpv-rm-brand span{
    display:block;
    text-transform:uppercase;
    letter-spacing:.32em;
    line-height:1;
  }
  .cpv-rm-brand strong{
    color:#fff;
    font-size:15px;
    font-weight:850;
  }
  .cpv-rm-brand span{
    margin-top:8px;
    color:rgba(255,255,255,.62);
    font-size:11px;
    font-weight:700;
  }
  .cpv-rm-close{
    width:48px;
    height:48px;
    border:1px solid rgba(255,255,255,.16);
    border-radius:16px;
    background:rgba(255,255,255,.06);
    color:#fff;
    font-size:30px;
    line-height:1;
    cursor:pointer;
  }
  .cpv-rm-list{
    height:calc(100% - 106px);
    overflow:auto;
    padding:0;
  }
  .cpv-rm-link{
    --accent:#ffbf57;
    min-height:76px;
    display:grid;
    grid-template-columns:44px 1fr 72px;
    align-items:center;
    gap:14px;
    padding:0 18px 0 28px;
    color:#fff;
    text-decoration:none;
    border-bottom:1px solid rgba(255,255,255,.08);
    background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 9%,transparent),transparent 58%);
    transition:background .2s ease, transform .2s ease;
  }
  .cpv-rm-link:hover,
  .cpv-rm-link:focus-visible,
  .cpv-rm-link[aria-current="page"]{
    background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 20%,transparent),rgba(255,255,255,.05));
    transform:translateX(-4px);
    outline:none;
  }
  .cpv-rm-number{
    color:color-mix(in srgb,var(--accent) 78%,white);
    font-size:11px;
    letter-spacing:.18em;
  }
  .cpv-rm-title strong{
    display:block;
    font-size:16px;
    line-height:1.08;
    letter-spacing:.16em;
    text-transform:uppercase;
  }
  .cpv-rm-title span{
    display:block;
    margin-top:7px;
    color:rgba(255,255,255,.56);
    font-size:10px;
    line-height:1.1;
    letter-spacing:.18em;
    text-transform:uppercase;
  }
  .cpv-rm-chip{
    justify-self:end;
    width:56px;
    height:42px;
    display:grid;
    place-items:center;
    border:1px solid color-mix(in srgb,var(--accent) 54%,rgba(255,255,255,.12));
    border-radius:16px;
    color:color-mix(in srgb,var(--accent) 42%,white);
    background:rgba(255,255,255,.045);
    box-shadow:inset 0 0 18px color-mix(in srgb,var(--accent) 11%,transparent);
  }
  .cpv-rm-chip svg{
    width:26px;
    height:26px;
    fill:none;
    stroke:currentColor;
    stroke-width:1.9;
    stroke-linecap:round;
    stroke-linejoin:round;
    filter:drop-shadow(0 0 9px color-mix(in srgb,var(--accent) 64%,transparent));
  }
  @media(max-width:720px){
    .cpv-rm-open-btn{
      top:14px;
      right:14px;
      width:70px;
      height:44px;
      border-radius:16px;
    }
    .cpv-rm-open-btn span{
      font-size:10px;
    }
    .cpv-rm-panel{
      top:4px;
      right:4px;
      bottom:4px;
      width:calc(100vw - 8px);
      border-radius:18px;
    }
    .cpv-rm-head{
      height:92px;
      padding:22px 20px;
    }
    .cpv-rm-brand strong{
      font-size:13px;
      letter-spacing:.25em;
    }
    .cpv-rm-brand span{
      font-size:9px;
      letter-spacing:.28em;
    }
    .cpv-rm-list{
      height:calc(100% - 92px);
    }
    .cpv-rm-link{
      min-height:72px;
      grid-template-columns:34px 1fr 54px;
      gap:10px;
      padding-left:20px;
    }
    .cpv-rm-title strong{
      font-size:14px;
      letter-spacing:.1em;
    }
    .cpv-rm-title span{
      font-size:8px;
      letter-spacing:.1em;
    }
    .cpv-rm-chip{
      width:44px;
      height:36px;
      border-radius:14px;
    }
    .cpv-rm-chip svg{
      width:22px;
      height:22px;
    }
  }
`;
document.head.appendChild(cpvMenuStyles);

const cpvPages=[
  ['01','Home','Overview','index.html','#ff4d54','home'],
  ['02','Commercial Photography','Brand / Campaign / Lifestyle','commercial-photography.html','#ff8f3d','camera'],
  ['03','Food Photography','Restaurants / Chefs / Menus','food-photography.html','#cbe86b','plate'],
  ['04','Product Photography','Studio / Packshot / Ecommerce','product-photography.html','#ffd166','cube'],
  ['05','Environmental Photography','People / Industry / Action','environmental-photography.html','#48d6ff','orbit'],
  ['06','Architecture & Interiors','Spaces / Hotels / Real Estate','architecture-interiors.html','#6aa8ff','grid'],
  ['07','Video Production','Motion / Stories / Campaigns','video-production.html','#b78cff','play'],
  ['08','Meet Andrew','Founder / Photographer','meet-andrew.html','#62e6ac','person'],
  ['09','FAQ','Answers / Details','faq.html','#f6c177','spark'],
  ['10','Contact','Start A Project','contact.html','#ffffff','send']
];

const cpvIcon=(name)=>({
  home:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 15.5 16 6l11 9.5"/><path d="M8 14.5V27h6v-7h4v7h6V14.5"/><path d="M12 27h8"/></svg>',
  camera:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 11h6l2-3h6l2 3h6v15H5V11Z"/><circle cx="16" cy="18.5" r="5"/><path d="M23.5 14h.1"/></svg>',
  plate:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="17" r="9"/><circle cx="16" cy="17" r="4.5"/><path d="M5 6v8M8 6v8M5 10h3M25 6v20"/></svg>',
  cube:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m16 4 11 6.2v12.2L16 28 5 22.4V10.2L16 4Z"/><path d="M5 10.5 16 17l11-6.5M16 17v11"/></svg>',
  orbit:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="3.5"/><path d="M4.5 16c3-7.5 8-11.2 15-9.2 6.6 1.9 9.2 7.2 7.9 11.5-1.5 4.8-7.2 7.7-13.5 6.1C8 23 4.8 19.7 4.5 16Z"/><path d="M8 25c5.8-2.2 10.5-6.5 14-13"/></svg>',
  grid:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 26V8l8-3v21M14 26V5l12 5v16"/><path d="M10 12h.1M10 17h.1M10 22h.1M19 13h.1M19 18h.1M19 23h.1"/></svg>',
  play:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="7" width="22" height="18" rx="4"/><path d="m14 12 7 4-7 4v-8Z"/></svg>',
  stack:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m16 5 11 6-11 6-11-6 11-6Z"/><path d="m5 16 11 6 11-6M5 21l11 6 11-6"/></svg>',
  person:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="11" r="5"/><path d="M6 27c1.7-6.2 5.2-9.4 10-9.4S24.3 20.8 26 27"/></svg>',
  spark:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4v7M16 21v7M4 16h7M21 16h7"/><path d="m8 8 5 5M19 19l5 5M24 8l-5 5M13 19l-5 5"/><circle cx="16" cy="16" r="3"/></svg>',
  send:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M27 5 14 28l-3-10-8-4 24-9Z"/><path d="m11 18 16-13"/></svg>'
}[name]||'');

const cpvMenu=document.createElement('div');
cpvMenu.className='cpv-rm';
cpvMenu.innerHTML=`
  <button class="cpv-rm-open-btn" type="button" aria-label="Open menu"><span>Menu</span></button>
  <div class="cpv-rm-overlay" aria-hidden="true">
    <aside class="cpv-rm-panel" role="dialog" aria-modal="true" aria-label="Commercial Photo Video menu">
      <div class="cpv-rm-head">
        <a class="cpv-rm-brand" href="index.html" aria-label="Commercial Photo Video home">
          <strong>Commercial</strong>
          <span>Photo / Video</span>
        </a>
        <button class="cpv-rm-close" type="button" aria-label="Close menu">&times;</button>
      </div>
      <nav class="cpv-rm-list" aria-label="Main navigation">
        ${cpvPages.map(([number,title,kicker,href,accent,icon])=>`
          <a class="cpv-rm-link" style="--accent:${accent}" href="${href}">
            <b class="cpv-rm-number">${number}</b>
            <span class="cpv-rm-title"><strong>${title}</strong><span>${kicker}</span></span>
            <span class="cpv-rm-chip" aria-hidden="true">${cpvIcon(icon)}</span>
          </a>
        `).join('')}
      </nav>
    </aside>
  </div>
`;
document.body.appendChild(cpvMenu);

const cpvOverlay=cpvMenu.querySelector('.cpv-rm-overlay');
const cpvPanel=cpvMenu.querySelector('.cpv-rm-panel');
const cpvCurrentPage=(window.location.pathname.split('/').pop()||'index.html');
cpvMenu.querySelectorAll('.cpv-rm-link').forEach(link=>{
  if(link.getAttribute('href')===cpvCurrentPage)link.setAttribute('aria-current','page');
});
const openCpvMenu=()=>{
  document.body.classList.add('cpv-rm-is-open');
  cpvOverlay.setAttribute('aria-hidden','false');
};
const closeCpvMenu=()=>{
  document.body.classList.remove('cpv-rm-is-open');
  cpvOverlay.setAttribute('aria-hidden','true');
};
cpvMenu.querySelector('.cpv-rm-open-btn').addEventListener('click',openCpvMenu);
cpvMenu.querySelector('.cpv-rm-close').addEventListener('click',closeCpvMenu);
cpvOverlay.addEventListener('click',e=>{if(cpvPanel&&!cpvPanel.contains(e.target))closeCpvMenu()});
cpvMenu.querySelectorAll('.cpv-rm-link').forEach(link=>link.addEventListener('click',closeCpvMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCpvMenu()});

const pancake=document.querySelector('.pancake');
if(pancake){
  document.querySelectorAll('[data-open-menu]').forEach(b=>b.addEventListener('click',()=>pancake.classList.add('open')));
  document.querySelectorAll('[data-close-menu]').forEach(b=>b.addEventListener('click',()=>pancake.classList.remove('open')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')pancake.classList.remove('open')});
}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

const photoStyles=document.createElement('style');
photoStyles.textContent=`
  .gallery-grid,.portfolio-grid,.project-grid,.food-gallery,.product-gallery,.white-grid{
    display:block!important;
    columns:3 280px;
    column-gap:18px!important;
  }
  .gallery-grid>*,.portfolio-grid>*,.project-grid>*,.food-gallery>*,.product-gallery>*,.white-grid>*{
    display:block!important;
    width:100%!important;
    margin:0 0 18px!important;
    break-inside:avoid;
    grid-column:auto!important;
    grid-row:auto!important;
  }
  .gallery-grid .tile,.portfolio-grid img,.project-card,.food-shot,.product-shot,.white-card{
    min-height:0!important;
  }
  .gallery-grid img,.portfolio-grid img,.project-grid img,.food-gallery img,.product-gallery img,.white-grid img{
    width:100%!important;
    height:auto!important;
    min-height:0!important;
    object-fit:cover;
    cursor:zoom-in;
  }
  .tile img{
    aspect-ratio:auto!important;
  }
  .tile .caption,.tile figcaption{
    position:absolute!important;
  }
  @media(max-width:760px){
    .gallery-grid,.portfolio-grid,.project-grid,.food-gallery,.product-gallery,.white-grid{
      columns:1!important;
    }
  }
  .cpv-lightbox{
    position:fixed;
    inset:0;
    z-index:9999;
    display:none;
    align-items:center;
    justify-content:center;
    padding:24px;
    background:rgba(0,0,0,.88);
    backdrop-filter:blur(14px);
  }
  .cpv-lightbox.open{display:flex}
  .cpv-lightbox img{
    max-width:min(96vw,1400px);
    max-height:88vh;
    width:auto;
    height:auto;
    object-fit:contain;
    border-radius:18px;
    box-shadow:0 30px 100px rgba(0,0,0,.58);
  }
  .cpv-lightbox button{
    position:absolute;
    top:18px;
    right:18px;
    width:46px;
    height:46px;
    border:1px solid rgba(255,255,255,.28);
    border-radius:50%;
    background:rgba(255,255,255,.1);
    color:#fff;
    font-size:30px;
    line-height:1;
    cursor:pointer;
  }
`;
document.head.appendChild(photoStyles);

const lightbox=document.createElement('div');
lightbox.className='cpv-lightbox';
lightbox.setAttribute('role','dialog');
lightbox.setAttribute('aria-modal','true');
lightbox.setAttribute('aria-label','Expanded photo');
lightbox.innerHTML='<button type="button" aria-label="Close expanded photo">&times;</button><img alt="">';
document.body.appendChild(lightbox);

const lightboxImage=lightbox.querySelector('img');
const closeLightbox=()=>lightbox.classList.remove('open');
lightbox.querySelector('button').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});

document.querySelectorAll('main img').forEach(img=>{
  img.setAttribute('tabindex','0');
  img.setAttribute('role','button');
  img.setAttribute('aria-label',`View larger photo${img.alt?`: ${img.alt}`:''}`);
  const open=()=>{
    lightboxImage.src=img.currentSrc||img.src;
    lightboxImage.alt=img.alt||'Expanded photo';
    lightbox.classList.add('open');
  };
  img.addEventListener('click',open);
  img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
});
