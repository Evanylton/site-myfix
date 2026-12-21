/* Catálogo: listagem, filtros, cards, lightbox e simulador de parcelas no cartão. */
(function(){
var $=function(i){return document.getElementById(i)};
var BRL=function(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})};
var foto=function(p){return p?(/^(data:|https?:)/.test(p)?p:ROOT+p):""};
function slug(t){return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
var usados={};function idDe(x,base){var b=x.id||slug(base),n=b,k=2;while(usados[n]){n=b+"-"+k++}usados[n]=1;return n}
APARELHOS.forEach(function(a){a._id=idDe(a,a.modelo+" "+a.arm+"gb")});CAPAS.forEach(function(c){c._id=idDe(c,"capa "+c.nome)});
var estoque=APARELHOS.filter(function(a){return a.ativo!==false}),capas=CAPAS.filter(function(c){return c.ativo!==false});
var modo="din",filtro="todos",atual=null,sel=PARCELA_DESTAQUE,entrada=0,aba="iphones";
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
function trocaUrl(a){return wa("Olá, vim do catálogo ✅\n\nTenho interesse no "+a.modelo.replace(/^iPhone\s+/i,"")+" de "+a.arm+"GB e quero ver como fica a diferença dando o meu iPhone seminovo como entrada.")}
function capaUrl(c){return wa("Olá! Tenho interesse na capa "+c.nome+" ("+BRL(c.preco)+" à vista ou "+c.parcelas+"x de "+BRL(c.preco/c.parcelas)+" sem juros). Meu iPhone é o: ")}
function aviso(t){var e=$("toast");e.textContent=t;e.style.display="block";clearTimeout(aviso.t);aviso.t=setTimeout(function(){e.style.display="none"},2600)}
/* avaliação feita no simulador, guardada neste aparelho por 7 dias */
function ctx(){try{var c=JSON.parse(localStorage.getItem("myfix_avaliacao_v2")||"null");if(c&&c.valor>0&&Date.now()-c.em<6048e5)return c}catch(e){}return null}
function banner(){var c=ctx();
 if(c)return'<aside class="troca"><div><b>Seu iPhone '+c.modelo+' foi avaliado em '+BRL(c.valor)+'</b><span>Use esse valor como entrada em qualquer aparelho abaixo.</span></div><a class="btn line" href="'+ROOT+'avaliar/">Refazer avaliação</a></aside>';
 return'<aside class="troca"><div><b>Tem um iPhone para dar de entrada?</b><span>Descubra quanto ele vale em poucos minutos.</span></div><a class="btn blue" href="'+ROOT+'avaliar/">Avaliar meu iPhone</a></aside>'}
function capaHtml(c){
 return'<article class="pcard" id="c-'+c._id+'"><div class="pimg">'+(c.foto?'<img src="'+foto(c.foto)+'" alt="Capa '+c.nome+'" loading="lazy" data-zoom="'+c._id+'">':IC.phone)+'</div><div class="pbody">'+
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
 if(aba==="capas"){$("troca").innerHTML="";$("cnt").textContent=capas.length+(capas.length===1?" case disponível":" cases disponíveis");$("list").innerHTML=capas.map(capaHtml).join("");return}
 var l=estoque.filter(function(a){return filtro==="todos"||linha(a.modelo)===filtro});
 l.sort(function(a,b){return(+linha(b.modelo)||0)-(+linha(a.modelo)||0)||b.preco-a.preco});
 $("cnt").textContent=l.length+(l.length===1?" aparelho disponível":" aparelhos disponíveis");
 $("troca").innerHTML=estoque.length&&WHATSAPP?banner():"";
 var h="";
 l.forEach(function(a){var i=APARELHOS.indexOf(a),d=parcela(a.preco,0,PARCELA_DESTAQUE);
  h+='<article class="pcard" id="c-'+a._id+'"><div class="pimg">'+(a.foto?'<img src="'+foto(a.foto)+'" alt="'+a.modelo+'" loading="lazy" data-zoom="'+a._id+'">':IC.phone)+(isNovo(a)?'<span class="novo">Novidade</span>':'')+'</div><div class="pbody">'+
  '<div class="phd"><h2>'+a.modelo+' '+a.arm+'GB</h2><span class="cp">'+(a.condicao||"Seminovo")+'</span></div>'+
  '<p class="pbat">'+IC.bat+'Saúde da bateria: '+a.saude+'%</p><p class="pmeta">'+det(a)+'</p>'+
  '<div class="pprice"><small>À vista</small><b>'+BRL(a.preco)+'</b><span>ou '+PARCELA_DESTAQUE+'x de '+BRL(d.p)+' no cartão</span></div>'+
  '<div class="pbtns"><button class="btn line" data-sim="'+i+'">'+IC.card+'Simular parcelas</button>'+(WHATSAPP?'<a class="btn wa" target="_blank" rel="noopener" href="'+zapUrl(a,"")+'">'+IC.zap+'Entrar em contato</a>':'<span></span>')+'</div>'+
  (WHATSAPP?'<a class="ptroca" target="_blank" rel="noopener" href="'+trocaUrl(a)+'">Tem iPhone? Use como entrada ›</a>':'')+'</div></article>'});
 $("list").innerHTML=h||'<div class="empty">Nenhum aparelho disponível no momento.</div>'}
/* simulador de parcelas */
function rotulos(){var t=modo==="troca";$("st").textContent=t?"Seu iPhone como entrada":"No cartão em até 12x fica assim";$("el").textContent=t?"Quanto vale o seu iPhone? (valor estimado)":"Vai dar uma parte em dinheiro?";$("en").placeholder=t?"Ex.: R$ 2.000,00":"Deixe em branco se não tiver"}
function sheet(){var a=atual,rows="",max=a.preco;
 if(entrada>=max){$("em").textContent=modo==="troca"?"O valor informado cobre o aparelho. Fale com a gente para avaliar.":"A entrada cobre o valor do aparelho. É só pagar à vista.";$("rw").innerHTML=""}
 else{$("em").textContent=modo==="troca"?(entrada>0?"Diferença: "+BRL(a.preco-entrada)+" à vista. Valor estimado: a avaliação final é feita na loja.":"Informe o valor estimado do seu iPhone para ver a diferença."):(entrada>0?"Valor a parcelar: "+BRL(a.preco-entrada):"");
  for(var n=1;n<=12;n++){if(!TAXAS[n])continue;var c=parcela(a.preco,entrada,n);
   rows+='<button class="row'+(n===PARCELA_DESTAQUE?' mais':'')+'" data-n="'+n+'" aria-pressed="'+(n===sel)+'"><span class="n">'+n+'×</span><span class="v">'+BRL(c.p)+'</span>'+(n===PARCELA_DESTAQUE?'<span class="d">MAIS ESCOLHIDA</span>':'')+'<span class="t">total<br>'+BRL(c.t)+'</span></button>'}
  $("rw").innerHTML=rows}
 if(WHATSAPP){var ex="";if(entrada<max){var c2=parcela(a.preco,entrada,sel);ex=" Simulei "+(entrada>0?(modo==="troca"?"meu iPhone como entrada (estimado em ":"entrada de ")+BRL(entrada)+(modo==="troca"?")":"")+" + ":"")+sel+"x de "+BRL(c2.p)+" no cartão."}
  $("sz").innerHTML=IC.zap+"Entrar em contato";$("sz").href=zapUrl(a,ex);$("sz").style.display="flex"}else $("sz").style.display="none"}
function abrir(i){modo="din";atual=APARELHOS[i];entrada=0;sel=PARCELA_DESTAQUE;$("en").value="";rotulos();
 var c=ctx();$("usar").style.display=c?"":"none";if(c)$("usar").textContent="Usar minha avaliação ("+BRL(c.valor)+")";
 $("ss").textContent=atual.modelo+" "+atual.arm+"GB • "+BRL(atual.preco)+" à vista";
 sheet();$("ov").classList.add("on");$("sh").classList.add("on");document.body.style.overflow="hidden"}
function fechar(){$("ov").classList.remove("on");$("sh").classList.remove("on");document.body.style.overflow=""}
function ampliar(id){var it=APARELHOS.concat(CAPAS).filter(function(x){return x._id===id})[0];if(!it)return;
 $("lbi").src=foto(it.fotoFull||it.foto);$("lbi").alt=it.modelo?it.modelo:"Capa "+it.nome;$("lb").classList.add("on");document.body.style.overflow="hidden"}
function fecharFoto(){$("lb").classList.remove("on");$("lbi").removeAttribute("src");document.body.style.overflow=""}
$("lb").addEventListener("click",fecharFoto);
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if($("lb").classList.contains("on"))fecharFoto();else fechar()}});
$("chips").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;filtro=b.dataset.l;menu();lista()});
$("list").addEventListener("click",function(e){var z=e.target.closest("[data-zoom]");if(z){ampliar(z.dataset.zoom);return}var b=e.target.closest("[data-sim]");if(b)abrir(+b.dataset.sim)});
$("rw").addEventListener("click",function(e){var b=e.target.closest(".row");if(!b)return;sel=+b.dataset.n;sheet()});
$("en").addEventListener("input",function(){var d=this.value.replace(/\D/g,"").slice(0,8);entrada=d?+d/100:0;this.value=d?BRL(entrada):"";sheet()});
$("usar").addEventListener("click",function(){var c=ctx();if(!c)return;modo="troca";entrada=c.valor;$("en").value=BRL(entrada);rotulos();sheet()});
$("ov").addEventListener("click",fechar);$("cl").addEventListener("click",fechar);
$("tabs").addEventListener("click",function(e){var b=e.target.closest(".tab");if(!b||b.dataset.a===aba)return;aba=b.dataset.a;filtro="todos";abas();menu();lista()});
function irHash(){var h=decodeURIComponent(location.hash.slice(1));if(!h)return;
 var d=estoque.filter(function(a){return a._id===h})[0],c=capas.filter(function(x){return x._id===h})[0];if(!d&&!c)return;
 aba=d?"iphones":"capas";filtro="todos";abas();menu();lista();
 var el=$("c-"+h);if(el){el.scrollIntoView({block:"center"});el.classList.add("dest");setTimeout(function(){el.classList.remove("dest")},3000)}}
$("upd").textContent=ATUALIZADO?"Atualizado em "+ATUALIZADO:"";
abas();menu();lista();irHash();window.addEventListener("hashchange",irHash);
})();
