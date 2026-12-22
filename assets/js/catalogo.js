/* MyFix — vitrine digital. Sem dependência comercial do simulador de avaliação. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const BRL=v=>Number(v).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const foto=p=>p?(/^(data:|https?:)/.test(p)?p:ROOT+p):"";
const slug=t=>String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const used=new Set();
function idDe(x,base){const b=x.id||slug(base);let n=b,k=2;while(used.has(n))n=b+"-"+k++;used.add(n);return n}
APARELHOS.forEach(a=>{a._id=idDe(a,a.modelo+" "+a.arm+"gb")});
CAPAS.forEach(c=>{c._id=idDe(c,"capa "+c.nome)});
const estoque=APARELHOS.filter(a=>a.ativo!==false),capas=CAPAS.filter(c=>c.ativo!==false);
const all=estoque.concat(capas);
const cleanFilters=()=>({geracao:"",modelo:"",arm:"",min:"",max:""});
const state={aba:"iphones",categoria:"todos",filtros:cleanFilters(),ordem:"padrao",atual:null,entrada:0,sel:PARCELA_DESTAQUE,photo:0};
const cond=a=>a.condicao||"";
const lacrado=a=>["Lacrado","Novo"].includes(cond(a));
const seminovo=a=>cond(a)==="Seminovo";
const linha=m=>/iphone\s+(\d+)/i.exec(m)?.[1]||"Outros";
const isPhone=a=>estoque.includes(a);
const title=a=>a.modelo||a.nome;
const cap=a=>a.arm>=1024?a.arm/1024+" TB":a.arm+" GB";
const present=v=>v!==undefined&&v!==null&&v!==""&&(!Array.isArray(v)||v.length>0);
const arrText=v=>Array.isArray(v)?v.join(" · "):v;
function parcela(preco,ent,n){var f=preco-ent,t=TAXAS[n]/100,tot=REPASSAR_TAXA?f/(1-t):f,p=Math.round(tot/n*100)/100;return{p:p,t:Math.round(p*n*100)/100}}
const wa=t=>"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t);
function zapUrl(a,extra=""){
 if(!isPhone(a))return wa("Olá! Tenho interesse na capa "+a.nome+" ("+BRL(a.preco)+" à vista ou "+a.parcelas+"x de "+BRL(a.preco/a.parcelas)+" sem juros). Meu iPhone é o: ");
 return wa("Olá! Tenho interesse no "+a.modelo+", "+(present(a.arm)?cap(a):"")+(a.cor?", na cor "+a.cor:"")+", que encontrei no catálogo da MyFix ("+BRL(a.preco)+" à vista). Gostaria de saber mais sobre o aparelho. Referência: "+a._id+"."+extra);
}
function photos(a){
 const p=[];const add=x=>{const obj=typeof x==="string"?{foto:x}:x;if(!obj?.foto||p.some(y=>y.foto===obj.foto||y.fotoFull===obj.foto||obj.fotoFull&&(y.foto===obj.fotoFull||y.fotoFull===obj.fotoFull)))return;p.push({foto:obj.foto,fotoFull:obj.fotoFull||obj.foto,alt:obj.alt||title(a)})};
 if(a.foto)add({foto:a.foto,fotoFull:a.fotoFull,alt:title(a)});
 if(Array.isArray(a.fotos))a.fotos.forEach(add);return p;
}
const ARROW='<span aria-hidden="true">↗</span>';
function photoHTML(p,lazy=true){return p?'<img src="'+esc(foto(p.foto))+'" alt="'+esc(p.alt)+'" '+(lazy?'loading="lazy"':'fetchpriority="high"')+' decoding="async" width="720" height="576">':'<span class="photo-empty">Foto indisponível</span>'}
const itemHref=a=>"#"+encodeURIComponent(a._id);
function card(a){
 const phone=isPhone(a),p=photos(a)[0],meta=phone?[cond(a),present(a.arm)?cap(a):""].filter(Boolean).join(" · "):"Case premium";
 return '<article class="pcard"><a class="product-link" href="'+esc(itemHref(a))+'" data-product="'+esc(a._id)+'" aria-label="Conhecer '+esc(title(a)+(phone&&present(a.cor)?', '+a.cor:''))+'"><div class="pimg">'+photoHTML(p)+'</div><div class="pbody"><p class="pmeta">'+esc(meta)+'</p><h2>'+esc(title(a))+'</h2>'+(phone&&present(a.cor)?'<p class="pcolor">'+esc(a.cor)+'</p>':'')+'<div class="pprice"><b>'+BRL(a.preco)+'</b><span>À vista</span></div><span class="discover">Conhecer '+(phone?'aparelho':'case')+' '+ARROW+'</span></div></a></article>';
}
function date(a){const d=a.adicionadoEm;if(typeof d!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(d))return null;const t=Date.parse(d+"T00:00:00Z");return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===d&&t<=Date.now()?t:null}
const recentAvailable=estoque.some(a=>date(a)!==null);
const defaults=(a,b)=>(Number(linha(b.modelo))||0)-(Number(linha(a.modelo))||0)||b.preco-a.preco;
function byCategory(){return estoque.filter(a=>state.categoria==="todos"||(state.categoria==="lacrados"?lacrado(a):seminovo(a)))}
function filtered(){
 const f=state.filtros;
 if(state.aba==="capas")return capas.slice();
 let l=byCategory().filter(a=>(!f.geracao||linha(a.modelo)===f.geracao)&&(!f.modelo||a.modelo===f.modelo)&&(!f.arm||String(a.arm)===f.arm)&&(!f.min||a.preco>=Number(f.min))&&(!f.max||a.preco<=Number(f.max)));
 return l.sort(state.ordem==="menor"?(a,b)=>a.preco-b.preco:state.ordem==="maior"?(a,b)=>b.preco-a.preco:state.ordem==="recente"?(a,b)=>(date(b)??-Infinity)-(date(a)??-Infinity)||defaults(a,b):defaults);
}
function countFilters(){return Object.values(state.filtros).filter(Boolean).length}
function featuredItem(){
 const cfg=typeof CATALOGO_DESTAQUE!=="undefined"?CATALOGO_DESTAQUE:null;
 if(!cfg?.ativo||state.aba!=="iphones"||state.categoria!=="todos"||countFilters()||state.ordem!=="padrao")return null;
 return estoque.find(a=>a.id===cfg.id&&photos(a).length)||null;
}
function renderFeatured(){
 const a=featuredItem(),el=$("featured");el.hidden=!a;
 el.innerHTML=a?'<a class="feature" href="'+esc(itemHref(a))+'" data-product="'+esc(a._id)+'"><div class="feature-photo">'+photoHTML(photos(a)[0],false)+'</div><div class="feature-copy"><p class="eyebrow">Destaque da nossa seleção</p><h2>'+esc(title(a))+'</h2><p>Conheça todos os detalhes.</p><span class="discover">Explorar aparelho <span aria-hidden="true">→</span></span></div></a>':"";
}
function render(){
 $("tabs").hidden=!capas.length;
 $("tabs").innerHTML=[["iphones","iPhones"],["capas","Cases premium"]].map(([k,v])=>'<button type="button" class="tab" data-tab="'+k+'" aria-pressed="'+(state.aba===k)+'">'+v+'</button>').join("");
 $("filter-bar").hidden=state.aba!=="iphones";
 $("categories").innerHTML=[["todos","Todos"],["lacrados","Lacrados"],["seminovos","Seminovos"]].filter(([k])=>k==="todos"||estoque.some(a=>k==="lacrados"?lacrado(a):seminovo(a))).map(([k,v])=>'<button type="button" class="chip" data-category="'+k+'" aria-pressed="'+(state.categoria===k)+'">'+v+'</button>').join("");
 $("sort").value=state.ordem;
 const n=countFilters();$("filter-count").textContent=n;$("filter-count").hidden=!n;
 const l=filtered(),phone=state.aba==="iphones";
 $("cnt").textContent=l.length+(phone?(l.length===1?" aparelho disponível":" aparelhos disponíveis"):(l.length===1?" case disponível":" cases disponíveis"));
 $("list").innerHTML=l.map(card).join("")||'<div class="empty"><h2>'+((n||state.categoria!=="todos")&&phone?"Nenhum aparelho corresponde aos filtros.":"Indisponível no momento.")+'</h2>'+((n||state.categoria!=="todos")&&phone?'<button class="secondary" id="clear-all" type="button">Limpar filtros</button>':'')+'</div>';
 renderFeatured();
}
const unique=(list)=>[...new Set(list.filter(present).map(String))];
function field(key,label,values,fmt=x=>x){return '<label class="filter-field"><span>'+label+'</span><select name="'+key+'"><option value="">'+(key==="min"||key==="max"?"Sem limite":"Todos")+'</option>'+values.map(v=>'<option value="'+esc(v)+'" '+(state.filtros[key]===v?'selected':'')+'>'+esc(fmt(v))+'</option>').join("")+'</select></label>'}
function renderFields(){
 const l=byCategory(),gens=unique(l.map(a=>linha(a.modelo))).sort((a,b)=>(+b||0)-(+a||0)),mods=unique(l.map(a=>a.modelo)).sort((a,b)=>a.localeCompare(b,"pt-BR",{numeric:true})),arms=unique(l.map(a=>a.arm)).sort((a,b)=>+a-+b),prices=unique(l.map(a=>a.preco)).sort((a,b)=>+a-+b);
 $("filter-fields").innerHTML=field("geracao","Geração",gens,v=>v==="Outros"?v:"iPhone "+v)+field("modelo","Modelo",mods)+field("arm","Armazenamento",arms,v=>cap({arm:+v}))+'<div class="price-fields">'+field("min","Preço mínimo",prices,BRL)+field("max","Preço máximo",prices,BRL)+'</div><p class="filter-error" id="filter-error" role="alert" hidden>O preço mínimo não pode ser maior que o máximo.</p>';
}
function openDialog(d){document.body.classList.add("dialog-open");d.showModal()}
function closeDialog(d){if(d.open)d.close()}
[$("filter-dialog"),$("photo-dialog")].forEach(d=>{d.addEventListener("close",()=>document.body.classList.remove("dialog-open"));d.addEventListener("click",e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(d)}})});
$("filter-open").addEventListener("click",()=>{renderFields();openDialog($("filter-dialog"))});
$("filter-close").addEventListener("click",()=>closeDialog($("filter-dialog")));
$("filter-reset").addEventListener("click",()=>{for(const el of $("filter-form").querySelectorAll("select"))el.value="";$("filter-error").hidden=true});
$("filter-form").addEventListener("submit",e=>{e.preventDefault();const next=Object.fromEntries(new FormData(e.currentTarget));
 if(next.min&&next.max&&+next.min>+next.max){$("filter-error").hidden=false;return}
 state.filtros=next;closeDialog($("filter-dialog"));render()});
$("categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;state.categoria=b.dataset.category;state.filtros=cleanFilters();render();$("categories").querySelector("[aria-pressed=true]")?.focus({preventScroll:true})});
$("tabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(!b)return;state.aba=b.dataset.tab;render();$("tabs").querySelector("[aria-pressed=true]")?.focus({preventScroll:true})});
if(recentAvailable)$("sort").insertAdjacentHTML("beforeend",'<option value="recente">Adicionados recentemente</option>');
$("sort").addEventListener("change",e=>{state.ordem=e.target.value;render()});
$("list").addEventListener("click",e=>{if(e.target.closest("#clear-all")){state.categoria="todos";state.filtros=cleanFilters();render();$("categories").querySelector("[aria-pressed=true]")?.focus()}});
function info(a){
 const rows=[];
 const add=(k,v)=>{if(present(v))rows.push([k,arrText(v)])};
 if(isPhone(a)){
  if(present(a.arm))add("Capacidade",cap(a));if(present(a.saude))add("Saúde da bateria",a.saude+"%");
  if(!lacrado(a)&&typeof a.bateriaSubstituida==="boolean")add("Bateria",a.bateriaSubstituida?"Bateria nova":"Original");
  if(typeof a.telaOriginal==="boolean")add("Tela",a.telaOriginal?"Original":"Substituída");
  add("Conservação",a.conservacao);
  add("Garantia",present(a.garantia)?a.garantia:cond(a)==="Seminovo"?"5 meses":lacrado(a)?"1 ano pela Apple":null);
  add("Acessórios",a.acessorios);
 } else add("Modelos disponíveis",a.compat);
 add("Informações complementares",a.observacoes);
 return rows.length?'<section class="specs"><h2>Sobre '+(isPhone(a)?"o aparelho":"a capa")+'</h2><dl>'+rows.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join("")+'</dl></section>':"";
}
function gallery(a){
 const p=photos(a);
 return '<div class="gallery"><div class="gallery-track" id="gallery-track">'+(p.length?p.map((x,i)=>'<button type="button" class="gallery-slide" data-photo="'+i+'" aria-label="Ampliar foto '+(i+1)+' de '+p.length+'">'+photoHTML(x,i!==0)+'</button>').join(""):'<div class="gallery-slide"><span class="photo-empty">Foto indisponível</span></div>')+'</div>'+(p.length>1?'<div class="gallery-nav" aria-label="Selecionar fotografia">'+p.map((x,i)=>'<button type="button" class="gallery-dot" data-slide="'+i+'" aria-label="Foto '+(i+1)+'" aria-pressed="'+(i===0)+'"><span></span><img src="'+esc(foto(x.foto))+'" alt="" loading="lazy"></button>').join("")+'</div>':'')+'</div>';
}
function pay(a){
 if(!isPhone(a))return '<p class="case-pay">Em até '+esc(a.parcelas)+'x sem juros</p>';
 return '<details class="payment" id="payment"><summary>Condições de parcelamento <span aria-hidden="true">⌄</span></summary><div class="payment-body"><label for="cash-entry">Vai dar uma parte em dinheiro?</label><input id="cash-entry" inputmode="numeric" autocomplete="off" placeholder="Deixe em branco se não tiver"><p class="pay-msg" id="pay-msg" aria-live="polite"></p><div class="pay-rows" id="pay-rows" aria-label="Opções de parcelas"></div><p class="pay-note">Simulação: os valores podem variar no momento da compra.</p></div></details>';
}
function updatePay(){
 const a=state.atual;if(!a||!isPhone(a))return;
 const ent=state.entrada,covered=ent>=a.preco;
 $("pay-msg").textContent=covered?"A entrada cobre o valor do aparelho. É só pagar à vista.":ent>0?"Valor a parcelar: "+BRL(a.preco-ent):"";
 $("pay-rows").innerHTML=covered?"":Array.from({length:12},(_,i)=>i+1).filter(n=>TAXAS[n]).map(n=>{const c=parcela(a.preco,ent,n);return '<button type="button" class="pay-row" data-n="'+n+'" aria-pressed="'+(state.sel===n)+'"><span class="pay-n">'+n+'×</span><span class="pay-v">'+BRL(c.p)+(n===PARCELA_DESTAQUE?'<small>Mais escolhida</small>':'')+'</span><span class="pay-total">Total no cartão<br>'+BRL(c.t)+'</span></button>'}).join("");
 updateInterest();
}
function updateInterest(){
 const a=state.atual,el=$("interest");if(!a||!el)return;
 const active=isPhone(a)&&$("payment")?.open&&state.entrada<a.preco&&TAXAS[state.sel];
 let extra="";if(active){const c=parcela(a.preco,state.entrada,state.sel);extra=" Simulei "+(state.entrada>0?"entrada de "+BRL(state.entrada)+" + ":"")+state.sel+"x de "+BRL(c.p)+" no cartão."}
 el.href=zapUrl(a,extra);
}
function selectPhoto(i,scroll=true){
 if(!state.atual)return;const track=$("gallery-track"),p=photos(state.atual);if(!track||i<0||i>=p.length)return;state.photo=i;
 document.querySelectorAll(".gallery-dot").forEach((b,j)=>b.setAttribute("aria-pressed",String(j===i)));
 if(scroll)track.scrollTo({left:i*track.clientWidth,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}
function zoom(i){if(!state.atual)return;const p=photos(state.atual)[i];if(!p)return;const img=$("photo-full");img.src=foto(p.fotoFull);img.alt=p.alt;openDialog($("photo-dialog"))}
$("photo-close").addEventListener("click",()=>closeDialog($("photo-dialog")));
$("photo-dialog").addEventListener("close",()=>$("photo-full").removeAttribute("src"));
function renderDetail(a){
 state.atual=a;state.entrada=0;state.sel=PARCELA_DESTAQUE;state.photo=0;
 const phone=isPhone(a),meta=phone?[present(a.arm)?cap(a):"",a.cor].filter(Boolean).join(" · "):"";
 $("detail-view").innerHTML='<button type="button" class="back-link" id="back-catalog"><span aria-hidden="true">‹</span> Voltar ao catálogo</button><div class="detail-layout">'+gallery(a)+'<div class="detail-info"><p class="eyebrow">'+esc(phone?cond(a):"Case premium")+'</p><h1 id="detail-title" tabindex="-1">'+esc(title(a))+'</h1>'+(meta?'<p class="detail-meta">'+esc(meta)+'</p>':'')+info(a)+'<section class="detail-price"><p>Valor à vista</p><strong>'+BRL(a.preco)+'</strong>'+pay(a)+'</section>'+(WHATSAPP?'<a id="interest" class="primary interest" target="_blank" rel="noopener" href="'+esc(zapUrl(a))+'">Tenho interesse <span aria-hidden="true">↗</span></a><p class="personal">Atendimento personalizado pela equipe MyFix.</p>':'')+'</div></div>';
 if(phone){
  $("cash-entry").addEventListener("input",function(){const d=this.value.replace(/\D/g,"").slice(0,8);state.entrada=d?+d/100:0;this.value=d?BRL(state.entrada):"";updatePay()});
  $("pay-rows").addEventListener("click",e=>{const b=e.target.closest("[data-n]");if(!b)return;state.sel=+b.dataset.n;updatePay();$("pay-rows").querySelector("[aria-pressed=true]")?.focus({preventScroll:true})});
  $("payment").addEventListener("toggle",updateInterest);updatePay();
 }
 const track=$("gallery-track");
 if(photos(a).length>1)track.addEventListener("scroll",()=>{if(track.clientWidth)selectPhoto(Math.round(track.scrollLeft/track.clientWidth),false)},{passive:true});
 $("catalog-view").hidden=true;$("detail-view").hidden=false;document.title=title(a)+" · My Fix";
 window.scrollTo(0,0);$("detail-title").focus({preventScroll:true});
}
let lastHash=null,lastScroll=0,lastId=null;
function currentId(){try{return decodeURIComponent(location.hash.slice(1))}catch{return ""}}
function showList(restore){
 state.atual=null;$("detail-view").hidden=true;$("catalog-view").hidden=false;document.title="Catálogo de iPhones · My Fix";
 const y=restore?lastScroll:0;
 requestAnimationFrame(()=>{if(restore&&lastId){[...document.querySelectorAll("[data-product]")].find(x=>x.dataset.product===lastId)?.focus({preventScroll:true})}window.scrollTo(0,y)});
}
function route(force=false){
 const h=location.hash;if(!force&&h===lastHash)return;lastHash=h;
 const id=currentId(),a=all.find(x=>x._id===id);
 if(a){if(!state.atual)lastScroll=window.scrollY;renderDetail(a)}
 else if(state.atual)showList(true);
}
function openProduct(id){
 const a=all.find(x=>x._id===id);if(!a)return;lastScroll=window.scrollY;lastId=id;
 history.replaceState({...history.state,myfixCatalog:true,scroll:lastScroll},"",location.pathname+location.search);
 history.pushState({myfixDetail:true,fromList:true},"",itemHref(a));route();
}
function backCatalog(){
 if(history.state?.fromList){history.back();return}
 if(state.atual&&!isPhone(state.atual)){state.aba="capas";render()}
 history.replaceState(null,"",location.pathname+location.search);route();
}
$("catalog-main").addEventListener("click",e=>{
 const link=e.target.closest("[data-product]");if(link&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();openProduct(link.dataset.product);return}
 if(e.target.closest("#back-catalog")){backCatalog();return}
 const dot=e.target.closest("[data-slide]");if(dot){selectPhoto(+dot.dataset.slide);return}
 const image=e.target.closest("[data-photo]");if(image)zoom(+image.dataset.photo);
});
if("scrollRestoration" in history)history.scrollRestoration="manual";
window.addEventListener("popstate",()=>{if(!location.hash&&Number.isFinite(history.state?.scroll))lastScroll=history.state.scroll;route()});
window.addEventListener("hashchange",()=>route());
$("upd").textContent=ATUALIZADO?"Atualizado em "+ATUALIZADO:"";
$("catalog-footer").innerHTML=`<div class="institutional-top"><span>© <strong>MyFix</strong> ${new Date().getFullYear()}</span>${INSTAGRAM?`<a href="https://instagram.com/${esc(INSTAGRAM)}" target="_blank" rel="noopener noreferrer">@${esc(INSTAGRAM)}</a>`:""}</div><p>${esc(ENDERECO.join(" · "))}</p><p>CNPJ: 43.273.842/0001-20</p>`;
render();route(true);
})();
