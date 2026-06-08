const $ = (id)=>document.getElementById(id);
const messages = $('messages');
const terms = {
  'prebivalište':'Prebivalište je adresa na kojoj osoba trajno živi i koja se koristi za službene postupke.',
  'boravište':'Boravište je adresa na kojoj osoba privremeno boravi, ali joj to nije trajno mjesto života.',
  'mirovina':'Potvrda o mirovini je dokument kojim se dokazuje status ili iznos mirovinskog primanja.'
};
function addMsg(text, type='bot'){ const p=document.createElement('p'); p.className=type; p.textContent=text; messages.appendChild(p); messages.scrollTop=messages.scrollHeight; }
function answer(q){ const lower=q.toLowerCase(); if(lower.includes('prebivali')) return terms['prebivalište']; if(lower.includes('boravi')) return terms['boravište']; if(lower.includes('mirovin')) return terms['mirovina']; return 'Mogu Vas voditi kroz odabir usluge, objašnjenje pojmova i slanje zahtjeva. Kliknite "Pokreni vodič".'; }
$('sendChat').addEventListener('click',()=>{ const q=$('chatInput').value.trim(); if(!q) return; addMsg(q,'user'); $('chatInput').value=''; setTimeout(()=>addMsg(answer(q)),350); });
document.querySelectorAll('[data-term]').forEach(btn=>btn.addEventListener('click',()=>addMsg(terms[btn.dataset.term])));
document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{ $('documentType').value = btn.dataset.service==='rodni'?'Rodni list':btn.dataset.service==='zdravlje'?'Domovnica':'Potvrda o mirovini'; addMsg('Odabrana je usluga. Sada mogu pokazati gdje se upisuje svrha zahtjeva.'); }));
$('submitRequest').addEventListener('click',()=>{ $('status').textContent='Zahtjev je uspješno pripremljen za slanje. Osobni podaci se ne šalju vanjskim AI modelima.'; addMsg('Zahtjev je pripremljen. Provjerite podatke prije konačne predaje.'); });
const steps=[['recommended','Korak 1','Ovdje su usluge koje su najrelevantnije za korisnicu Mariju.'],['explain','Korak 2','Ovdje korisnik može dobiti jednostavno objašnjenje kompliciranog pojma.'],['formArea','Korak 3','Ovdje se popunjava zahtjev i šalje nakon provjere.']];
let step=0;
function showStep(){ document.querySelectorAll('.focus').forEach(e=>e.classList.remove('focus')); const [id,t,txt]=steps[step]; const el=$(id); el.classList.add('focus'); $('overlay').classList.remove('hidden'); $('guideTitle').textContent=t; $('guideText').textContent=txt; }
$('startGuide').addEventListener('click',()=>{step=0;showStep();});
$('nextGuide').addEventListener('click',()=>{step++; if(step>=steps.length){closeGuide(); addMsg('Vodič je završen.');} else showStep();});
function closeGuide(){ $('overlay').classList.add('hidden'); document.querySelectorAll('.focus').forEach(e=>e.classList.remove('focus')); }
$('closeGuide').addEventListener('click',closeGuide);
$('resetDemo').addEventListener('click',()=>location.reload());

// T4/T6: overlay vodic povezuje prototip i implementaciju.
