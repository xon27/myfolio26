<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dennis Snellenberg — Freelance Designer & Developer</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;700;800&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
<style>
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
:root{
  --bg:#F5F3EE;
  --fg:#0F0F0F;
  --muted:#99998A;
  --border:rgba(15,15,15,.1);
}
html{scroll-behavior:smooth;}
body{background:var(--bg);color:var(--fg);font-family:'Inter',sans-serif;overflow-x:hidden;cursor:none;}
::-webkit-scrollbar{width:3px;}
::-webkit-scrollbar-track{background:var(--bg);}
::-webkit-scrollbar-thumb{background:rgba(15,15,15,.25);}
@media(hover:none),(pointer:coarse){body{cursor:auto;}#cur,#cur-r{display:none!important;}}

/* ── PRELOADER ── */
#preloader{
  position:fixed;inset:0;background:var(--fg);z-index:9000;
  display:flex;align-items:center;justify-content:center;
  overflow:hidden;
}
#pre-word{
  font-family:'Syne',sans-serif;
  font-size:clamp(52px,8vw,100px);
  font-weight:800;letter-spacing:-.03em;color:var(--bg);
  will-change:transform,opacity;
}
#pre-bar{
  position:absolute;bottom:0;left:0;
  height:2px;width:0;background:rgba(245,243,238,.3);
}

/* ── CURSOR ── */
#cur{
  width:8px;height:8px;background:var(--fg);border-radius:50%;
  position:fixed;top:0;left:0;pointer-events:none;z-index:8999;
  opacity:0;will-change:transform;
}
#cur-r{
  width:36px;height:36px;border:1px solid rgba(15,15,15,.35);border-radius:50%;
  position:fixed;top:0;left:0;pointer-events:none;z-index:8998;
  opacity:0;transition:width .4s cubic-bezier(.16,1,.3,1),height .4s cubic-bezier(.16,1,.3,1),border-color .3s;
}
#cur-r.big{width:80px;height:80px;border-color:rgba(15,15,15,.2);}
#cur-r.link{width:48px;height:48px;}

/* ── NAV ── */
#nav{
  position:fixed;top:0;left:0;right:0;z-index:500;
  height:68px;padding:0 48px;
  display:flex;align-items:center;justify-content:space-between;
  opacity:0;transform:translateY(-12px);
  transition:background .4s,backdrop-filter .4s,border-color .4s;
}
#nav.scrolled{
  background:rgba(245,243,238,.9);backdrop-filter:blur(14px);
  border-bottom:1px solid var(--border);
}
.nav-name{
  font-family:'Syne',sans-serif;font-size:15px;font-weight:700;
  letter-spacing:-.02em;color:var(--fg);text-decoration:none;
}
.nav-links{display:flex;gap:36px;list-style:none;}
.nav-links a{
  font-size:13px;font-weight:400;color:var(--fg);text-decoration:none;
  position:relative;
}
.nav-links a::after{
  content:'';position:absolute;left:0;bottom:-2px;
  width:0;height:1px;background:var(--fg);
  transition:width .3s cubic-bezier(.16,1,.3,1);
}
.nav-links a:hover::after{width:100%;}

/* ── HERO ── */
#hero{
  min-height:100vh;padding:0 48px 56px;
  display:flex;flex-direction:column;justify-content:flex-end;
  position:relative;overflow:hidden;
}
.hero-meta-top{
  position:absolute;top:90px;right:48px;
  text-align:right;opacity:0;
}
.hero-meta-top p{font-size:13px;font-weight:300;color:var(--muted);line-height:1.9;}
.hero-avail{
  display:inline-flex;align-items:center;gap:7px;
  font-size:12.5px;font-weight:400;color:var(--fg);margin-top:14px;
}
.avail-dot{
  width:7px;height:7px;border-radius:50%;background:#22C55E;
  animation:pulse 2.2s ease-in-out infinite;
}
@keyframes pulse{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(1.4);opacity:.65;}}

/* headline */
#hero-title{
  font-family:'Syne',sans-serif;
  font-size:clamp(58px,9vw,132px);
  font-weight:800;line-height:.93;letter-spacing:-.035em;
  color:var(--fg);
}
.h-line{display:block;overflow:hidden;}
.h-inner{display:block;transform:translateY(108%);}

