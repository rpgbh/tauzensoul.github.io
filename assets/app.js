const ARCANA=[
["0","The Fool","Innocence · Beginning · Trust","A step into the unknown, taken in trust. Begin lightly, without needing every answer first.","Where are you being asked to trust the path?"],
["I","The Magician","Will · Word · Creation","Will, word and tools aligned. What you name clearly, you can begin to create.","What will you consciously create?"],
["II","The High Priestess","Intuition · Silence · Mystery","Knowledge that arrives in silence. Listen beneath the noise before acting.","What does your intuition already know?"],
["III","The Empress","Fertility · Care · Abundance","The Empress is the force that makes things grow. She speaks of patient creation, of the body, of the earth, and of the ability to nurture what you love until it takes form.","What needs your steady care?"],
["IV","The Emperor","Structure · Limits · Authority","Order, limits and steady authority. Structure protects what matters.","What structure would set you free?"],
["V","The Hierophant","Tradition · Teaching · Meaning","Tradition and teaching: meaning received, tested and passed on.","What teaching are you ready to receive — or to give?"],
["VI","The Lovers","Choice · Union · Values","A choice of the heart, and union with what you truly value.","Which choice honours your values?"],
["VII","The Chariot","Direction · Discipline · Victory","Direction held with discipline. Move, and keep the reins in your hands.","Where are you truly heading?"],
["VIII","Justice","Truth · Balance · Consequence","Truth, balance and consequence. Every act returns in kind.","What needs to be weighed honestly?"],
["IX","The Hermit","Withdrawal · Wisdom · Inner light","Withdrawal in search of wisdom. The light you carry is enough for the next step.","What do you find when you step back?"],
["X","Wheel of Fortune","Cycle · Change · Destiny","The wheel turns: cycles end and begin beyond our control.","What is turning in your life now?"],
["XI","Strength","Courage · Gentle mastery · Patience","Courage as gentle mastery. Patience tames what force cannot.","Where is softness stronger than force?"],
["XII","The Hanged Man","Pause · Surrender · New perspective","A willing pause. Surrender the old view and see from another angle.","What changes if you stop pushing?"],
["XIII","Death","Ending · Transformation · Rebirth","An ending that makes rebirth possible. Let what is finished, finish.","What are you ready to release?"],
["XIV","Temperance","Measure · Alchemy · Harmony","Measure and alchemy: blending opposites into harmony, slowly.","What needs blending, not choosing?"],
["XV","The Devil","Shadow · Attachment · Awareness","Shadow and attachment brought into awareness lose their hold.","What attachment is ready to be seen?"],
["XVI","The Tower","Rupture · Truth · Liberation","Rupture that liberates. What falls was built on what is no longer true.","What truth is asking for space?"],
["XVII","The Star","Hope · Healing · Inspiration","Hope and healing after the storm. A quiet light to navigate by.","What hope will you follow?"],
["XVIII","The Moon","Dream · Unconscious · Uncertainty","Dreams and the unconscious. Not everything unclear is dangerous.","What is your dream life telling you?"],
["XIX","The Sun","Clarity · Joy · Vitality","Clarity, joy and vitality. Things seen in full light, simply.","Where can you allow more joy?"],
["XX","Judgement","Awakening · Calling · Renewal","Awakening and calling. An old life reviewed, a new one summoned.","What is calling you now?"],
["XXI","The World","Completion · Integration · Fulfilment","Completion and integration. The cycle closes, whole.","What is ready to be completed?"]];
function cardHTML(c){return `<div class="big">${c[0]}</div><h3>${c[1]}</h3><p class="muted">${c[2]}</p><p>${c[3]}</p><p><em>${c[4]}</em></p>`}
function lisbonToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function hash(s){let h=2166136261;for(const ch of s){h^=ch.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
document.addEventListener('DOMContentLoaded',()=>{
 const day=document.getElementById('card-of-day');
 if(day){const d=lisbonToday();const c=ARCANA[hash('tauzen-'+d)%22];
  const label=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
  day.innerHTML=`<p class="muted">${label}</p>`+cardHTML(c);}
 const draw=document.getElementById('draw');const out=document.getElementById('draw-result');
 if(draw&&out){draw.addEventListener('click',()=>{const c=ARCANA[Math.floor(Math.random()*22)];out.innerHTML=cardHTML(c);out.hidden=false;});}
 const deck=document.getElementById('deck');
 if(deck){const suits=[["Wands","Fire","Paus"],["Cups","Water","Taças"],["Swords","Air","Espadas"],["Pentacles","Earth","Ouros"]];
  const ranks=["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Page","Knight","Queen","King"];
  let html=ARCANA.map(c=>`<div class="mini"><div class="n">${c[0]}</div><h4>${c[1]}</h4><p>${c[2]}</p></div>`).join('');
  for(const [suit,el,pt] of suits){ranks.forEach((r,i)=>{html+=`<div class="mini"><div class="n">${i+1}</div><h4>${r} of ${suit}</h4><p>${el} · ${r}<br>${pt}</p></div>`})}
  deck.innerHTML=html;}
 const nf=document.getElementById('numerology-form');
 if(nf){nf.addEventListener('submit',e=>{e.preventDefault();
  const name=document.getElementById('full-name').value.trim();
  const dob=document.getElementById('dob').value;
  const res=document.getElementById('numerology-result');
  if(!name||!dob){res.hidden=false;res.innerHTML='<p>Enter your full name at birth and your date of birth to receive your introductory reading.</p>';return}
  const reduce=n=>{while(n>9&&n!==11&&n!==22){n=String(n).split('').reduce((a,d)=>a+ +d,0)}return n};
  const destiny=reduce(dob.replaceAll('-','').split('').reduce((a,d)=>a+ +d,0));
  const val=ch=>{const c=ch.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();return c>='A'&&c<='Z'?((c.charCodeAt(0)-65)%9)+1:0};
  const letters=name.split('').filter(ch=>val(ch)>0);
  const vowels='AEIOU';const isV=ch=>vowels.includes(ch.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase());
  const sum=arr=>reduce(arr.reduce((a,ch)=>a+val(ch),0));
  const expr=sum(letters),soul=sum(letters.filter(isV)),pers=sum(letters.filter(ch=>!isV(ch)));
  const MEAN={1:'Initiative, independence and beginning.',2:'Sensitivity, cooperation and balance.',3:'Expression, creativity and communication.',4:'Structure, work and stability.',5:'Freedom, movement and change.',6:'Care, responsibility and harmony.',7:'Reflection, study and inner search.',8:'Realisation, organisation and material mastery.',9:'Compassion, completion and universality.',11:'Intuition and inspiration — a master number.',22:'Vision built into form — a master number.'};
  res.hidden=false;
  res.innerHTML=`<p class="muted">Destiny Number</p><div class="big">${destiny}</div><p>${MEAN[destiny]||''}</p>
  <p>Expression &amp; Manifestation: <strong>${expr}</strong> — ${MEAN[expr]||''}<br>
  Soul &amp; Secret Impulse: <strong>${soul}</strong> — ${MEAN[soul]||''}<br>
  Personality &amp; Outer Posture: <strong>${pers}</strong> — ${MEAN[pers]||''}</p>
  <p class="note">Pythagorean system. The calculation is always the same for the same data.</p>`;});}
 const af=document.getElementById('astrology-form');
 if(af){af.addEventListener('submit',e=>{e.preventDefault();const r=document.getElementById('astrology-result');r.hidden=false;
  r.innerHTML='<h3>The Major Triad</h3><p>Sun · Moon · Ascendant</p><p class="note">In this static edition the chart calculation is not yet active. The complete experience calculates positions from astronomical data and the coordinates of the city of birth, with the applicable historical time zone — and says so if the city cannot be located, instead of showing an approximate result.</p>';});}
});
