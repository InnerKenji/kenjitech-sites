/* KENJITECH : démonstration de voie de péage, partagée par l'accueil (#peage) et /services/systemes-de-peage/ */
/* toll lane: vehicles, sensors and barrier driven by the selected mode */
(function(){
const el=id=>document.getElementById(id),car=el('tlCar'),arm=el('tlArm'),beam=el('tlBeam'),pay=el('tlPay'),hint=el('tlHint'),log=el('tlLog');
const NAMES={man:'Manuel',semi:'Semi-automatique',auto:'Automatique'},PLATES=['LT 482 KT','CE 731 AB','OU 225 FT','LT 905 HC','CE 118 GD','NW 640 PA'];
let mode='semi',st='gap',x=-200,V=null,wait=0,vis=false,last=0,n=0,c1=0,c2=0,tk=1041,k=0,paid=false,read=false,looped=false;
const say=(t,am)=>{const li=document.createElement('li');if(am)li.className='am';const tm=document.createElement('time');tm.textContent=new Date().toLocaleTimeString('fr-FR');li.append(tm,t);log.append(li);while(log.children.length>6)log.firstChild.remove()};
const hot=id=>{const w=el(id);w.classList.add('hot');setTimeout(()=>w.classList.remove('hot'),700)};
function lights(g){el('tlRed').setAttribute('fill',g?'#4a1d1a':'#d4483d');el('tlGreen').setAttribute('fill',g?'#2bd46f':'#16402a');hot('wLight')}
function newCar(){const truck=k%3===2;k++;V={truck,len:truck?150:84,cls:truck?2:1,ax:truck?3:2,plate:PLATES[k%PLATES.length]};
car.innerHTML=truck
?'<rect x="0" y="130" width="112" height="52" rx="4" fill="#cfd9e3"/><rect x="116" y="133" width="34" height="46" rx="6" fill="#f5a71b"/><rect x="138" y="137" width="9" height="38" rx="2" fill="#0d1a26aa"/>'
:'<rect x="0" y="136" width="84" height="40" rx="12" fill="#4fb3ff"/><rect x="50" y="140" width="16" height="32" rx="4" fill="#0d1a26aa"/><rect x="12" y="141" width="12" height="30" rx="3" fill="#0d1a2666"/>';
x=-V.len-20;st='go';paid=read=looped=false;el('tlPlate').textContent=''}
function setMode(m){mode=m;el('tlMode').textContent=NAMES[m];document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===m)));
el('tlOp').style.opacity=m==='auto'?.15:1;pay.textContent=m==='man'?'Encaisser':'Valider le paiement';say('Voie passée en mode '+NAMES[m].toLowerCase()+'.',true)}
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.m)));
function doPay(){if(st!=='stop'||paid)return;paid=true;pay.disabled=true;tk++;
say(mode==='man'?`Opérateur : classe ${V.cls} saisie, paiement encaissé, ticket n° ${tk}.`:`Opérateur : paiement validé, ticket n° ${tk} imprimé.`);open()}
pay.addEventListener('click',doPay);
function open(){lights(true);arm.classList.add('up');hot('wArm');say('Feu vert, barrière ouverte.');st='leave';hint.textContent='Passage en cours…'}
function step(dt){
if(st==='gap'){wait-=dt;if(wait<=0)newCar();return}
const front=x+V.len;
if(st==='go'){x+=150*dt;
if(!looped&&front>=300){looped=true;el('tlLoop').classList.add('on');hot('wLoop');say('Boucle : véhicule détecté.');
if(mode!=='man')say(`Classification : ${V.ax} essieux, classe ${V.cls}${V.truck?' (poids lourd)':''}.`)}
if(!read&&mode!=='man'&&front>=335){read=true;el('tlPlate').textContent=V.plate;hot('wCam');say(`LAPI : plaque ${V.plate} lue.`)}
if(front>=486){x=486-V.len;st='stop';wait=mode==='auto'?.7:(mode==='semi'?3:4.5);
if(mode==='auto'){hint.textContent='Lecture du badge…'}else{pay.disabled=false;hint.textContent=mode==='man'?'À vous : classez et encaissez.':'À vous : validez le paiement.'}}}
else if(st==='stop'){wait-=dt;if(wait<=0){
if(mode==='auto'){paid=true;tk++;say(k%2?`Badge RFID reconnu, abonnement valide, passage n° ${tk}.`:`Compte prépayé de ${V.plate} débité, ticket n° ${tk}.`);open()}else doPay()}}
else if(st==='leave'){x+=170*dt;
const cut=x<472&&x+V.len>468;beam.classList.toggle('cut',cut);if(cut)hot('wBeam');
if(x>300+70)el('tlLoop').classList.remove('on');
if(x>504){beam.classList.remove('cut');arm.classList.remove('up');lights(false);hot('wArm');n++;V.cls===1?c1++:c2++;
el('tlN').textContent=n;el('tlC1').textContent=c1;el('tlC2').textContent=c2;say('Barrière optique : passage confirmé, barrière refermée.');st='out'}}
else if(st==='out'){x+=170*dt;if(x>660){st='gap';wait=.8;hint.textContent='En attente d\'un véhicule…';el('tlPlate').textContent=''}}
car.setAttribute('transform',`translate(${x.toFixed(1)} 0)`)}
function loop(ts){if(!vis){last=0;return}const dt=last?Math.min(.1,(ts-last)/1000):0;last=ts;step(dt);requestAnimationFrame(loop)}
setMode('semi');log.innerHTML='';say('Voie 1 ouverte, mode semi-automatique.',true);wait=.3;
new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(loop)}vis=v}).observe(el('tlSvg'));
})();
