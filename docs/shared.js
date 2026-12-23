/* App facts, forms and sound. Loaded after brand.js; window.SITE is written by build.py. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const FR='https://www.fretling.app/';
const APPS=[
 {id:'fretling',name:'Fretling',for:'Guitar',color:'#85D3B4',live:1,store:'https://apps.apple.com/app/id6758277302',guide:FR+'guide.html',privacy:FR+'privacy.html',
  line:'Say what you want to learn. The fretboard shows it.',
  more:'Scales, chords and triads across the whole neck, in plain language. Tap a chord and Fretling names it, then plug in through a Neural Amp Modeler amp with a looper.',
  has:['Scales, chords and triads','Names the chord you tap','Amp, looper, tuner, drums'],phone:'wide',alt:'Fretling showing the E major scale across a guitar neck'},
 {id:'harmonling',name:'Harmonling',for:'Harmony',color:'#FFACCD',live:1,store:'https://apps.apple.com/app/id6829903898',guide:FR+'harmonling/guide.html',privacy:FR+'harmonling/privacy.html',
  line:'Hear where a chord wants to go.',
  more:'A playable map of the chords in a key. Tap one to hear it and see where it usually goes, write a path through the changes, and borrow chords from outside the key.',
  has:['A map of any key','Write and hear a path','Ten short lessons'],phone:'tall',alt:'Harmonling showing the chords of C major as a map'},
 {id:'earling',name:'Earling',for:'Ear training',color:'#C2C97E',live:1,store:'https://apps.apple.com/app/id6834183645',guide:FR+'earling/guide.html',privacy:FR+'earling/privacy.html',
  line:'Hear the voices inside a chord.',
  more:'A held chord brings each voice forward in turn. Then you find one by ear and sing it back, on one path of eight modes from two notes to chords in a key.',
  has:['Eight modes, one path','Sing it back','Free practice'],phone:'tall',alt:'Earling bringing one voice of a chord forward'},
 {id:'pianoling',name:'Pianoling',for:'Piano',color:'#E0B2FF',live:0,guide:FR+'pianoling/guide.html',privacy:FR+'pianoling/privacy.html',
  line:'Say what you want to learn. The keys show it.',
  more:'Scales, chords and arpeggios on the keys, fingered for each hand. Play a chord on a MIDI keyboard and Pianoling names it.',
  has:['Fingering for both hands','Every inversion','Names chords over MIDI'],phone:'wide',alt:'Pianoling naming a C major seventh chord on a keyboard'},
 {id:'chordling',name:'Chordling',for:'Songwriting',color:'#A8CBF0',live:0,guide:FR+'chordling/guide.html',privacy:FR+'chordling/privacy.html',
  line:'Write a melody and hear the chords that fit it, and why.',
  more:'Start from a tune and get chords in the style you pick, each with its reason in plain words. Or start from the chords and build a melody over them.',
  has:['Melody to chords','Chords to melody','A reason for every chord'],phone:'wide',alt:'Chordling harmonizing a melody with a reason for each chord'}
];
const nameSvg=id=>`<svg class="name" viewBox="${NAMES[id].vb}" role="img" aria-label="${APPS.find(a=>a.id===id).name}"><path fill="currentColor" d="${NAMES[id].d}"/></svg>`;
const markSvg=`<svg class="mark" viewBox="16 16 208 208" role="img" aria-label="${SITE.name}"><path fill="currentColor" d="${MARK}"/></svg>`;
const icon=(a,s=64)=>`<img class="icon" src="assets/${a.id}.webp" width="${s}" height="${s}" alt="">`;
const shot=a=>`<picture class="shot ${a.phone}"><source media="(max-width:640px)" srcset="assets/${a.id}-phone.webp" width="${a.phone==="tall"?800:1000}" height="${a.phone==="tall"?1597:460}"><img width="1500" height="928" src="assets/${a.id}-mac.webp" alt="${a.alt}" loading="lazy"></picture>`;
const cta=a=>a.live?`<a class="btn" href="${a.store}">Get it on the App Store</a>`:`<a class="btn" href="#news" data-want="${a.id}">Tell me when it’s out</a>`;
const status=a=>a.live?'On the App Store':'Coming soon';
$$('[data-mark]').forEach(e=>e.innerHTML=markSvg);

/* ---- Forms. With no address set in build.py, a form says it isn't open yet and sends nothing. ---- */
const note=k=>SITE[k]?'':'<small>This form isn’t open yet.</small>',trap='<p hidden><input name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true"></p>';
const opts=APPS.map(a=>`<option value="${a.id}">${a.name}</option>`).join('');
const FORMS={
 support:`<form id="f-support" novalidate>${trap}
  <div class="two"><p><label for="s-name">Your name</label><input id="s-name" name="name" autocomplete="name"></p>
  <p><label for="s-email">Email</label><input id="s-email" name="email" type="email" autocomplete="email" required></p></div>
  <div class="two"><p><label for="s-app">Which app?</label><select id="s-app" name="app">${opts}<option value="studio">The studio</option></select></p>
  <p><label for="s-topic">What about?</label><select id="s-topic" name="topic"><option>Something isn’t working</option><option>A question</option><option>Purchases and Pro</option><option>An idea</option><option>Press</option></select></p></div>
  <p><label for="s-msg">Message</label><textarea id="s-msg" name="message" rows="5" required></textarea></p>
  <div class="send"><button class="btn">Send message</button>${note('support')}</div><output role="status"></output></form>`,
 news:`<form id="f-news" novalidate>${trap}
  <p><label for="n-email">Email</label><input id="n-email" name="email" type="email" autocomplete="email" required></p>
  <fieldset><legend>Send me</legend>
   <label class="chk"><input type="checkbox" id="n-news" name="wants" value="Newsletter" checked><span>The newsletter</span></label>
   <label class="chk"><input type="checkbox" id="n-pianoling" name="wants" value="Pianoling launch"><span>Pianoling’s launch</span></label>
   <label class="chk"><input type="checkbox" id="n-chordling" name="wants" value="Chordling launch"><span>Chordling’s launch</span></label>
   <label class="chk"><input type="checkbox" id="n-beta" name="wants" value="Early versions"><span>Invitations to test early versions</span></label></fieldset>
  <div class="send"><button class="btn">Subscribe</button>${note('news')}</div><output role="status"></output></form>`
};
$$('[data-form]').forEach(e=>{e.innerHTML=FORMS[e.dataset.form]});
$$('form').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault();const out=$('output',f);let bad=null;
  $$('[required]',f).forEach(i=>{const ok=i.value.trim()&&i.checkValidity();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i});
  if(bad){out.className='bad';out.textContent=bad.type==='email'?'Please enter a valid email address.':'Please write a message first.';bad.focus();return}
  if(f.id==='f-news'&&!$$('[type=checkbox]:checked',f).length){out.className='bad';out.textContent='Pick at least one thing to receive.';return}
  const news=f.id==='f-news',to=SITE[news?'news':'support'],btn=$('.btn',f);
  if(!to){out.className='bad';out.textContent=news?'Signups aren’t open yet, so your address was not saved.':'This form isn’t open yet, so your message was not sent.';return}
  btn.disabled=true;out.className='';out.textContent='Sending…';
  fetch(to,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(r=>{if(!r.ok)throw 0;
    out.className='ok';out.textContent=news?'Thank you. You’re on the list.':'Thank you. Your message is on its way.';f.reset()})
   .catch(()=>{out.className='bad';out.textContent='That didn’t go through. What you typed is still here, so please try again.'}).finally(()=>btn.disabled=false);
}));
document.addEventListener('click',e=>{const w=e.target.closest('[data-want]');if(w){const c=$('#n-'+w.dataset.want);if(c)c.checked=true}});

