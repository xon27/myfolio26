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