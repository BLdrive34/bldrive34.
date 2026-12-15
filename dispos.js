/* Dates réservées (AAAA-MM-JJ) */
window.DISPOS = {"reserves":["2026-12-14"]};

/* Prix ajustés (remplacent ceux de la page) */
window.REGLAGES = { prixSemaine: 530 };
document.addEventListener("DOMContentLoaded",function(){
  try{
    Object.assign(CONFIG, window.REGLAGES);
    var p=CONFIG.prixSemaine, j=Math.round(p/7);
    var a=document.getElementById("pSem"); if(a) a.innerHTML=p+" €<small> / 7 jours</small>";
    var b=document.querySelector("#fSem span"); if(b) b.textContent=p+" € / 7 j";
    var c=a&&a.parentNode.querySelector("li:nth-child(2)"); if(c) c.textContent="Soit "+j+" € par jour";
    render();
  }catch(e){}
});
