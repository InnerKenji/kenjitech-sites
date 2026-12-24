/* Decor des fetes de fin d'annee, theme high-tech (KENJITECH + SoftWEIGHT, toutes les pages).
   Charge dans le <head> SANS defer : le style est en place avant le premier affichage,
   et le decor est construit des que la page est lue, en meme temps que le reste.
   - ecran de chargement raccourci et decore (arc de LED + message, en CSS pur)
   - guirlande « circuit » sous la barre de menu : LED en vague + impulsions de donnees
   - decorations high-tech suspendues dans le bloc du haut (puce, boules a circuits, etoile LED,
     afficheur de pesage), parallaxe au defilement et a la souris
   - neige numerique en 3 plans de profondeur (flocons-circuits, bits 0/1), parallaxe
   - etincelles derriere le curseur (ordinateur)
   - bandeau de voeux : sapin-circuit + afficheur LCD facon indicateur de pesage
   Tout est dessine en code (aucune image a telecharger) et s'arrete hors ecran.
   Actif du 1er decembre au 10 janvier, puis s'efface tout seul.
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
var path=location.pathname;
var sw=/^\/softweight(\/|$)/.test(path);
var en=/^\/softweight\/en(\/|$)/.test(path);
var team=sw?'SoftWEIGHT et KENJITECH':'KENJITECH';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches;
var mono='var(--f-mono,"Share Tech Mono",ui-monospace,Consolas,monospace)';
var A='#F5A71B',NAVY='#023D6E',DEEP='#012A4C',GREEN='#1D8A52',LCD='#7dffb0';
var cols=[A,'#E8413C',GREEN,'#FFFFFF','#4FB3FF'];

var T,LCDTXT,BOOT;
if(en){
  T={noel:['Merry Christmas!','and happy holidays. The '+team+' team thanks you for your trust in '+oldYear+'.'],
     fetes:['Happy holidays!','Thank you for your trust in '+oldYear+'. May '+newYear+' weigh heavy in success!'],
     an:['Happy New Year '+newYear+'!','May '+newYear+' weigh heavy in success. Best wishes from the '+team+' team.']}[phase];
  LCDTXT='MERRY CHRISTMAS ✦ HAPPY NEW YEAR '+newYear+' ✦ ';
  BOOT={noel:'✦ MERRY CHRISTMAS ✦',fetes:'✦ HAPPY HOLIDAYS ✦',an:'✦ HAPPY '+newYear+' ✦'}[phase];
}else{
  T={noel:['Joyeux Noël !','et bonnes fêtes de fin d’année. Toute l’équipe '+team+' vous remercie pour votre confiance en '+oldYear+'.'],
     fetes:['Bonnes fêtes de fin d’année !','Merci pour votre confiance en '+oldYear+'. Que '+newYear+' pèse lourd en réussites !'],
     an:['Bonne et heureuse année '+newYear+' !','Que '+newYear+' pèse lourd en réussites. Toute l’équipe '+team+' vous présente ses meilleurs vœux.']}[phase];
  LCDTXT=(phase==='an'?'BONNE ANNÉE '+newYear+' ✦ MEILLEURS VŒUX ✦ ':'JOYEUX NOËL ✦ BONNES FÊTES ✦ BONNE ANNÉE '+newYear+' ✦ ');
  BOOT={noel:'✦ JOYEUX NOËL ✦',fetes:'✦ BONNES FÊTES ✦',an:'✦ BONNE ANNÉE '+newYear+' ✦'}[phase];
}

/* arc de LED de l'ecran de chargement : SVG anime en image de fond (aucun telechargement) */
var arc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 48"><style>circle{animation:a .9s ease-in-out infinite alternate}@keyframes a{from{opacity:.25}to{opacity:1}}</style><path d="M5 6 Q115 58 225 6" fill="none" stroke="#2f7a52" stroke-width="1.6"/>';
for(var k=0;k<11;k++){var t=k/10,ax=(1-t)*(1-t)*5+2*(1-t)*t*115+t*t*225,ay=(1-t)*(1-t)*6+2*(1-t)*t*58+t*t*6;
  arc+='<circle cx="'+ax.toFixed(1)+'" cy="'+(ay+4).toFixed(1)+'" r="3.8" fill="'+cols[k%5]+'" style="animation-delay:'+(k*.08).toFixed(2)+'s"/>';}
