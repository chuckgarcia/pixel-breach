// Pixel Breach — Estadísticas sin cookies (GoatCounter, pixelbreach.goatcounter.com)
// Sin scripts de terceros: se manda una petición de imagen a su contador (como su «tracking pixel»).
// Solo el nombre de la página o del evento; nunca nombres, iniciales ni códigos de sala.
// Solo en el sitio publicado: en copias locales y en las pruebas no se manda nada.
const GC_END='https://pixelbreach.goatcounter.com/count';
let GC_ON=location.hostname==='chuckgarcia.github.io';
function gcSend(path,event){
 if(!GC_ON)return;
 try{const q=new URLSearchParams({p:path,t:event?path:document.title,e:event?'true':'false',rnd:Math.random().toString(36).slice(2)});
  if(!event&&document.referrer)q.set('r',document.referrer);
  const img=new Image();img.referrerPolicy='no-referrer-when-downgrade';img.src=GC_END+'?'+q.toString();}catch(e){}
}
function track(ev){gcSend(String(ev).replace(/^\/+/,''),true);} // el nombre de un evento no puede empezar con /
// visita: separa la app instalada del navegador
gcSend(((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone)?'/app-instalada':'/',false);