/* hero bottom bar */
.hero-bottom{
  display:flex;align-items:flex-end;justify-content:space-between;
  margin-top:44px;padding-top:22px;border-top:1px solid var(--border);
  opacity:0;
}
.hero-sub{font-size:14px;font-weight:300;color:var(--muted);max-width:380px;line-height:1.8;}
.hero-scroll{
  display:flex;align-items:center;gap:10px;
  font-size:11.5px;font-weight:400;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);
}
.scroll-circle{
  width:38px;height:38px;border-radius:50%;border:1px solid var(--border);
  display:flex;align-items:center;justify-content:center;font-size:17px;
  animation:bob 2.6s ease-in-out infinite;
}
@keyframes bob{0%,100%{transform:translateY(0);}50%{transform:translateY(6px);}}

/* ── MARQUEE ── */
.strip{
  padding:15px 0;
  border-top:1px solid var(--border);border-bottom:1px solid var(--border);
  overflow:hidden;white-space:nowrap;
}
.strip-inner{display:inline-flex;animation:mq 24s linear infinite;}
.strip-inner span{
  font-family:'Syne',sans-serif;font-size:12.5px;font-weight:400;
  letter-spacing:.15em;text-transform:uppercase;color:var(--muted);
  padding:0 22px;
}
.strip-inner .dot{color:var(--fg);padding:0 4px;}
@keyframes mq{to{transform:translateX(-50%);}}

/* ── WORK ── */
#work{padding:96px 48px 0;}
.sec-hdr{
  display:flex;align-items:center;justify-content:space-between;
  padding-bottom:22px;border-bottom:1px solid var(--border);
  margin-bottom:0;
}
.sec-eye{
  font-size:11.5px;font-weight:400;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);
}
.sec-ct{font-family:'Syne',sans-serif;font-size:12px;font-weight:700;color:var(--muted);}
.work-list{list-style:none;}
.wi{
  display:grid;grid-template-columns:56px 1fr auto;align-items:center;
  gap:20px;padding:26px 0;border-bottom:1px solid var(--border);
  cursor:none;position:relative;overflow:hidden;
  opacity:0;transform:translateY(28px);
}
.wi::after{
  content:'';position:absolute;bottom:0;left:0;
  height:1px;width:0;background:var(--fg);
  transition:width .55s cubic-bezier(.16,1,.3,1);
}
.wi:hover::after{width:100%;}
.wi-num{
  font-size:11.5px;font-weight:400;letter-spacing:.08em;color:var(--muted);
  font-variant-numeric:tabular-nums;
}
.wi-name{
  font-family:'Syne',sans-serif;
  font-size:clamp(26px,3.6vw,50px);font-weight:700;letter-spacing:-.025em;
  color:var(--fg);transition:transform .4s cubic-bezier(.16,1,.3,1);
}
.wi:hover .wi-name{transform:translateX(10px);}
.wi-right{
  display:flex;flex-direction:column;align-items:flex-end;gap:4px;
}
.wi-type{font-size:12px;font-weight:300;color:var(--muted);}
.wi-loc{font-size:12px;font-weight:300;color:var(--muted);}
.wi-yr{
  font-family:'Syne',sans-serif;font-size:12.5px;font-weight:700;color:var(--fg);
}
.wi-arr{
  position:absolute;right:0;top:50%;
  transform:translateY(-50%) translateX(18px);
  opacity:0;font-size:18px;
  transition:transform .3s,opacity .3s;
}
.wi:hover .wi-arr{transform:translateY(-50%) translateX(0);opacity:1;}

/* ── FLOATING IMAGE MODAL ── */
#fmodal{
  position:fixed;width:340px;height:260px;
  pointer-events:none;z-index:800;
  border-radius:8px;overflow:hidden;
  opacity:0;
  will-change:left,top;
}
#fmodal-strip{
  position:absolute;width:100%;
  transition:top .5s cubic-bezier(.16,1,.3,1);
}
.fimg{
  width:340px;height:260px;
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;
}
#view-lbl{
  position:fixed;
  width:80px;height:80px;border-radius:50%;
  background:var(--fg);
  display:flex;align-items:center;justify-content:center;
  pointer-events:none;z-index:801;
  opacity:0;transform:scale(0) translate(-50%,-50%);
  will-change:left,top;
}
#view-lbl span{
  font-family:'Syne',sans-serif;font-size:11px;font-weight:700;
  letter-spacing:.12em;text-transform:uppercase;color:var(--bg);
}

