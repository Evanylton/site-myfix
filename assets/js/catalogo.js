/* Catálogo: listagem, filtros, cards, lightbox e simulador de parcelas no cartão. */
(function(){
var $=function(i){return document.getElementById(i)};
var BRL=function(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})};
var foto=function(p){return p?(/^(data:|https?:)/.test(p)?p:ROOT+p):""};
function slug(t){return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
var usados={};function idDe(x,base){var b=x.id||slug(base),n=b,k=2;while(usados[n]){n=b+"-"+k++}usados[n]=1;return n}
APARELHOS.forEach(function(a){a._id=idDe(a,a.modelo+" "+a.arm+"gb")});CAPAS.forEach(function(c){c._id=idDe(c,"capa "+c.nome)});
var estoque=APARELHOS.filter(function(a){return a.ativo!==false}),capas=CAPAS.filter(function(c){return c.ativo!==false});
var filtro="todos",atual=null,sel=PARCELA_DESTAQUE,entrada=0,aba="iphones";
function isNovo(a){if(!a.adicionadoEm)return false;var d=(new Date()-new Date(a.adicionadoEm+"T00:00:00"))/864e5;return d>=0&&d<=NOVO_DIAS}
function det(a){var c=a.condicao||"Seminovo",p=[];
 if(c==="Seminovo")p.push("Garantia de 5 meses");else if(c==="Lacrado"||c==="Novo")p.push("Garantia de 1 ano pela Apple");
 if(c!=="Lacrado"&&c!=="Novo")p.push(a.bateriaSubstituida?"Bateria nova":"Bateria original");
 if(a.telaOriginal!==undefined)p.push(a.telaOriginal?"Tela original":'<span class="wn">Tela substituída</span>');
 return p.join(" · ")}
function linha(m){var r=/iphone\s+(\d+)/i.exec(m);return r?r[1]:"Outros"}
function parcela(preco,ent,n){var f=preco-ent,t=TAXAS[n]/100,tot=REPASSAR_TAXA?f/(1-t):f,p=Math.round(tot/n*100)/100;return{p:p,t:Math.round(p*n*100)/100}}
function ordem(a){return a.slice().sort(function(x,y){return(parseInt(y)-parseInt(x))||((/pro/i.test(y)?1:0)-(/pro/i.test(x)?1:0))})}
function wa(t){return"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t)}
function zapUrl(a,extra){return wa("Olá! Tenho interesse no "+a.modelo+" "+a.arm+"GB "+(a.cor||"")+" ("+BRL(a.preco)+" à vista)."+extra)}
function capaUrl(c){return wa("Olá! Tenho interesse na capa "+c.nome+" ("+BRL(c.preco)+" à vista ou "+c.parcelas+"x de "+BRL(c.preco/c.parcelas)+" sem juros). Meu iPhone é o: ")}
function aviso(t){var e=$("toast");e.textContent=t;e.style.display="block";clearTimeout(aviso.t);aviso.t=setTimeout(function(){e.style.display="none"},2600)}
function capaHtml(c){
 return'<article class="pcard" id="c-'+c._id+'"><div class="pimg">'+(c.foto?'<button class="photo-button" type="button" data-zoom="'+c._id+'" aria-label="Ampliar foto de '+c.nome+'"><img src="'+foto(c.foto)+'" alt="Capa '+c.nome+'" loading="lazy"></button>':IC.phone)+'</div><div class="pbody">'+
 '<div class="phd"><h2>'+c.nome+'</h2><span class="cp">Case premium</span></div>'+
 '<div class="mods"><p>Modelos disponíveis</p><div class="tags">'+ordem(c.compat).map(function(m){return'<span class="tag">'+m+'</span>'}).join("")+'</div></div>'+
 '<div class="pprice"><small>À vista</small><b>'+BRL(c.preco)+'</b><span>ou em até '+c.parcelas+'x sem juros</span></div>'+
 (WHATSAPP?'<div class="pbtns" style="grid-template-columns:1fr"><a class="btn wa" target="_blank" rel="noopener" href="'+capaUrl(c)+'">'+IC.zap+'Entrar em contato</a></div>':'')+'</div></article>'}
function abas(){
 if(!capas.length){$("tabs").style.display="none";return}
 $("tabs").innerHTML='<button class="tab" data-a="iphones" aria-pressed="'+(aba==="iphones")+'">iPhones</button><button class="tab" data-a="capas" aria-pressed="'+(aba==="capas")+'">Cases premium</button>';
 document.querySelector(".menu").style.display=aba==="iphones"?"":"none"}
function menu(){
 var ls=[];estoque.forEach(function(a){var l=linha(a.modelo);if(ls.indexOf(l)<0)ls.push(l)});
 ls.sort(function(a,b){return(+b||0)-(+a||0)});
 var h='<button class="chip" data-l="todos" aria-pressed="'+(filtro==="todos")+'">Todos</button>';
 ls.forEach(function(l){h+='<button class="chip" data-l="'+l+'" aria-pressed="'+(filtro===l)+'">'+(l==="Outros"?"Outros":"iPhone "+l)+'</button>'});
 $("chips").innerHTML=h}
function lista(){
 if(aba==="capas"){$("cnt").textContent=capas.length+(capas.length===1?" case disponível":" cases disponíveis");$("list").innerHTML=capas.map(capaHtml).join("");return}
 var l=estoque.filter(function(a){return filtro==="todos"||linha(a.modelo)===filtro});
 l.sort(function(a,b){return(+linha(b.modelo)||0)-(+linha(a.modelo)||0)||b.preco-a.preco});
 $("cnt").textContent=l.length+(l.length===1?" aparelho disponível":" aparelhos disponíveis");
 var h="";
 l.forEach(function(a){var i=APARELHOS.indexOf(a),d=parcela(a.preco,0,PARCELA_DESTAQUE);
  h+='<article class="pcard" id="c-'+a._id+'"><div class="pimg">'+(a.foto?'<button class="photo-button" type="button" data-zoom="'+a._id+'" aria-label="Ampliar foto de '+a.modelo+'"><img src="'+foto(a.foto)+'" alt="'+a.modelo+'" loading="lazy"></button>':IC.phone)+(isNovo(a)?'<span class="novo">Novidade</span>':'')+'</div><div class="pbody">'+
  '<div class="phd"><h2>'+a.modelo+'</h2><div class="pdetails"><span class="capacity">'+a.arm+' GB</span><span class="cp">'+(a.condicao||"Seminovo")+'</span></div></div>'+
  '<p class="pbat">'+IC.bat+'Saúde da bateria: '+a.saude+'%</p><p class="pmeta">'+det(a)+'</p>'+
  '<div class="pprice"><small>À vista</small><b>'+BRL(a.preco)+'</b><span>ou '+PARCELA_DESTAQUE+'x de '+BRL(d.p)+' no cartão</span></div>'+
  '<div class="pbtns"><button class="btn line" data-sim="'+i+'">'+IC.card+'Simular parcelas</button>'+(WHATSAPP?'<a class="btn wa" target="_blank" rel="noopener" href="'+zapUrl(a,"")+'">'+IC.zap+'Entrar em contato</a>':'<span></span>')+'</div>'+
  '</div></article>'});
 $("list").innerHTML=h||'<div class="empty">Nenhum aparelho disponível no momento.</div>'}
/* simulador de parcelas */
function rotulos(){$("st").textContent="No cartão em até 12x fica assim";$("el").textContent="Vai dar uma parte em dinheiro?";$("en").placeholder="Deixe em branco se não tiver"}
function sheet(){var a=atual,rows="",max=a.preco;
 if(entrada>=max){$("em").textContent="A entrada cobre o valor do aparelho. É só pagar à vista.";$("rw").innerHTML=""}
 else{$("em").textContent=entrada>0?"Valor a parcelar: "+BRL(a.preco-entrada):"";
  for(var n=1;n<=12;n++){if(!TAXAS[n])continue;var c=parcela(a.preco,entrada,n);
   rows+='<button class="row'+(n===PARCELA_DESTAQUE?' mais':'')+'" data-n="'+n+'" aria-pressed="'+(n===sel)+'"><span class="n">'+n+'×</span><span class="v">'+BRL(c.p)+(n===PARCELA_DESTAQUE?'<small class="d">Mais escolhida</small>':'')+'</span><span class="t">total<br>'+BRL(c.t)+'</span></button>'}
  $("rw").innerHTML=rows}
 if(WHATSAPP){var ex="";if(entrada<max){var c2=parcela(a.preco,entrada,sel);ex=" Simulei "+(entrada>0?"entrada de "+BRL(entrada)+" + ":"")+sel+"x de "+BRL(c2.p)+" no cartão."}
  $("sz").innerHTML=IC.zap+"Entrar em contato";$("sz").href=zapUrl(a,ex);$("sz").style.display="flex"}else $("sz").style.display="none"}
var opener=null;
function modalFocus(el){opener=document.activeElement;document.body.style.overflow="hidden";el.focus({preventScroll:true})}
function restoreFocus(){document.body.style.overflow="";if(opener&&opener.isConnected)opener.focus({preventScroll:true});opener=null}
function abrir(i){atual=APARELHOS[i];entrada=0;sel=PARCELA_DESTAQUE;$("en").value="";rotulos();
 $("ss").textContent=atual.modelo+" "+atual.arm+"GB • "+BRL(atual.preco)+" à vista";
 sheet();$("ov").classList.add("on");$("sh").classList.add("on");modalFocus($("cl"))}
function fechar(){if(!$("sh").classList.contains("on"))return;$("ov").classList.remove("on");$("sh").classList.remove("on");restoreFocus()}
function ampliar(id){var it=APARELHOS.concat(CAPAS).filter(function(x){return x._id===id})[0];if(!it)return;
 $("lbi").src=foto(it.fotoFull||it.foto);$("lbi").alt=it.modelo?it.modelo:"Capa "+it.nome;$("lb").classList.add("on");modalFocus($("lb"))}
function fecharFoto(){$("lb").classList.remove("on");$("lbi").removeAttribute("src");restoreFocus()}
$("lb").addEventListener("click",fecharFoto);
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if($("lb").classList.contains("on"))fecharFoto();else fechar()}
 if(e.key==="Tab"){
  if($("lb").classList.contains("on")){e.preventDefault();$("lb").focus();return}
  if($("sh").classList.contains("on")){
   var controls=[...$("sh").querySelectorAll("button:not([disabled]),input:not([disabled]),a[href]")].filter(function(el){return el.getClientRects().length});
   var first=controls[0],last=controls[controls.length-1];
   if(first&&((e.shiftKey&&document.activeElement===first)||(!e.shiftKey&&document.activeElement===last)||!$("sh").contains(document.activeElement))){e.preventDefault();(e.shiftKey?last:first).focus()}
  }
 }});
