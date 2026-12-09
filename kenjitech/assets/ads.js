/* Suivi Google Ads : compte les demandes de contact (WhatsApp, appel, e-mail, formulaire).
   Pour l'activer, remplir AW (ID du compte) et LABEL (etiquette de l'action de conversion). */
(function(){
var AW='AW-18547862799'; // ID du compte Google Ads
var LABEL='';  // vide : l'action « contact » de Google Ads se declenche sur l'evenement 'contact'
if(!AW)return;
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+AW;document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('js',new Date());gtag('config',AW);
var sent={};
function conv(type){if(sent[type])return;sent[type]=1;
  if(LABEL)gtag('event','conversion',{send_to:AW+'/'+LABEL});
  gtag('event','contact',{method:type});}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';
  if(/wa\.me|whatsapp/i.test(h))conv('whatsapp');
  else if(/^tel:/i.test(h))conv('appel');
  else if(/^mailto:/i.test(h))conv('email');
},true);
document.addEventListener('submit',function(e){var f=e.target;
  if(f&&f.id==='demoForm'&&f.nom&&f.nom.value.trim())conv('formulaire');},true);
})();