/* ── ABOUT ── */
#about{
  padding:120px 48px;
  display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start;
}
.about-l{position:sticky;top:96px;}
.abt-eye{
  font-size:11.5px;font-weight:400;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);
  padding-top:18px;border-top:1px solid var(--border);margin-bottom:28px;
}
.abt-head{
  font-family:'Syne',sans-serif;font-size:clamp(32px,3.5vw,46px);
  font-weight:800;letter-spacing:-.03em;line-height:1.08;color:var(--fg);
}
.abt-body{font-size:15.5px;font-weight:300;color:var(--fg);line-height:1.88;}
.abt-body p+p{margin-top:22px;}
.abt-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:36px;}
.atag{
  font-size:12px;font-weight:400;letter-spacing:.06em;
  color:var(--fg);border:1px solid var(--border);border-radius:100px;
  padding:7px 16px;transition:background .25s,color .25s;
}
.atag:hover{background:var(--fg);color:var(--bg);}

/* ── CONTACT ── */
#contact{
  padding:80px 48px 60px;
  border-top:1px solid var(--border);
}
.c-head{
  font-family:'Syne',sans-serif;
  font-size:clamp(42px,7vw,100px);font-weight:800;
  letter-spacing:-.04em;line-height:.95;
  color:var(--fg);margin-bottom:52px;
}
.c-email{
  display:inline-flex;align-items:center;gap:10px;
  font-family:'Syne',sans-serif;
  font-size:clamp(16px,2.2vw,28px);font-weight:700;letter-spacing:-.02em;
  color:var(--fg);text-decoration:none;
  border-bottom:2px solid var(--fg);padding-bottom:3px;
  transition:opacity .25s;
}
.c-email:hover{opacity:.55;}

/* ── FOOTER ── */
footer{
  padding:28px 48px;
  display:flex;align-items:center;justify-content:space-between;
  border-top:1px solid var(--border);
}
.f-copy{font-size:12.5px;font-weight:300;color:var(--muted);}
.f-socials{display:flex;gap:28px;}
.f-socials a{
  font-size:12.5px;font-weight:400;letter-spacing:.06em;text-transform:uppercase;
  color:var(--muted);text-decoration:none;transition:color .2s;
}
.f-socials a:hover{color:var(--fg);}

/* ── RESPONSIVE ── */
@media(max-width:960px){
  #nav,#hero,.sec-hdr,#work,#contact,footer{padding-left:28px!important;padding-right:28px!important;}
  .hero-meta-top{right:28px;top:80px;}
  #about{grid-template-columns:1fr;gap:40px;padding:80px 28px;}
  .about-l{position:static;}
  #fmodal,#view-lbl{display:none;}
}
@media(max-width:640px){
  .nav-links{gap:18px;}
  .hero-meta-top{display:none;}
  .wi{grid-template-columns:36px 1fr;gap:12px;}
  .wi-right{display:none;}
  .wi-yr{display:block;}
  .hero-bottom{flex-direction:column;align-items:flex-start;gap:18px;}
  .f-socials{gap:16px;}
  footer{flex-direction:column;gap:14px;align-items:flex-start;}
}
</style>
</head>
<body>

<!-- ── PRELOADER ── -->
<div id="preloader">
  <span id="pre-word">Hello</span>
  <div id="pre-bar"></div>
</div>

<!-- ── CURSOR ── -->
<div id="cur"></div>
<div id="cur-r"></div>

<!-- ── NAV ── -->
<nav id="nav">
  <a href="#" class="nav-name">Dennis Snellenberg</a>
  <ul class="nav-links">
    <li><a href="#work">Work</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>

