// tabs + transitions + shortcuts + party mode confetti + popup facts + sounds
const tabs = [...document.querySelectorAll('.tab')];
const panels = [...document.querySelectorAll('.panel')];
const confettiCanvas = document.getElementById('confetti');
const factBtn = document.getElementById('factBtn');
const partyBtn = document.getElementById('partyBtn');
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');

function activate(id){
  tabs.forEach(t=>{
    const active = t.dataset.target === id;
    t.classList.toggle('is-active', active);
  });
  panels.forEach(p=>p.classList.toggle('is-active', p.id === id));
  play('https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg');
  burst(25);
}
tabs.forEach(btn=>btn.addEventListener('click', ()=>activate(btn.dataset.target)));

document.addEventListener('keydown', e=>{
  if(!'1234567'.includes(e.key)) return;
  const idx = Number(e.key)-1;
  const id = tabs[idx]?.dataset.target;
  if(id) activate(id);
});

// popup
factBtn.addEventListener('click', ()=>{ popup.classList.remove('hidden'); play('https://actions.google.com/sounds/v1/cartoon/pop.ogg'); });
closePopup.addEventListener('click', ()=>{ popup.classList.add('hidden'); });

// audio helper
function play(url){ new Audio(url).play(); }

// ===== confetti =====
const ctx = confettiCanvas.getContext('2d');
let pieces = [], rafId=null, party=false, W=innerWidth, H=innerHeight;
function resize(){ W=innerWidth; H=innerHeight; confettiCanvas.width=W; confettiCanvas.height=H; }
addEventListener('resize', resize); resize();

function makePiece(){
  const colors = ['#ffffff','#D52B1E','#0039A6'];
  return {
    x: Math.random()*W, y: -20, s: 8+Math.random()*10, a: Math.random()*Math.PI*2,
    v: 1+Math.random()*3, r: (Math.random()>.5?1:-1)*(.02+.05*Math.random()),
    c: colors[Math.floor(Math.random()*colors.length)]
  };
}
function loop(){
  ctx.clearRect(0,0,W,H);
  pieces.forEach(p=>{
    p.y += p.v; p.a += p.r;
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.a);
    ctx.fillStyle = p.c; ctx.fillRect(-p.s/2, -p.s/4, p.s, p.s/2); ctx.restore();
  });
  pieces = pieces.filter(p=>p.y<H+40);
  if(party) while(pieces.length < 300) pieces.push(makePiece());
  if(!party && pieces.length===0){ cancelAnimationFrame(rafId); rafId=null; return; }
  rafId = requestAnimationFrame(loop);
}
function burst(n=50){
  for(let i=0;i<n;i++) pieces.push(makePiece());
  if(!rafId) rafId = requestAnimationFrame(loop);
}
partyBtn.addEventListener('click', ()=>{
  party = !party;
  partyBtn.textContent = party ? '⏹️ Stop Party' : '🎉 Party Mode';
  if(party && !rafId) rafId = requestAnimationFrame(loop);
  play('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
});

// deep link support
const initial = location.hash.replace('#','');
if (initial && document.getElementById(initial)) activate(initial);