arc+='</svg>';
var arcUri='url("data:image/svg+xml,'+encodeURIComponent(arc)+'")';

var css=''+
'#boot{animation:bootOut .35s ease '+(sw?'1.35s':'1s')+' forwards!important}'+
'#boot>div::before{content:"";display:block;width:230px;height:48px;margin:0 auto 8px;background:'+arcUri+' center/contain no-repeat;filter:drop-shadow(0 0 6px #F5A71B66)}'+
'#boot>div::after{content:'+JSON.stringify(BOOT)+';display:block;text-align:center;margin-top:16px;font:600 .82rem/1 '+mono+';letter-spacing:.3em;color:'+A+';text-shadow:0 0 12px #F5A71B88;animation:xIn .5s ease .15s both}'+
'@keyframes xIn{from{opacity:0;letter-spacing:.8em}to{opacity:1}}'+
'@keyframes xLed{from{opacity:.25}to{opacity:1}}'+
/* guirlande */
'.xg{position:absolute;left:0;right:0;top:100%;height:30px;pointer-events:none;overflow:visible;z-index:1}'+
'.xg svg{position:absolute;left:0;top:-1px;width:100%;height:22px;overflow:visible}'+
'.xg i{position:absolute;width:8px;height:12px;margin-left:-4px;border-radius:3px 3px 5px 5px;background:var(--c);box-shadow:0 0 5px 1px var(--c),0 0 14px 3px var(--c);transform-origin:50% -4px;animation:xgBlink 1.8s ease-in-out infinite,xgSway 4s ease-in-out infinite;animation-delay:var(--dl),var(--ds)}'+
'.xg i:before{content:"";position:absolute;left:1px;top:-5px;width:6px;height:5px;border-radius:1px;background:#c9d3de;box-shadow:inset 0 -2px 0 #6f7f90}'+
'.xg i:after{content:"";position:absolute;left:2px;top:2px;width:2px;height:4px;border-radius:2px;background:#ffffffaa}'+
'@keyframes xgBlink{0%,100%{opacity:1;filter:brightness(1.2)}50%{opacity:.28;box-shadow:0 0 2px 0 var(--c);filter:brightness(.75)}}'+
'@keyframes xgSway{0%,100%{rotate:-7deg}50%{rotate:7deg}}'+
/* decorations suspendues */
'.hero>.wrap{position:relative;z-index:1}'+
'.xh{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}'+
'.xo{position:absolute;top:0;will-change:transform}'+
'.xo .xsw{transform-origin:50% 0;animation:xSwing var(--t,5s) ease-in-out infinite;animation-delay:var(--d,0s)}'+
'.xo .xstr{display:block;margin:0 auto;width:1px;background:linear-gradient(#ffffff10,#ffffff80)}'+
'.xo svg{display:block;margin:0 auto;overflow:visible;filter:drop-shadow(0 10px 16px #0008)}'+
'.xo .xled{animation:xLed 1.1s ease-in-out infinite alternate}'+
'.xo .xfl{stroke-dasharray:6 60;animation:xFlow 2.4s linear infinite}'+
'@keyframes xSwing{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}'+
'@keyframes xFlow{to{stroke-dashoffset:-66}}'+
'.xs{position:absolute;left:0;top:0;width:100%;pointer-events:none}'+
'.xc{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:89}'+
/* bandeau */
'.xb{position:fixed;left:16px;bottom:16px;z-index:80;max-width:min(450px,calc(100vw - 32px));display:flex;gap:14px;align-items:center;padding:14px 44px 14px 14px;border-radius:16px;color:#fff;'+
'background:linear-gradient(135deg,'+NAVY+' 0%,'+DEEP+' 100%);border:1px solid #F5A71B88;box-shadow:0 14px 40px #01142680,0 0 0 4px #F5A71B1f;font-size:14px;line-height:1.4;'+
'transform:translateY(140%);opacity:0;transition:transform .7s cubic-bezier(.2,.9,.25,1.2),opacity .5s}'+
'.xb.on{transform:none;opacity:1}'+
'.xb b{display:block;font-size:17px;letter-spacing:.2px;color:'+A+';margin-bottom:5px}'+
'.xb p{margin:6px 0 0;color:#e8eef5;font-size:13px}'+
'.xb .tree{flex:0 0 62px;width:62px;height:78px;overflow:visible}'+
'.xb .tree .n{animation:xLed .8s ease-in-out infinite alternate}'+
'.xb .tree .st{transform-box:fill-box;transform-origin:center;animation:xStar 2.4s ease-in-out infinite}'+
'@keyframes xStar{0%,100%{transform:scale(.85) rotate(0)}50%{transform:scale(1.15) rotate(36deg)}}'+
'.xb .lcd{position:relative;overflow:hidden;background:#04110a;border-radius:6px;padding:4px 0;box-shadow:inset 0 0 0 1px #ffffff1f,inset 0 0 14px #000}'+
'.xb .lcd span{display:inline-block;white-space:nowrap;font:15px/1.1 '+mono+';letter-spacing:.12em;color:'+LCD+';text-shadow:0 0 8px #7dffb099;animation:xMq 16s linear infinite;padding-left:8px}'+
'@keyframes xMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}'+
'.xb button{position:absolute;top:8px;right:8px;width:28px;height:28px;border:0;border-radius:50%;background:#ffffff14;color:#fff;font-size:18px;line-height:28px;cursor:pointer;padding:0}'+
'.xb button:hover{background:'+A+';color:'+DEEP+'}'+
'.xb:before{content:"";position:absolute;inset:0;border-radius:16px;pointer-events:none;background:linear-gradient(110deg,transparent 30%,#ffffff22 45%,transparent 60%) -200% 0/250% 100% no-repeat;animation:xbShine 5s ease-in-out 1.5s infinite}'+
'@keyframes xbShine{0%{background-position:-200% 0}40%,100%{background-position:200% 0}}'+
'@media (max-width:600px){.xb{left:10px;right:10px;bottom:10px;max-width:none;padding:10px 40px 10px 10px;gap:10px}.xb .tree{flex-basis:46px;width:46px;height:58px}.xb b{font-size:15px;margin-bottom:4px}.xb p{font-size:12px}.xb .lcd span{font-size:13px}}'+
'@media (prefers-reduced-motion:reduce){.xg i,.xo .xsw,.xo .xled,.xo .xfl,.xb .tree *,.xb .lcd span,.xb:before{animation:none}}'+
'@media print{.xg,.xs,.xb,.xh,.xc{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function ready(f){if(document.readyState!=='loading')f();else document.addEventListener('DOMContentLoaded',f);}
function rnd(a,b){return a+Math.random()*(b-a);}

