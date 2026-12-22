/* Cabeçalho compartilhado. Cada página define ROOT (caminho até a raiz) e PAGE. */
(function(){
 var R=window.ROOT||"./",P=window.PAGE||"";
 function a(h,t,k,c){return '<a href="'+R+h+'"'+(c?' class="'+c+'"':'')+(P===k?' aria-current="page"':'')+'>'+t+'</a>'}
 var H=document.getElementById("site-header");
 if(H){H.className="site-header";
  H.innerHTML='<div class="site-bar"><a class="site-brand" href="'+R+'"><img src="'+R+'assets/img/logo.jpg" alt="">MYFIX</a>'+
  '<nav class="site-nav" id="site-nav" aria-label="Principal">'+a("","Início","home")+a("catalogo/","Catálogo","catalogo")+a("avaliar/","Avaliar meu iPhone","avaliar","pill")+'</nav>'+
  '<button class="site-menu" id="site-menu" aria-label="Abrir menu" aria-expanded="false" aria-controls="site-nav"><svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg></button></div>';
  var b=document.getElementById("site-menu");
  b.addEventListener("click",function(){var o=H.classList.toggle("open");b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Fechar menu":"Abrir menu")});
  function closeMenu(){H.classList.remove("open");b.setAttribute("aria-expanded","false");b.setAttribute("aria-label","Abrir menu")}
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&H.classList.contains("open")){closeMenu();b.focus()}});
  H.querySelectorAll(".site-nav a").forEach(function(l){l.addEventListener("click",closeMenu)})}
})();
