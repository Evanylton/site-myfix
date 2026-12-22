/* Renderização local da página inicial: sem comunicação comercial com as outras ferramentas. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cfg=HOME_CONFIG;
const svg=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const icons={
 phone:svg('<rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10 5h4M11 18.7h2"/>'),
 shield:svg('<path d="M12 3l8 3v6c0 4-4 8-8 9-4-1-8-5-8-9V6z"/><path d="m8 12 3 3 5-5"/>'),
 store:svg('<path d="M5 21V10M19 21V10M3 10l3-6h12l3 6M3 10h18M9 21v-6h6v6M3 21h18"/>'),
 chat:svg('<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.6-5A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 12h8"/>')
};
const arrow=direction=>direction==="external"?"↗":"→";
function instagramURL(){return "https://instagram.com/"+encodeURIComponent(INSTAGRAM)}
// O cabeçalho compartilhado permanece intacto; o ícone existe apenas nesta página.
if(INSTAGRAM){
 const bar=document.querySelector("#site-header .site-bar"),menu=$("site-menu");
 if(bar&&menu){
  const a=document.createElement("a");a.className="home-instagram";a.href=instagramURL();a.target="_blank";a.rel="noopener noreferrer";a.setAttribute("aria-label","Instagram da MyFix");
  a.innerHTML='<img src="assets/img/instagram.svg" alt="" width="19" height="19">';
  bar.insertBefore(a,menu);
 }
}
$("home-title").textContent=cfg.titulo;$("home-subtitle").textContent=cfg.subtitulo;
function card(id,c){
 const el=$(id);
 el.innerHTML='<div class="tx"><p class="card-label">'+esc(c.identificacao)+'</p><h2>'+esc(c.titulo)+'</h2><p class="card-description">'+esc(c.descricao)+'</p><span class="card-action">'+esc(c.acao)+' <span aria-hidden="true">'+arrow("internal")+'</span></span></div><div class="vis"><img src="'+esc(c.imagem)+'" alt="'+esc(c.alt)+'" width="'+esc(c.largura||720)+'" height="'+esc(c.altura||576)+'" decoding="async"></div>';
 const img=el.querySelector("img");img.addEventListener("error",()=>{el.classList.add("no-image");img.parentElement.hidden=true});
}
card("home-catalog",cfg.cards.catalogo);card("home-evaluation",cfg.cards.avaliacao);
$("home-benefits").innerHTML=cfg.diferenciais.filter(d=>d.texto).map(d=>'<li><span class="benefit-icon">'+(icons[d.icone]||"")+'</span><span>'+esc(d.texto)+'</span></li>').join("");
if(cfg.loja.ativa&&cfg.loja.imagem){
 const section=$("home-store"),img=document.createElement("img");
 img.alt=cfg.loja.alt||"Loja MyFix";img.loading="lazy";img.decoding="async";img.width=1280;img.height=720;
 img.addEventListener("error",()=>{section.hidden=true;img.remove()});
 section.appendChild(img);section.hidden=false;img.src=cfg.loja.imagem;
}
// Sem dados confiáveis cadastrados, não exibe notas, estrelas nem quantidades.
function validReviewURL(raw){try{const u=new URL(raw);const h=u.hostname.toLowerCase(),google=/(^|\.)google\.com(\.br)?$/.test(h)||["maps.app.goo.gl","g.page","share.google"].includes(h);return u.protocol==="https:"&&google&&!u.username&&!u.password?u.href:""}catch{return ""}}
const g=cfg.google,reviewURL=g.ativo?validReviewURL(g.url):"";
if(reviewURL){
 $("review-link").href=reviewURL;$("home-reputation").hidden=false;
 const validDate=typeof g.verificadoEm==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(g.verificadoEm)&&Number.isFinite(Date.parse(g.verificadoEm+"T00:00:00Z"))&&new Date(g.verificadoEm+"T00:00:00Z").toISOString().slice(0,10)===g.verificadoEm&&g.verificadoEm<=new Date().toISOString().slice(0,10);
 if(typeof g.nota==="number"&&g.nota>=1&&g.nota<=5&&Number.isInteger(g.quantidade)&&g.quantidade>0&&validDate){
  $("review-summary").innerHTML='<strong>'+g.nota.toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1})+' / 5</strong> · '+g.quantidade.toLocaleString("pt-BR")+(g.quantidade===1?" avaliação":" avaliações")+' no Google <span class="review-date">Consultado em '+esc(g.verificadoEm.split("-").reverse().join("/"))+'</span>';
  $("review-summary").hidden=false;
 }
}
if(WHATSAPP){
 $("contact-title").textContent=cfg.atendimento.titulo;$("contact-description").textContent=cfg.atendimento.descricao;
 $("contact-link").href="https://wa.me/"+WHATSAPP;
 $("contact-link").innerHTML=esc(cfg.atendimento.acao)+' <span aria-hidden="true">'+arrow("external")+'</span>';
 $("home-contact").hidden=false;
}
$("home-footer").innerHTML='<div class="institutional-top"><span>© <strong>MyFix</strong> '+new Date().getFullYear()+'</span>'+(INSTAGRAM?'<a href="'+instagramURL()+'" target="_blank" rel="noopener noreferrer">@'+esc(INSTAGRAM)+'</a>':'')+'</div><p>'+esc(ENDERECO.join(" · "))+'</p><p>CNPJ: 43.273.842/0001-20</p>';
})();