$("chips").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;filtro=b.dataset.l;menu();lista();$("chips").querySelector("[aria-pressed=true]")?.focus({preventScroll:true})});
$("list").addEventListener("click",function(e){var z=e.target.closest("[data-zoom]");if(z){ampliar(z.dataset.zoom);return}var b=e.target.closest("[data-sim]");if(b)abrir(+b.dataset.sim)});
$("rw").addEventListener("click",function(e){var b=e.target.closest(".row");if(!b)return;sel=+b.dataset.n;sheet();$("rw").querySelector("[aria-pressed=true]")?.focus({preventScroll:true})});
$("en").addEventListener("input",function(){var d=this.value.replace(/\D/g,"").slice(0,8);entrada=d?+d/100:0;this.value=d?BRL(entrada):"";sheet()});
$("ov").addEventListener("click",fechar);$("cl").addEventListener("click",fechar);
$("tabs").addEventListener("click",function(e){var b=e.target.closest(".tab");if(!b||b.dataset.a===aba)return;aba=b.dataset.a;filtro="todos";abas();menu();lista();$("tabs").querySelector("[aria-pressed=true]")?.focus({preventScroll:true})});
function irHash(){var h=decodeURIComponent(location.hash.slice(1));if(!h)return;
 var d=estoque.filter(function(a){return a._id===h})[0],c=capas.filter(function(x){return x._id===h})[0];if(!d&&!c)return;
 aba=d?"iphones":"capas";filtro="todos";abas();menu();lista();
 var el=$("c-"+h);if(el){el.scrollIntoView({block:"center"});el.classList.add("dest");setTimeout(function(){el.classList.remove("dest")},3000)}}
$("upd").textContent=ATUALIZADO?"Atualizado em "+ATUALIZADO:"";
var footer=$("catalog-footer");
footer.innerHTML=`<div class="institutional-top"><span>© <strong>MyFix</strong> ${new Date().getFullYear()}</span>${INSTAGRAM?`<a href="https://instagram.com/${INSTAGRAM}" target="_blank" rel="noopener noreferrer">@${INSTAGRAM}</a>`:""}</div><p>${ENDERECO.join(" · ")}</p><p>CNPJ: 43.273.842/0001-20</p>`;
abas();menu();lista();irHash();window.addEventListener("hashchange",irHash);
})();
