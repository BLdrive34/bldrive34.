/* Dates réservées (AAAA-MM-JJ) */
window.DISPOS = {"reserves":["2026-12-14"]};

/* Année du modèle affichée dans le titre (la voiture est une 2026) */
window.ANNEE_MODELE = "2026";
(function(){
  var done=false;
  function fix(){
    if(done) return;
    var h=document.querySelector("h1");
    if(h && h.innerHTML.indexOf("2025")>-1){ h.innerHTML=h.innerHTML.replace("2025",window.ANNEE_MODELE); done=true; }
    else if(h){ done=true; }
  }
  try{
    var mo=new MutationObserver(function(){ fix(); if(done) mo.disconnect(); });
    mo.observe(document.documentElement,{childList:true,subtree:true});
  }catch(e){}
  document.addEventListener("DOMContentLoaded",fix);
})();