<!-- ── HERO ── -->
<section id="hero">
  <div class="hero-meta-top">
    <p>Freelance Designer &amp; Developer</p>
    <p>Rotterdam, The Netherlands</p>
    <div class="hero-avail">
      <div class="avail-dot"></div>
      Available for new projects
    </div>
  </div>

  <h1 id="hero-title">
    <span class="h-line"><span class="h-inner">Helping brands</span></span>
    <span class="h-line"><span class="h-inner">thrive in the</span></span>
    <span class="h-line"><span class="h-inner">digital world.</span></span>
  </h1>

  <div class="hero-bottom">
    <p class="hero-sub">Delivering tailor-made digital designs and building interactive websites from scratch. Based in The Netherlands.</p>
    <div class="hero-scroll">
      Scroll down
      <div class="scroll-circle">↓</div>
    </div>
  </div>
</section>

<!-- ── MARQUEE ── -->
<div class="strip"><div class="strip-inner" id="strip"></div></div>

<!-- ── WORK ── -->
<section id="work">
  <div class="sec-hdr">
    <span class="sec-eye">Selected Work</span>
    <span class="sec-ct">(07)</span>
  </div>
  <ul class="work-list" id="wlist"></ul>
</section>

<!-- ── FLOATING IMAGE ── -->
<div id="fmodal"><div id="fmodal-strip"></div></div>
<div id="view-lbl"><span>View</span></div>

<!-- ── ABOUT ── -->
<section id="about">
  <div class="about-l">
    <p class="abt-eye">About</p>
    <h2 class="abt-head">Creating next&#8209;level<br>digital products.</h2>
  </div>
  <div class="about-r">
    <div class="abt-body">
      <p>Dennis Snellenberg is a freelance designer and developer based in Rotterdam, The Netherlands. He helps companies from all over the world thrive in the digital world by delivering tailor-made digital designs and building interactive websites from scratch.</p>
      <p>With a sharp eye for detail and a relentless focus on craft, Dennis bridges the gap between design and code — creating experiences that are as beautiful as they are functional.</p>
      <p>Recognised by Awwwards with a Site of the Day and Honourable Mention. Jury member since 2019. Co-Founder of <strong>Osmo Supply</strong>.</p>
    </div>
    <div class="abt-tags">
      <span class="atag">UI / UX Design</span>
      <span class="atag">Web Design</span>
      <span class="atag">Interaction Design</span>
      <span class="atag">Branding</span>
      <span class="atag">GSAP</span>
      <span class="atag">Webflow</span>
      <span class="atag">Figma</span>
      <span class="atag">Next.js</span>
    </div>
  </div>
</section>

<!-- ── CONTACT ── -->
<section id="contact">
  <h2 class="c-head">Let's create<br>something<br>amazing.</h2>
  <a href="mailto:hello@dennissnellenberg.com" class="c-email">
    hello@dennissnellenberg.com &nbsp;→
  </a>
</section>

<!-- ── FOOTER ── -->
<footer>
  <p class="f-copy">© 2025 Dennis Snellenberg — Code by Dennis</p>
  <div class="f-socials">
    <a href="#">Instagram</a>
    <a href="#">Dribbble</a>
    <a href="#">LinkedIn</a>
    <a href="#">Twitter</a>
  </div>
</footer>

<script>
// ── DATA ──
const PROJECTS = [
  {n:'01',name:'Viage Casino',      loc:'Spain',           type:'Interaction & Development',year:'2024',c1:'#1C1A28',c2:'#0E0C18'},
  {n:'02',name:'Pam Pam Bali',      loc:'Bali, Indonesia', type:'Design & Development',      year:'2024',c1:'#1A2820',c2:'#0C1812'},
  {n:'03',name:'Reflektor',         loc:'United Kingdom',  type:'Design & Development',      year:'2023',c1:'#281A1A',c2:'#180A0A'},
  {n:'04',name:'Robuust',           loc:'The Netherlands', type:'Design & Development',      year:'2023',c1:'#1A1A1A',c2:'#0A0A0A'},
  {n:'05',name:'Fumi Restaurant',  loc:'Hong Kong',       type:'Design & Development',      year:'2023',c1:'#281E10',c2:'#180E04'},
  {n:'06',name:'OBNL Studio',       loc:'The Netherlands', type:'Design & Development',      year:'2022',c1:'#202028',c2:'#10101A'},
  {n:'07',name:'Drip Agency',       loc:'Australia',       type:'Interaction & Development', year:'2021',c1:'#141C28',c2:'#080E18'},
];

