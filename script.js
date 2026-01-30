// Small confetti + modal + personalization script
const readMore = document.getElementById('readMore');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const closeModal2 = document.getElementById('closeModal2');
const modalRecipient = document.getElementById('modalRecipient');
const recipient = document.getElementById('recipient');
const senderInput = document.getElementById('sender');
const saveBtn = document.getElementById('save');
const confettiBtn = document.getElementById('confettiBtn');

// Modal toggle
function openModal(){
  modal.setAttribute('aria-hidden','false');
  modalRecipient.textContent = recipient.textContent;
}
function closeModalFn(){
  modal.setAttribute('aria-hidden','true');
}
readMore.addEventListener('click', openModal);
closeModal.addEventListener('click', closeModalFn);
closeModal2.addEventListener('click', closeModalFn);

// Save and persist sender name
saveBtn.addEventListener('click', ()=>{
  const name = senderInput.value.trim();
  if(name) localStorage.setItem('sender', name);
  saveBtn.textContent = 'Saved!';
  setTimeout(()=>saveBtn.textContent='Save name',1200);
});
// restore
const stored = localStorage.getItem('sender');
if(stored) senderInput.value = stored;

// Simple canvas confetti
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
let W, H; function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}
addEventListener('resize', resize); resize();

function rand(min,max){return Math.random()*(max-min)+min}
function Confetto(){
  this.x=rand(0,W); this.y=rand(-H,0);
  this.w=rand(6,12); this.h=rand(8,14);
  this.vx=rand(-1,1); this.vy=rand(1,4);
  this.color=['#ffadad','#ffd6a5','#fdffb6','#caffbf','#9bf6ff'][Math.floor(rand(0,5))];
  this.tilt = rand(-0.4,0.4);
}
Confetto.prototype.update=function(){this.x+=this.vx;this.y+=this.vy;this.tilt+=0.02; if(this.y>H){this.y=rand(-50,0);this.x=rand(0,W)} }
Confetto.prototype.draw=function(){ctx.save();ctx.translate(this.x,this.y);ctx.rotate(this.tilt);ctx.fillStyle=this.color;ctx.fillRect(-this.w/2,-this.h/2,this.w,this.h);ctx.restore();}

let confetti=[];
for(let i=0;i<80;i++) confetti.push(new Confetto());
let anim=null;
function render(){ctx.clearRect(0,0,W,H);for(let c of confetti){c.update();c.draw()}anim=requestAnimationFrame(render)}

confettiBtn.addEventListener('click', ()=>{
  if(!anim){render(); confettiBtn.textContent='Stop confetti';} else {cancelAnimationFrame(anim); anim=null; ctx.clearRect(0,0,W,H); confettiBtn.textContent='Make it rain confetti 🎉'}
});

// Quick personalization by clicking the title
recipient.addEventListener('click', ()=>{
  const name = prompt('Who is this for?', recipient.textContent==='[Name]'? '': recipient.textContent);
  if(name){recipient.textContent = name; modalRecipient.textContent = name}
});

// Accessibility: close modal on escape
addEventListener('keydown', e=>{ if(e.key==='Escape') closeModalFn(); });