/* ---------- decorations high-tech (SVG) ---------- */
var svgs={
  bauble:function(c1,c2,id){return '<svg width="54" height="64" viewBox="0 0 54 64">'+
    '<defs><radialGradient id="g'+id+'" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></radialGradient>'+
    '<clipPath id="c'+id+'"><circle cx="27" cy="38" r="24"/></clipPath></defs>'+
    '<rect x="21" y="6" width="12" height="9" rx="2" fill="#c9d3de"/><path d="M23 6V0M27 6V0M31 6V0" stroke="#c9d3de" stroke-width="1.2"/>'+
    '<circle cx="27" cy="38" r="24" fill="url(#g'+id+')"/>'+
    '<g clip-path="url(#c'+id+')" fill="none" stroke="#ffffffb0" stroke-width="1.3">'+
      '<path d="M3 30h12l6 6h12l5-5h14"/><path class="xfl" stroke="#fff" stroke-width="2.2" d="M3 30h12l6 6h12l5-5h14"/>'+
      '<path d="M5 46h9l5-5h7M33 52v-7l6-5h12M20 16v8l-6 6M36 15v7l5 4"/></g>'+
    '<g fill="#fff"><circle cx="15" cy="30" r="2"/><circle cx="33" cy="36" r="2"/><circle cx="26" cy="41" r="2"/><circle cx="39" cy="40" r="2"/></g>'+
    '<circle class="xled" cx="41" cy="26" r="2.4" fill="'+LCD+'"/>'+
    '<ellipse cx="18" cy="27" rx="6" ry="3.2" fill="#fff" opacity=".35" transform="rotate(-35 18 27)"/></svg>';},
  chip:function(){var p='';for(var i=0;i<5;i++){var o=15+i*7;p+='M'+o+' 4v6M'+o+' 48v6M4 '+o+'h6M48 '+o+'h6';}
    return '<svg width="58" height="58" viewBox="0 0 58 58"><path d="M29 0v4" stroke="#c9d3de" stroke-width="1.2"/><path d="'+p+'" stroke="#c9d3de" stroke-width="2.2" stroke-linecap="round"/>'+
    '<rect x="9" y="9" width="40" height="40" rx="5" fill="'+DEEP+'" stroke="'+A+'" stroke-width="1.6"/>'+
    '<rect x="15" y="15" width="28" height="28" rx="3" fill="#04110a" stroke="#ffffff30"/>'+
    '<text x="29" y="27" text-anchor="middle" font-size="7.5" font-family="Share Tech Mono,monospace" fill="'+LCD+'">KJT</text>'+
    '<text x="29" y="37" text-anchor="middle" font-size="8.5" font-family="Share Tech Mono,monospace" fill="'+A+'">'+newYear+'</text>'+
    '<circle class="xled" cx="13" cy="13" r="1.8" fill="'+A+'"/></svg>';},
  star:function(){var pts=[],i;for(i=0;i<10;i++){var r=i%2?10:24,a=-Math.PI/2+i*Math.PI/5;pts.push((28+r*Math.cos(a)).toFixed(1)+','+(28+r*Math.sin(a)).toFixed(1));}
    var leds='';for(i=0;i<10;i+=2){var p=pts[i].split(',');leds+='<circle class="xled" style="animation-delay:'+(i*.11).toFixed(2)+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="2.6" fill="#fff"/>';}
    return '<svg width="56" height="56" viewBox="0 0 56 56"><polygon points="'+pts.join(' ')+'" fill="#F5A71B33" stroke="'+A+'" stroke-width="2" stroke-linejoin="round"/>'+
    '<polygon class="xfl" points="'+pts.join(' ')+'" fill="none" stroke="#fff" stroke-width="2"/>'+leds+'<circle cx="28" cy="28" r="4" fill="'+A+'"/></svg>';},
  scale:function(){return '<svg width="64" height="44" viewBox="0 0 64 44"><rect x="2" y="2" width="60" height="34" rx="6" fill="'+DEEP+'" stroke="'+A+'" stroke-width="1.5"/>'+
    '<rect x="7" y="7" width="50" height="18" rx="3" fill="#04110a"/>'+
    '<text x="32" y="21" text-anchor="middle" font-size="12" font-family="Share Tech Mono,monospace" fill="'+LCD+'">'+(phase==='an'?newYear:'25.12')+'</text>'+
    '<circle class="xled" cx="12" cy="30" r="1.8" fill="'+GREEN+'"/><circle cx="20" cy="30" r="1.8" fill="#ffffff55"/><rect x="40" y="28" width="16" height="4" rx="2" fill="'+A+'"/>'+
    '<rect x="14" y="36" width="6" height="6" fill="#c9d3de"/><rect x="44" y="36" width="6" height="6" fill="#c9d3de"/></svg>';}
};

ready(function(){
  var hdr=document.querySelector('header.top')||document.querySelector('header');
  var boot=document.getElementById('boot');
  if(boot)setTimeout(function(){if(boot.parentNode)boot.remove();},sw?1800:1450);

  /* ---- guirlande circuit ---- */
  var g=document.createElement('div');g.className='xg';g.setAttribute('aria-hidden','true');
  if(hdr){if(getComputedStyle(hdr).position==='static')hdr.style.position='relative';hdr.appendChild(g);}
  else{g.style.position='fixed';g.style.top='0';document.body.appendChild(g);}
  function drawG(){
    var w=g.clientWidth||innerWidth,step=w<600?40:54,n=Math.max(5,Math.round(w/step)),sp=w/n,dip=8,p='M0 2',bulbs='',k;
    for(k=0;k<n;k++){var x0=k*sp,x1=x0+sp;p+=' Q'+(x0+sp/2).toFixed(1)+' '+(2+dip*2)+' '+x1.toFixed(1)+' 2';}
    for(k=0;k<n;k++)bulbs+='<i style="left:'+(k*sp+sp/2).toFixed(1)+'px;top:'+(3+dip)+'px;--c:'+cols[k%cols.length]+';--dl:'+(k*0.12%1.8).toFixed(2)+'s;--ds:'+(-(k%5)*0.8).toFixed(1)+'s"></i>';
    var dur=Math.max(4,w/260),pul='';
    if(!reduce)for(k=0;k<3;k++)pul+='<circle r="2.2" fill="#fff" style="filter:drop-shadow(0 0 4px '+A+')"><animateMotion dur="'+dur.toFixed(1)+'s" begin="'+(k*dur/3).toFixed(2)+'s" repeatCount="indefinite" path="'+p+'"/></circle>';
    g.innerHTML='<svg viewBox="0 0 '+w+' 22" preserveAspectRatio="none"><path d="'+p+'" fill="none" stroke="#0f3b2a" stroke-width="2.4"/><path d="'+p+'" fill="none" stroke="'+GREEN+'" stroke-width="1" stroke-dasharray="2 5"/>'+pul+'</svg>'+bulbs;
  }
  drawG();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(drawG,150);});

  /* ---- bloc du haut : decorations suspendues + neige numerique ---- */
  var hero=document.querySelector('section.hero')||document.querySelector('main section');
  var heroVisible=true,mx=0,my=0;
  if(hero){
    if(getComputedStyle(hero).position==='static')hero.style.position='relative';
    var layer=document.createElement('div');layer.className='xh';layer.setAttribute('aria-hidden','true');
    hero.insertBefore(layer,hero.firstChild);
    var W0=innerWidth,small=W0<700;
    /* [x en % de largeur, longueur du fil, motif, profondeur de parallaxe] */
    var spec=small?[[90,40,'star',.35],[76,22,'bauble',.2],[60,30,'chip',.15]]:
      [[95.5,40,'star',.45],[89,110,'bauble',.3],[82.5,22,'chip',.2],[76.5,150,'bauble2',.38],[70.5,58,'scale',.25]];
    if(!small&&W0>1250)spec.push([3.2,80,'bauble',.32],[7.6,20,'star',.22]);
    var top0=hdr?hdr.offsetHeight:0,obs=[];
    spec.forEach(function(s,i){
      var el=document.createElement('div');el.className='xo';
      var art=s[2]==='bauble'?svgs.bauble('#ffd27a',A,'a'+i):s[2]==='bauble2'?svgs.bauble('#5fb2ff','#0b5a9e','b'+i):svgs[s[2]]();
      el.innerHTML='<div class="xsw" style="--t:'+(4+i%3*1.2)+'s;--d:-'+(i*.7)+'s"><span class="xstr" style="height:'+(top0+s[1])+'px"></span>'+art+'</div>';
      el.style.left='calc('+s[0]+'% - 30px)';
      if(small)el.firstChild.style.scale='.75';
      layer.appendChild(el);obs.push([el,s[3]]);
    });

    if(!reduce){
      var dpr=Math.min(devicePixelRatio||1,2);
      var sprite=function(sz,fn){var c=document.createElement('canvas');c.width=c.height=Math.ceil(sz*dpr);var x=c.getContext('2d');x.scale(dpr,dpr);fn(x,sz);return c;};
      var flake=function(col,sz){return sprite(sz,function(x,s){var r=s/2-1.5;x.translate(s/2,s/2);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=1.2;
        for(var i=0;i<6;i++){x.beginPath();x.moveTo(0,0);x.lineTo(0,-r*.62);x.lineTo(r*.22,-r*.84);x.stroke();x.beginPath();x.arc(r*.22,-r*.84,1.4,0,6.3);x.fill();x.rotate(Math.PI/3);}
        x.beginPath();x.arc(0,0,1.6,0,6.3);x.fill();});};
      var bit=function(ch,sz){return sprite(sz,function(x,s){x.font='600 '+(s*.8)+'px "Share Tech Mono",monospace';x.textAlign='center';x.textBaseline='middle';x.fillStyle=LCD;x.shadowColor=LCD;x.shadowBlur=4;x.fillText(ch,s/2,s/2+1);});};
      var dot=function(col,sz){return sprite(sz,function(x,s){var gr=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,s,s);});};
      var SP={far:[dot('#EAF4FF',6),dot('#F5C35B',6)],mid:[flake('#EAF4FF',14),flake('#F5C35B',12),bit('0',12),bit('1',12)],near:[flake('#ffffff',22),flake('#F5C35B',18)]};
      var cv=document.createElement('canvas');cv.className='xs';layer.appendChild(cv);
      var cx=cv.getContext('2d'),W,H,fl=[];
      var plan=[['far',.12,.25,.45],['mid',.3,.4,.85],['near',.55,.7,1.3]];
      var mk=function(any){var r=Math.random(),L=plan[r<.45?0:r<.82?1:2],set=SP[L[0]],img=set[(Math.random()*set.length)|0];
        return{img:img,s:img.width/dpr,x:Math.random()*W,y:any?Math.random()*H:-30,v:rnd(L[2],L[3]),par:L[1],a:Math.random()*6.3,va:rnd(.004,.012),rot:Math.random()*6.3,vr:L[0]==='far'?0:rnd(-.012,.012),o:rnd(.45,.95)};};
      var size=function(){W=hero.clientWidth;H=Math.min(hero.offsetHeight,Math.round(innerHeight*1.4));
        cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';cx.setTransform(dpr,0,0,dpr,0,0);
        var want=W<700?28:64;while(fl.length<want)fl.push(mk(true));fl.length=want;};
      size();
      var raf=0;
      var frame=function(){
        raf=0;if(!heroVisible||document.hidden)return;
        var sy=scrollY,i;cx.clearRect(0,0,W,H);
        for(i=0;i<fl.length;i++){var f=fl[i];f.y+=f.v;f.a+=f.va;f.rot+=f.vr;
          if(f.y>H+30){fl[i]=mk(false);continue;}
          var yy=f.y+sy*f.par;yy=((yy%(H+40))+(H+40))%(H+40)-20;
          var xx=f.x+Math.sin(f.a)*14+mx*f.par*30;
          var fade=Math.min(1,(H-yy)/(H*.3));if(fade<=0)continue;
          cx.globalAlpha=f.o*fade;
          if(f.vr){cx.save();cx.translate(xx,yy);cx.rotate(f.rot);cx.drawImage(f.img,-f.s/2,-f.s/2,f.s,f.s);cx.restore();}
          else cx.drawImage(f.img,xx-f.s/2,yy-f.s/2,f.s,f.s);}
        for(i=0;i<obs.length;i++){var o=obs[i];o[0].style.transform='translate3d('+(mx*o[1]*-26).toFixed(1)+'px,'+(sy*o[1]+my*o[1]*-14).toFixed(1)+'px,0)';}
        raf=requestAnimationFrame(frame);
      };
      var kick=function(){if(!raf&&heroVisible&&!document.hidden)raf=requestAnimationFrame(frame);};
      if('IntersectionObserver' in window)new IntersectionObserver(function(e){heroVisible=e[0].isIntersecting;kick();}).observe(hero);
      document.addEventListener('visibilitychange',kick);
      var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(size,200);});
      if(fine)addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
      kick();
    }
  }

  /* ---- etincelles au curseur (ordinateur) ---- */
  if(fine&&!reduce){
    var cc=document.createElement('canvas');cc.className='xc';cc.setAttribute('aria-hidden','true');document.body.appendChild(cc);
    var c2=cc.getContext('2d'),dp2=Math.min(devicePixelRatio||1,2),P=[],last=0,r2=0,pc=[A,'#ffffff','#F5C35B',LCD];
    var cs=function(){cc.width=innerWidth*dp2;cc.height=innerHeight*dp2;c2.setTransform(dp2,0,0,dp2,0,0);};cs();addEventListener('resize',cs);
    var spark=function(){r2=0;c2.clearRect(0,0,innerWidth,innerHeight);
      for(var i=P.length-1;i>=0;i--){var p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.l-=.028;if(p.l<=0){P.splice(i,1);continue;}
        c2.globalAlpha=p.l;c2.fillStyle=p.c;var s=p.s*p.l;
        c2.beginPath();c2.moveTo(p.x,p.y-s*1.8);c2.lineTo(p.x+s*.45,p.y-s*.45);c2.lineTo(p.x+s*1.8,p.y);c2.lineTo(p.x+s*.45,p.y+s*.45);
        c2.lineTo(p.x,p.y+s*1.8);c2.lineTo(p.x-s*.45,p.y+s*.45);c2.lineTo(p.x-s*1.8,p.y);c2.lineTo(p.x-s*.45,p.y-s*.45);c2.fill();}
      if(P.length)r2=requestAnimationFrame(spark);};
    addEventListener('mousemove',function(e){var t=performance.now();if(t-last<28)return;last=t;
      P.push({x:e.clientX,y:e.clientY,vx:rnd(-.6,.6),vy:rnd(-.2,.9),l:1,c:pc[(Math.random()*4)|0],s:rnd(2,4)});if(P.length>40)P.shift();
      if(!r2)r2=requestAnimationFrame(spark);},{passive:true});
  }

  /* ---- bandeau de voeux ---- */
  var KEY='kjt-noel-'+phase+'-'+newYear;
  try{if(sessionStorage.getItem(KEY))return;}catch(e){}
  var nodes=[[31,22],[24,32],[38,32],[19,44],[31,42],[43,44],[13,56],[25,54],[37,54],[49,56]],tree='';
  nodes.forEach(function(n,i){tree+='<circle class="n" cx="'+n[0]+'" cy="'+n[1]+'" r="2.6" fill="'+cols[i%5]+'" style="animation-delay:'+(i*.12).toFixed(2)+'s;filter:drop-shadow(0 0 3px '+cols[i%5]+')"/>';});
  var b=document.createElement('aside');b.className='xb';b.setAttribute('role','note');b.setAttribute('aria-label',T[0]);
  b.innerHTML='<svg class="tree" viewBox="0 0 62 78" aria-hidden="true">'+
    '<path d="M31 14 L8 62 H54 Z" fill="#0f3b2a" stroke="'+GREEN+'" stroke-width="1.6" stroke-linejoin="round"/>'+
    '<g fill="none" stroke="#7dffb0" stroke-width="1.1" opacity=".75"><path d="M31 16v6M31 22l-7 10M31 22l7 10M24 32l-5 12M24 32l7 10M38 32l5 12M19 44l-6 12M19 44l6 10M31 42l-6 12M31 42l6 12M43 44l-6 10M43 44l6 12"/></g>'+
    '<rect x="27" y="62" width="8" height="9" fill="#6f7f90"/><path d="M20 71h22" stroke="#c9d3de" stroke-width="2"/>'+tree+
    '<path class="st" d="M31 1l2.4 5.2 5.6.6-4.2 3.8 1.2 5.5L31 13.3l-5 2.8 1.2-5.5L23 6.8l5.6-.6z" fill="'+A+'" style="filter:drop-shadow(0 0 6px '+A+')"/></svg>'+
    '<div style="min-width:0;flex:1"><b>'+T[0]+'</b><div class="lcd"><span>'+LCDTXT+LCDTXT+'</span></div><p>'+T[1]+'</p></div>'+
    '<button type="button" aria-label="'+(en?'Close':'Fermer')+'">×</button>';
  document.body.appendChild(b);
  b.querySelector('button').addEventListener('click',function(){
    b.classList.remove('on');try{sessionStorage.setItem(KEY,'1');}catch(e){}
    setTimeout(function(){b.remove();},700);});
  /* le bandeau arrive avec la fin de l'ecran de chargement (ou tout de suite sans ecran) */
  setTimeout(function(){b.classList.add('on');},boot?(sw?1450:1100):150);
});
})();