// ── MARQUEE ──
const words=['Freelance Designer','Web Developer','UI / UX Design','Branding','GSAP','Webflow','Interaction Design','Awwwards'];
const s=document.getElementById('strip');
let sh='';for(let i=0;i<4;i++) words.forEach(w=>{sh+=`<span>${w}</span><span class="dot">—</span>`;});
s.innerHTML=sh;

// ── WORK LIST + MODAL IMAGES ──
const wlist=document.getElementById('wlist');
const fstrip=document.getElementById('fmodal-strip');
let fhtml='';
PROJECTS.forEach((p,i)=>{
  const li=document.createElement('li');
  li.className='wi';li.dataset.i=i;
  li.innerHTML=`
    <span class="wi-num">${p.n}</span>
    <span class="wi-name">${p.name}</span>
    <div class="wi-right">
      <span class="wi-loc">${p.loc}</span>
      <span class="wi-type">${p.type}</span>
      <span class="wi-yr">${p.year}</span>
    </div>
    <span class="wi-arr">→</span>`;
  wlist.appendChild(li);
  fhtml+=`<div class="fimg" style="background:linear-gradient(160deg,${p.c1},${p.c2});">
    <span style="font-family:'Syne',sans-serif;font-size:20px;font-weight:800;letter-spacing:-.02em;color:rgba(245,243,238,.12);">${p.name}</span>
  </div>`;
});
fstrip.style.cssText='position:absolute;width:100%;';
fstrip.innerHTML=fhtml;