const FAQ=[
 ['Is the free version a trial?','No. Nothing in it expires, and nothing that is free today moves behind Pro later.'],
 ['What do I get when I buy Pro?','One purchase, no subscription. It covers every Mac, iPad and iPhone signed into your Apple Account and supports Family Sharing. You can try Pro free for 14 days first.'],
 ['Is one Pro purchase good for all the apps?','No. Each app has its own Pro unlock.'],
 ['Do the apps collect my data?','No. There is no account to make and no analytics in the apps.'],
 ['Which languages do they speak?','English and Latin American Spanish.']];
$$('[data-faq]').forEach(e=>e.innerHTML=FAQ.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join(''));
$$('[data-guides]').forEach(e=>e.innerHTML=APPS.map(a=>`<a href="${a.guide}">${icon(a,40)}<span>${a.name} guide</span></a>`).join(''));
$$('[data-legal]').forEach(e=>e.innerHTML=APPS.map(a=>`<a href="${a.privacy}">${a.name} privacy</a>`).join(''));

/* ---- Sound: a soft plucked tone, only ever started by a tap. ---- */
let ac;
function play(semi,when=0,len=1.6){
  try{ac??=new (window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  const t=ac.currentTime+when+.01,f=261.63*2**(semi/12),g=ac.createGain(),lp=ac.createBiquadFilter();
  lp.type='lowpass';lp.frequency.setValueAtTime(f*7,t);lp.frequency.exponentialRampToValueAtTime(f*1.6,t+len*.7);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+len);
  g.connect(lp).connect(ac.destination);
  [['triangle',1,1],['sine',2,.35]].forEach(([ty,m,v])=>{const o=ac.createOscillator(),k=ac.createGain();o.type=ty;o.frequency.value=f*m;k.gain.value=v;o.connect(k).connect(g);o.start(t);o.stop(t+len)});
  }catch(e){}
}
const watch=(els,fn,o)=>{const io=new IntersectionObserver(x=>x.forEach(e=>fn(e.target,e.isIntersecting,e)),o);els.forEach(e=>io.observe(e));return io};
