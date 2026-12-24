/* Decor des fetes de fin d'annee (KENJITECH + SoftWEIGHT, toutes les pages).
   - guirlande lumineuse accrochee sous la barre de menu
   - legere neige sur le haut de la page (bloc bleu)
   - bandeau de voeux en bas de l'ecran, fermable
   S'affiche du 1er decembre au 10 janvier, puis s'efface tout seul.
   Message : « Joyeux Noel » jusqu'au 26/12, « Bonnes fetes » du 27 au 31/12,
   « Bonne annee » du 1er au 10 janvier.
   Apercu d'une autre date : ajouter ?noel=AAAA-MM-JJ a l'adresse. */
(function(){
'use strict';
var q=/[?&]noel=([0-9-]+)/.exec(location.search);
var now=q?new Date(q[1]+'T12:00:00'):new Date();
if(isNaN(now))now=new Date();
var m=now.getMonth()+1,d=now.getDate(),y=now.getFullYear();
if(!((m===12)||(m===1&&d<=10)))return;
var newYear=m===12?y+1:y, oldYear=newYear-1;
var phase=m===1?'an':(d<=26?'noel':'fetes');
var sw=/^\/softweight(\/|$)/.test(location.pathname);
var en=/^\/softweight\/en(\/|$)/.test(location.pathname);
var team=sw?'SoftWEIGHT et KENJITECH':'KENJITECH';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

var T;
if(en){
  T={noel:['Merry Christmas!','and happy holidays. The '+team+' team thanks you for your trust in '+oldYear+'.'],
     fetes:['Happy holidays!','Thank you for your trust in '+oldYear+'. May '+newYear+' weigh heavy in success!'],
     an:['Happy New Year '+newYear+'!','May '+newYear+' weigh heavy in success. Best wishes from the '+team+' team.']}[phase];
}else{
  T={noel:['Joyeux Noël !','et bonnes fêtes de fin d’année. Toute l’équipe '+team+' vous remercie pour votre confiance en '+oldYear+'.'],
     fetes:['Bonnes fêtes de fin d’année !','Merci pour votre confiance en '+oldYear+'. Que '+newYear+' pèse lourd en réussites !'],
     an:['Bonne et heureuse année '+newYear+' !','Que '+newYear+' pèse lourd en réussites. Toute l’équipe '+team+' vous présente ses meilleurs vœux.']}[phase];
}

var css=''+
'.xg{position:absolute;left:0;right:0;top:100%;height:30px;pointer-events:none;overflow:visible;z-index:1}'+
'.xg svg{position:absolute;left:0;top:-2px;width:100%;height:20px;overflow:visible}'+
'.xg i{position:absolute;width:9px;height:14px;margin-left:-4.5px;border-radius:50% 50% 48% 48%/40% 40% 60% 60%;background:var(--c);box-shadow:0 0 6px 1px var(--c),0 0 14px 2px var(--c);transform-origin:50% -3px;animation:xgBlink 2.6s ease-in-out infinite,xgSway 4s ease-in-out infinite;animation-delay:var(--dl),var(--ds)}'+
'.xg i:before{content:"";position:absolute;left:2px;top:-4px;width:5px;height:5px;border-radius:1px;background:#d9dee5;box-shadow:inset 0 -1px 0 #8a97a6}'+
'@keyframes xgBlink{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.35;box-shadow:0 0 2px 0 var(--c);filter:brightness(.8)}}'+
'@keyframes xgSway{0%,100%{rotate:-6deg}50%{rotate:6deg}}'+
'.xs{position:absolute;left:0;top:0;width:100%;pointer-events:none;z-index:45}'+
'.xb{position:fixed;left:16px;bottom:16px;z-index:80;max-width:min(430px,calc(100vw - 32px));display:flex;gap:14px;align-items:center;padding:14px 44px 14px 14px;border-radius:16px;color:#fff;'+
'background:linear-gradient(135deg,#023D6E 0%,#012A4C 100%);border:1px solid #F5A71B88;box-shadow:0 14px 40px #01142680,0 0 0 4px #F5A71B1f;font-size:14px;line-height:1.4;'+
'transform:translateY(140%);opacity:0;transition:transform .7s cubic-bezier(.2,.9,.25,1.2),opacity .5s}'+
'.xb.on{transform:none;opacity:1}'+
'.xb b{display:block;font-size:17px;letter-spacing:.2px;color:#F5A71B;margin-bottom:2px}'+
'.xb p{margin:0;color:#e8eef5;font-size:13.5px}'+
'.xb svg{flex:0 0 58px;width:58px;height:64px;overflow:visible}'+
'.xb .orn{transform-origin:29px 2px;animation:xbSwing 3s ease-in-out infinite}'+
'.xb .tw{animation:xbTw 1.8s ease-in-out infinite}.xb .tw2{animation-delay:.9s}'+
'@keyframes xbSwing{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}'+
'@keyframes xbTw{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1)}}'+
'.xb button{position:absolute;top:8px;right:8px;width:28px;height:28px;border:0;border-radius:50%;background:#ffffff14;color:#fff;font-size:18px;line-height:28px;cursor:pointer;padding:0}'+
'.xb button:hover{background:#F5A71B;color:#012A4C}'+
'.xb:before{content:"";position:absolute;inset:0;border-radius:16px;pointer-events:none;background:linear-gradient(110deg,transparent 30%,#ffffff22 45%,transparent 60%) -200% 0/250% 100% no-repeat;animation:xbShine 5s ease-in-out 1.5s infinite}'+
'@keyframes xbShine{0%{background-position:-200% 0}40%,100%{background-position:200% 0}}'+
'@media (max-width:600px){.xb{left:10px;right:10px;bottom:10px;max-width:none;padding:11px 40px 11px 11px;gap:10px}.xb svg{flex-basis:44px;width:44px;height:50px}.xb b{font-size:15px}.xb p{font-size:12.5px}}'+
'@media (prefers-reduced-motion:reduce){.xg i,.xb .orn,.xb .tw,.xb:before{animation:none}}'+
'@media print{.xg,.xs,.xb{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function ready(f){if(document.readyState!=='loading')f();else document.addEventListener('DOMContentLoaded',f);}

ready(function(){
  /* ---- guirlande ---- */
  var hdr=document.querySelector('header.top')||document.querySelector('header');
  var g=document.createElement('div');g.className='xg';g.setAttribute('aria-hidden','true');
  if(hdr){if(getComputedStyle(hdr).position==='static')hdr.style.position='relative';hdr.appendChild(g);}
  else{g.style.position='fixed';g.style.top='0';document.body.appendChild(g);}
  var cols=['#F5A71B','#E8413C','#1D8A52','#FFFFFF','#4FB3FF'];
  function drawG(){
    var w=g.clientWidth||innerWidth,step=w<600?46:62,n=Math.max(4,Math.round(w/step)),sp=w/n,dip=9,
        path='M0 2',bulbs='';
    for(var k=0;k<n;k++){var x0=k*sp,x1=x0+sp;path+=' Q'+(x0+sp/2).toFixed(1)+' '+(2+dip*2)+' '+x1.toFixed(1)+' 2';}
    for(k=0;k<n;k++){var cx=k*sp+sp/2,cy=2+dip; /* point bas de l'arc */
      bulbs+='<i style="left:'+cx.toFixed(1)+'px;top:'+(cy+1)+'px;--c:'+cols[k%cols.length]+';--dl:'+((k%4)*0.65).toFixed(2)+'s;--ds:'+(-(k%5)*0.8).toFixed(1)+'s"></i>';}
    g.innerHTML='<svg viewBox="0 0 '+w+' 20" preserveAspectRatio="none"><path d="'+path+'" fill="none" stroke="#1b4d36" stroke-width="2"/><path d="'+path+'" fill="none" stroke="#2f7a52" stroke-width="1" stroke-dasharray="3 4"/></svg>'+bulbs;
  }
  drawG();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(drawG,150);});

  /* ---- neige legere sur le haut de page ---- */
  if(!reduce){
    var cv=document.createElement('canvas');cv.className='xs';cv.setAttribute('aria-hidden','true');
    document.body.appendChild(cv);
    var cx2=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2),W,H,fl=[],run=true,raf;
    function size(){W=innerWidth;H=Math.round(innerHeight*1.05);cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';cx2.setTransform(dpr,0,0,dpr,0,0);
      var want=W<600?22:46;while(fl.length<want)fl.push(mk(true));fl.length=want;}
    function mk(any){var gold=Math.random()<.22;return{x:Math.random()*W,y:any?Math.random()*H:-8,r:gold?1.2+Math.random()*1.4:1.3+Math.random()*2.4,
      v:.25+Math.random()*.6,a:Math.random()*6.3,s:.004+Math.random()*.01,o:.35+Math.random()*.5,gold:gold};}
    function tick(){
      cx2.clearRect(0,0,W,H);
      for(var i=0;i<fl.length;i++){var f=fl[i];f.y+=f.v;f.a+=f.s;f.x+=Math.sin(f.a)*.35;
        if(f.y>H+6){fl[i]=mk(false);continue;}
        var fade=Math.min(1,(H-f.y)/(H*.35));
        cx2.globalAlpha=f.o*Math.max(0,fade);
        cx2.fillStyle=f.gold?'#F5C35B':'#EAF4FF';
        cx2.beginPath();cx2.arc(f.x,f.y,f.r,0,6.283);cx2.fill();}
      raf=requestAnimationFrame(loop);
    }
    function loop(){if(run)tick();else raf=0;}
    function check(){var vis=!document.hidden&&scrollY<H;if(vis&&!run){run=true;if(!raf)raf=requestAnimationFrame(loop);}else if(!vis)run=false;}
    size();raf=requestAnimationFrame(loop);
    addEventListener('resize',function(){size();});
    addEventListener('scroll',check,{passive:true});document.addEventListener('visibilitychange',check);
  }

  /* ---- bandeau de voeux ---- */
  var KEY='kjt-noel-'+phase+'-'+newYear;
  try{if(sessionStorage.getItem(KEY))return;}catch(e){}
  var b=document.createElement('aside');b.className='xb';b.setAttribute('role','note');
  b.setAttribute('aria-label',T[0]);
  b.innerHTML='<svg viewBox="0 0 58 64" aria-hidden="true">'+
    '<g class="orn"><line x1="29" y1="0" x2="29" y2="16" stroke="#d9dee5" stroke-width="1.2"/>'+
    '<rect x="24" y="14" width="10" height="7" rx="1.5" fill="#d9dee5"/>'+
    '<circle cx="29" cy="40" r="19" fill="#F5A71B"/><circle cx="29" cy="40" r="19" fill="url(#xbG)"/>'+
    '<path d="M11 36q18 7 36 0" stroke="#023D6E" stroke-width="2.4" fill="none"/>'+
    '<path d="M12 45q17 6 34 0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8"/>'+
    '<text x="29" y="44" text-anchor="middle" font-size="9" font-weight="800" fill="#012A4C" font-family="Arial,sans-serif">'+(phase==='noel'?'25':newYear)+'</text>'+
    '<ellipse cx="22" cy="31" rx="5" ry="3" fill="#fff" opacity=".45" transform="rotate(-30 22 31)"/></g>'+
    '<g fill="#fff"><path class="tw" style="transform-origin:5px 10px" d="M5 4l1.2 4.8L11 10l-4.8 1.2L5 16l-1.2-4.8L-1 10l4.8-1.2z"/>'+
    '<path class="tw tw2" style="transform-origin:53px 56px" d="M53 51l.9 3.6 3.6.9-3.6.9-.9 3.6-.9-3.6-3.6-.9 3.6-.9z"/></g>'+
    '<defs><radialGradient id="xbG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#A86A00" stop-opacity=".35"/></radialGradient></defs></svg>'+
    '<div><b>'+T[0]+'</b><p>'+T[1]+'</p></div>'+
    '<button type="button" aria-label="'+(en?'Close':'Fermer')+'">×</button>';
  document.body.appendChild(b);
  b.querySelector('button').addEventListener('click',function(){
    b.classList.remove('on');try{sessionStorage.setItem(KEY,'1');}catch(e){}
    setTimeout(function(){b.remove();},700);});
  /* apres l'ecran d'ouverture du site */
  setTimeout(function(){b.classList.add('on');},2600);
});
})();