// ── GSAP ──
window.addEventListener('load',()=>{
  if(!window.gsap)return;
  const g=window.gsap;
  g.registerPlugin(window.ScrollTrigger);

  /* ─ PRELOADER ─ */
  const greets=['Hello','Hola','Bonjour','Hallo','Ciao','こんにちは','Olá','مرحبا'];
  const pw=document.getElementById('pre-word');
  const pb=document.getElementById('pre-bar');
  let gi=0;
  const preBar=g.to(pb,{width:'100%',duration:greets.length*.42,ease:'none'});
  const preLoop=g.timeline({repeat:0});

  greets.forEach((word,idx)=>{
    preLoop
      .call(()=>pw.textContent=word)
      .fromTo(pw,{y:'55%',opacity:0},{y:'0%',opacity:1,duration:.24,ease:'power3.out'})
      .to(pw,{y:'-55%',opacity:0,duration:.2,ease:'power3.in',delay:idx===greets.length-1?.35:.16});
  });

  preLoop.call(()=>{
    /* slide preloader up */
    g.to('#preloader',{yPercent:-100,duration:.85,ease:'power4.inOut',delay:.05});
    /* reveal hero */
    g.to('.h-inner',{y:'0%',stagger:.1,duration:1,ease:'power4.out',delay:.3});
    g.to('#nav',{opacity:1,y:0,duration:.8,ease:'power3.out',delay:.4});
    g.to('.hero-meta-top',{opacity:1,y:0,duration:.7,ease:'power3.out',delay:.65});
    g.to('.hero-bottom',{opacity:1,duration:.7,delay:.85});
  });

  /* ─ SCROLL NAV ─ */
  window.addEventListener('scroll',()=>{
    document.getElementById('nav').classList.toggle('scrolled',window.scrollY>70);
  },{passive:true});

  /* ─ WORK ITEMS REVEAL ─ */
  document.querySelectorAll('.wi').forEach((el,i)=>{
    g.to(el,{opacity:1,y:0,duration:.75,ease:'power3.out',delay:(i%3)*.08,
      scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });

  /* ─ ABOUT REVEAL ─ */
  g.fromTo('.abt-head',{opacity:0,y:40},{opacity:1,y:0,duration:.9,ease:'power3.out',
    scrollTrigger:{trigger:'#about',start:'top 80%',once:true}});
  g.fromTo('.abt-body',{opacity:0,y:28},{opacity:1,y:0,duration:.9,ease:'power3.out',delay:.12,
    scrollTrigger:{trigger:'#about',start:'top 80%',once:true}});
  g.fromTo('.abt-tags',{opacity:0,y:20},{opacity:1,y:0,duration:.8,ease:'power3.out',delay:.24,
    scrollTrigger:{trigger:'#about',start:'top 80%',once:true}});

  /* ─ CONTACT REVEAL ─ */
  g.fromTo('.c-head',{opacity:0,y:50},{opacity:1,y:0,duration:1,ease:'power3.out',
    scrollTrigger:{trigger:'#contact',start:'top 80%',once:true}});
  g.fromTo('.c-email',{opacity:0,y:20},{opacity:1,y:0,duration:.8,ease:'power3.out',delay:.2,
    scrollTrigger:{trigger:'#contact',start:'top 80%',once:true}});

  /* ─ FLOATING IMAGE MODAL ─ */
  const fmod=document.getElementById('fmodal');
  const fstripEl=document.getElementById('fmodal-strip');
  const vlbl=document.getElementById('view-lbl');
  let mx=0,my=0, fx=0,fy=0, lx=0,ly=0;

  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;},{passive:true});

  let rafId;
  (function lerpModal(){
    // fmod: slow lerp (trails behind)
    fx+=(mx-fx)*.08; fy+=(my-fy)*.08;
    fmod.style.left=(fx-170)+'px'; fmod.style.top=(fy-130)+'px';
    // view label: medium lerp
    lx+=(mx-lx)*.14; ly+=(my-ly)*.14;
    vlbl.style.left=(lx-40)+'px'; vlbl.style.top=(ly-40)+'px';
    rafId=requestAnimationFrame(lerpModal);
  })();

  document.querySelectorAll('.wi').forEach((item,i)=>{
    item.addEventListener('mouseenter',()=>{
      fstripEl.style.top=(-i*260)+'px';
      g.to(fmod,{opacity:1,scale:1,duration:.4,ease:'power3.out'});
      g.to(vlbl,{opacity:1,scale:1,duration:.35,ease:'power3.out'});
    });
    item.addEventListener('mouseleave',()=>{
      g.to(fmod,{opacity:0,scale:.9,duration:.3,ease:'power3.in'});
      g.to(vlbl,{opacity:0,scale:0,duration:.28,ease:'power3.in'});
    });
  });

  /* ─ CUSTOM CURSOR ─ */
  const cur=document.getElementById('cur');
  const curR=document.getElementById('cur-r');
  let cx=-200,cy=-200,crx=-200,cry=-200;

  document.addEventListener('mousemove',e=>{
    cx=e.clientX;cy=e.clientY;
    g.to(cur,{x:cx-4,y:cy-4,duration:.09,ease:'none'});
    cur.style.opacity=1;curR.style.opacity=1;
  },{passive:true});
  document.addEventListener('mouseleave',()=>{cur.style.opacity=0;curR.style.opacity=0;});
  document.addEventListener('mouseenter',()=>{cur.style.opacity=1;curR.style.opacity=1;});
  document.addEventListener('mousedown',()=>g.to([cur,curR],{scale:.78,duration:.12}));
  document.addEventListener('mouseup',()=>g.to([cur,curR],{scale:1,duration:.35,ease:'elastic.out(1,.5)'}));

  (function lerpRing(){
    crx+=(cx-crx-18)*.1;cry+=(cy-cry-18)*.1;
    curR.style.transform=`translate(${crx}px,${cry}px)`;
    requestAnimationFrame(lerpRing);
  })();

  document.querySelectorAll('.wi').forEach(el=>{
    el.addEventListener('mouseenter',()=>{
      curR.classList.add('big');
      cur.style.opacity=0;
    });
    el.addEventListener('mouseleave',()=>{
      curR.classList.remove('big');
      cur.style.opacity=1;
    });
  });
  document.querySelectorAll('a,button').forEach(el=>{
    el.addEventListener('mouseenter',()=>curR.classList.add('link'));
    el.addEventListener('mouseleave',()=>curR.classList.remove('link'));
  });

  /* ─ ESC ─ */
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){}});
});
</script>
</body>
</html>