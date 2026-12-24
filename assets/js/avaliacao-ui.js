/* INTERFACE DA AVALIAÇÃO: etapas, resultado, imagem e WhatsApp. */
/* ============ INTERFACE ============ */
const currency=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
const brl=n=>currency.format(n);
const NEW=()=>({modelo:null,arm:null,cor:null,saude:"",orig:null,func:null,defeitos:[],fezReparo:null,pecas:[],tela:null,traseira:null,laterais:null,caixa:null,cabo:null});
const S={step:0,from:0,anim:true,dir:1,completed:new Set(),expanded:false,batteryHelp:false,blob:null,geracao:0,a:NEW()};
const DEF=["Face ID","Câmeras","Microfone","Alto-falantes","Botões","Carregamento","Conectividade","Outros problemas"];
const ORIG={orig:"Original Apple",myfix:"Substituída pela My Fix",outra:"Substituída em outra assistência"};
const lista=x=>x.length>1?x.slice(0,-1).join(", ")+" e "+x[x.length-1]:x[0];
const marcas=a=>[["tela",a.tela],["traseira",a.traseira],["laterais",a.laterais]].filter(x=>x[1]==="fortes").map(x=>x[0]);
const $=id=>document.getElementById(id);
const nome=m=>"iPhone "+m;
const corLabel=c=>c==="(PRODUCT)RED"?"Vermelho":c;
const loadedImages=new Set();
function prefetchColors(m){
 for(const url of Object.values(IMG[m]||{}))if(url&&!loadedImages.has(url)){
  loadedImages.add(url);const image=new Image();image.onerror=()=>loadedImages.delete(url);image.src=url;
 }
}
function imageFallback(el){const fallback=el.dataset.fallback;if(fallback&&el.getAttribute("src")!==fallback){el.src=fallback;return}el.onerror=null;el.style.visibility="hidden";el.removeAttribute("src")}
function imageHTML(a,dimensions=true){
 const path=imgOf(a.modelo,a.cor),fallback=imgOf(a.modelo);
 return path?`<img class="ph" src="${path}" data-fallback="${fallback||""}" onerror="imageFallback(this)" alt="${nome(a.modelo)}" ${dimensions?'width="100" height="100"':""}>`:phone(a.cor||(CORES[a.modelo]||[])[0],/Pro|Air/.test(a.modelo));
}
function loadPhoneImage(path){if(!path)return Promise.resolve(null);return new Promise(z=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>z(i);i.onerror=()=>z(null);i.src=path})}

const armFmt=g=>+g>=1024?(+g/1024)+" TB":g+" GB";
const temPreco=(m,g)=>Number.isFinite((BASE[m]||{})[g])&&Number.isFinite(BAT[m]);
const temAvaliacao=m=>(CAPACIDADES[m]||[]).some(g=>temPreco(m,g));
function phone(c,pro){const f=H[c]||"#d2d2d7",l=pro?'<circle cx="19" cy="17" r="4.5"/><circle cx="31" cy="17" r="4.5"/><circle cx="25" cy="28" r="4.5"/>':'<circle cx="19" cy="17" r="4.5"/><circle cx="31" cy="26" r="4.5"/>';
 return `<svg class="ph" viewBox="0 0 50 96"><rect x="1" y="1" width="48" height="94" rx="10" fill="${f}" stroke="#8e8e93" stroke-opacity=".5"/><rect x="11" y="9" width="28" height="${pro?26:24}" rx="7" fill="#000" fill-opacity=".14"/><g fill="#1d1d1f" fill-opacity=".75" transform="translate(0,-2)">${l}</g></svg>`}
function opt(k,v,label,sub,ico){const on=Array.isArray(S.a[k])?S.a[k].includes(v):String(S.a[k])===String(v);return `<button type="button" class="o${on?" on":""}" data-choice="${k}:${v}" aria-pressed="${on}" onclick="pick('${k}','${v}')">${ico||""}<span class="ot"><b>${label}</b>${sub?`<small>${sub}</small>`:""}</span></button>`}
const chev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const RESULT=4;
const TITLES=["Seu iPhone","Condição técnica","Conservação","Acessórios"];
const modelDone=a=>!!(a.modelo&&a.arm&&temPreco(a.modelo,a.arm));
const batteryValid=v=>/^[0-9]{1,3}$/.test(String(v))&&Number(v)<=100;
const batteryDone=a=>!!a.orig&&batteryValid(a.saude);
const funcDone=a=>a.func==="sim"||(a.func==="nao"&&a.defeitos.length>0);
const repairDone=a=>a.fezReparo==="nao"||(a.fezReparo==="sim"&&a.pecas.length>0);
const manualTech=a=>a.func==="nao"||a.fezReparo==="sim";
const manualLooks=a=>[a.tela,a.traseira,a.laterais].includes("reparo");
const DONE=[a=>modelDone(a)&&!!a.cor,a=>batteryDone(a)&&funcDone(a)&&repairDone(a),a=>manualLooks(a)||!!(a.tela&&a.traseira&&a.laterais),a=>!!(a.caixa&&a.cabo)];
const reduced=()=>typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const isManualStep=(n,a=S.a)=>(n===1&&manualTech(a))||(n===2&&manualLooks(a));
const validCompleted=n=>S.completed.has(n)&&DONE[n](S.a)&&Array.from({length:n},(_,i)=>i).every(i=>S.completed.has(i)&&DONE[i](S.a)&&!isManualStep(i));
function stepper(){
 const labels=["Aparelho","Condição técnica","Conservação","Acessórios"];
 return '<ol class="steps" aria-label="Etapas da avaliação">'+labels.map((label,i)=>{
  const current=i===S.step,done=!current&&validCompleted(i),clickable=done;
  return `<li class="step-node ${current?"current":done?"done":"pending"}"><button type="button" ${clickable?`onclick="reviewStep(${i})"`:"disabled"} ${current?'aria-current="step"':""} aria-label="Etapa ${i+1}: ${label}${done?", concluída":current?", atual":", pendente"}"><span class="step-circle">${done?"✓":i+1}</span><span class="step-label">${label}</span></button></li>`
 }).join("")+'</ol>';
}
function reviewStep(n){if(n!==S.step&&validCompleted(n))go(n,true)}
function go(n,review=false){
 if(!Number.isInteger(n)||n<0||n>RESULT)return;
 if(n>S.step&&!review&&!DONE[S.step]?.(S.a))return;
 if(n===RESULT){S.from=S.step;S.when=new Date()}
 S.dir=n<S.step?-1:1;S.geracao++;S.blob=null;S.step=n;S.anim=true;
 draw();scrollTo(0,0);
 const title=$("app").querySelector("h1");if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
}
function cfm(){const a=S.a,s=S.step;if(!DONE[s]?.(a))return;
 S.completed.add(s);
 if(isManualStep(s,a))return go(RESULT);go(s+1)}
const resetIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 8 0 1 1 2.4 6M4 5v6h6"/></svg>';
const resetControl=()=>`<button type="button" class="nav-reset" onclick="requestReset(this)">${resetIcon}<span>Reiniciar avaliação</span></button>`;
let resetTrigger=null;
function reset(){S.a=NEW();S.completed.clear();S.expanded=false;S.batteryHelp=false;S.when=null;S.from=0;go(0)}
function requestReset(trigger){
 if(!Object.values(S.a).some(v=>Array.isArray(v)?v.length>0:v!==null&&v!=="")){reset();return}
 const d=$("reset-dialog");if(d.open)return;resetTrigger=trigger||document.activeElement;d.showModal();$("reset-cancel").focus();
}
function cancelReset(){const d=$("reset-dialog");if(d.open)d.close();if(resetTrigger?.isConnected)resetTrigger.focus({preventScroll:true});resetTrigger=null}
function confirmReset(){const d=$("reset-dialog");if(d.open)d.close();resetTrigger=null;reset()}

function voltar(){if(S.step>0)go(S.step===RESULT?S.from:S.step-1)}
function pick(k,v){const a=S.a;
 if(k==="modelo"&&!temAvaliacao(v)||k==="arm"&&!temPreco(a.modelo,v)||k==="cor"&&!(CORES[a.modelo]||[]).includes(v))return;
 if(k==="defeitos"||k==="pecas"){a[k]=a[k].includes(v)?a[k].filter(x=>x!==v):[...a[k],v]}
 else {
  if(String(a[k])===String(v))return;
  if(k==="modelo"&&a.modelo!==v){
   if(!temPreco(v,a.arm))a.arm=null;
   if(!(CORES[v]||[]).includes(a.cor))a.cor=null;
  }
  a[k]=v;if(k==="modelo")prefetchColors(v);if(k==="func"&&v==="sim")a.defeitos=[];if(k==="fezReparo"&&v==="nao")a.pecas=[];
 }
 S.completed.delete(S.step);
 draw();
}
function navigation(){const ready=!!DONE[S.step]?.(S.a),manual=isManualStep(S.step);
 return `<div class="wizard-nav"><button type="button" class="nav-back" onclick="voltar()" ${S.step===0?"disabled":""}>‹ Voltar</button>${resetControl()}<button type="button" class="nav-next" onclick="cfm()" ${ready?"":"disabled"}>${S.step===3||manual?"Ver avaliação":"Continuar"} <span aria-hidden="true">›</span></button></div>`}
function summaryRows(a){const r=[];
 if(a.arm)r.push(["Armazenamento",armFmt(a.arm)]);
 if(a.cor)r.push(["Cor",corLabel(a.cor)]);
 if(batteryValid(a.saude))r.push(["Saúde da bateria",Number(a.saude)+"%"]);
 if(a.orig)r.push(["Procedência da bateria",ORIG[a.orig]]);
 if(a.func)r.push(["Funcionamento",a.func==="sim"?"Perfeito":a.defeitos.length?lista(a.defeitos):"Com problemas"]);
 if(a.fezReparo)r.push(["Histórico de reparos",a.fezReparo==="nao"?"Sem reparos":a.pecas.length?lista(a.pecas):"Com reparos"]);
 const partes=[["Tela",a.tela],["Traseira",a.traseira],["Laterais",a.laterais]].filter(x=>x[1]);
 if(partes.length)r.push(["Conservação",partes.map(([label,v])=>label+": "+(v==="ok"?"bom estado":v==="fortes"?"marcas fortes":"requer reparo")).join(" · ")]);
 if(a.caixa||a.cabo)r.push(["Acessórios",[a.caixa?"Caixa: "+(a.caixa==="sim"?"sim":"não"):"",a.cabo?"Cabo: "+(a.cabo==="sim"?"sim":"não"):""].filter(Boolean).join(" · ")]);
 return r;
}
function toggleSummary(){S.expanded=!S.expanded;const card=$("summary-card");if(!card)return;card.classList.toggle("expanded",S.expanded);const b=$("summary-toggle");b.setAttribute("aria-expanded",String(S.expanded));const d=$("summary-details");d.toggleAttribute("inert",!S.expanded&&!matchMedia("(min-width: 900px)").matches)}
function preview(){const a=S.a;if(!a.modelo)return"";
 const pic=imageHTML(a);
 const meta=[a.arm?armFmt(a.arm):"",corLabel(a.cor)||""].filter(Boolean).join(" · "),rows=summaryRows(a);
 return `<aside id="summary-card" class="pv summary-card${S.expanded?" expanded":""}"><div class="summary-head">${pic}<div class="summary-meta"><small>Avaliação em andamento</small><h2>${nome(a.modelo)}</h2>${meta?`<p>${meta}</p>`:""}</div><button id="summary-toggle" type="button" aria-controls="summary-details" aria-expanded="${S.expanded}" aria-label="Expandir ou recolher resumo" onclick="toggleSummary()">${chev}</button></div><div id="summary-details" class="summary-details"><div class="summary-inner"><dl>${rows.map(([k,v])=>`<div data-summary="${k}"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div></div></aside>`}
function modelButton(){const a=S.a;return `<button id="model-picker" class="model-picker" type="button" aria-haspopup="dialog" onclick="openModels()"><span>${a.modelo?nome(a.modelo):"Selecione o modelo"}</span><span aria-hidden="true">›</span></button>`}
const normalizar=t=>String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
function modelsHTML(query=""){const q=normalizar(query),terms=q.split(/\s+/).filter(Boolean),groups=new Map();
 for(const m of LISTA){if(!terms.every(t=>normalizar(nome(m)).includes(t)))continue;const gen=m.split(" ")[0];if(!groups.has(gen))groups.set(gen,[]);groups.get(gen).push(m)}
 if(!groups.size)return '<p class="model-empty">Nenhum modelo encontrado.</p>';
 return [...groups].map(([gen,models])=>`<section class="model-generation"><h3>Linha ${gen}</h3>${models.map(m=>{const available=temAvaliacao(m),selected=m===S.a.modelo,im=imgOf(m),caps=(CAPACIDADES[m]||[]).filter(g=>temPreco(m,g));return `<button type="button" class="model-row${selected?" chosen":""}" ${available?`onclick="selectModel('${m}')"`:"disabled"} aria-pressed="${selected}">${im?`<img src="${im}" onerror="imageFallback(this)" alt="" width="48" height="48" loading="lazy">`:""}<span><b>${nome(m)}</b><small>${available?caps.map(armFmt).join(" · "):"Indisponível para avaliação no momento"}</small></span>${selected?'<span class="model-selected" aria-label="Selecionado">✓</span>':""}</button>`}).join("")}</section>`).join("");
}
function openModels(){const d=$("model-dialog"),search=$("model-search");search.value="";$("model-list").innerHTML=modelsHTML();d.classList.remove("closing");d.showModal();document.body.classList.add("model-open");$("model-close").focus()}
function filterModels(){const list=$("model-list");list.innerHTML=modelsHTML($("model-search").value);list.scrollTop=0}
function closeModels(){const d=$("model-dialog");if(!d.open||d.classList.contains("closing"))return;
 if(reduced()){d.close();return}d.classList.add("closing");setTimeout(()=>{if(d.open)d.close()},180)}
function selectModel(m){if(!temAvaliacao(m))return;pick("modelo",m);closeModels()}
const OKL="Excelente ou com pequenas marcas de uso";
const questionCheck=valid=>valid?'<span class="qcheck" role="img" aria-label="Respondida">✓</span>':"";
const part=(t,k,items)=>`<section class="question conservation" data-group="${k}"><div class="question-title">${t}${questionCheck(items.some(e=>e[0]===S.a[k]))}</div><div class="conservation-options">${items.map(e=>opt(k,e[0],e[0]==="ok"?"Bom estado":e[0]==="fortes"?"Marcas acentuadas":"Danificada",e[1])).join("")}</div></section>`;
const group=(key,label,valid,body)=>`<section class="question" data-group="${key}"><div class="question-title">${label}${questionCheck(valid)}</div>${body}</section>`;
const cores=()=>`<div class="cols">${(CORES[S.a.modelo]||[]).map(c=>`<button class="cc${S.a.cor===c?" on":""}" data-choice="cor:${c}" aria-pressed="${S.a.cor===c}" onclick="pick('cor','${c}')"><span class="dot" style="background:${H[c]}"></span><small>${corLabel(c)}</small></button>`).join("")}</div>`;
const how=`<div class="how"><h2>Como funciona</h2><ol><li><i>1</i><div><b>Conte sobre o seu iPhone</b><span>Modelo, bateria e estado, em poucos toques.</span></div></li><li><i>2</i><div><b>Saiba na hora</b><span>Cálculo automático, sem precisar falar com vendedor.</span></div></li><li><i>3</i><div><b>Faça o seu upgrade</b><span>Chame a My Fix no WhatsApp e use o valor na compra de outro iPhone.</span></div></li></ol></div><p class="trust">Ainda não escolheu o próximo? <a href="${ROOT}catalogo/">Veja os iPhones disponíveis</a></p>`;
const escapeAttr=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const batteryError=v=>v!==""&&!batteryValid(v);
function batteryField(){
 const raw=S.a.saude,invalid=batteryError(raw);
 return `<p class="battery-description">Informe a capacidade máxima da bateria do seu iPhone.</p>
 <div class="battery-input-wrap${invalid?" invalid":""}"><input id="battery-capacity" aria-label="Saúde da bateria" aria-describedby="battery-error" aria-invalid="${invalid}" type="text" inputmode="numeric" pattern="[0-9]{1,3}" autocomplete="off" placeholder="Ex.: 87" value="${escapeAttr(raw)}" oninput="updateBattery(this.value)"><span aria-hidden="true">%</span></div>
 <p id="battery-error" class="battery-error" role="status" ${invalid?"":"hidden"}>Informe um número inteiro entre 0 e 100.</p>
 <details class="battery-help" ${S.batteryHelp?"open":""} ontoggle="S.batteryHelp=this.open"><summary>Como consultar a capacidade máxima?</summary><p>Acesse Ajustes → Bateria → Saúde da Bateria e consulte a capacidade máxima.</p></details>`;
}
function updateBattery(value){
 if(S.step!==1)return;
 const raw=String(value);
 if(raw!==S.a.saude){S.a.saude=raw;S.completed.delete(1)}
 const valid=batteryValid(raw),invalid=batteryError(raw),input=$("battery-capacity");
 if(input){input.setAttribute("aria-invalid",String(invalid));input.parentElement.classList.toggle("invalid",invalid)}
 const error=$("battery-error");if(error)error.hidden=!invalid;
 const title=$("app").querySelector('[data-group="saude"] .question-title');
 if(title){const check=title.querySelector(".qcheck");if(valid&&!check)title.insertAdjacentHTML("beforeend",questionCheck(true).replace('class="qcheck"','class="qcheck check-in"'));else if(!valid&&check)check.remove()}
 const next=$("app").querySelector(".nav-next");if(next)next.disabled=!DONE[1](S.a);
 $("wizard-steps").innerHTML=stepper();
 // Atualiza apenas os dados do resumo, sem recriar o input nem fechar o teclado.
 const dl=$("app").querySelector("#summary-details dl");if(dl)dl.innerHTML=summaryRows(S.a).map(([k,v])=>`<div data-summary="${k}"><dt>${k}</dt><dd>${v}</dd></div>`).join("");
}
const STEPS=[
()=>{const a=S.a;return `<h1>Por quanto recebemos o seu iPhone?</h1><p class="sub">Descubra quanto vale seu aparelho e use-o como entrada no próximo iPhone.</p>
<div class="question-surface">${group("modelo","Modelo",!!a.modelo,modelButton())}
${a.modelo?group("armazenamento","Armazenamento",modelDone(a),`<div class="storage-grid">${(CAPACIDADES[a.modelo]||[]).map(g=>temPreco(a.modelo,g)?opt("arm",g,armFmt(g)):`<button class="o storage-off" disabled><span class="ot"><b>${armFmt(g)}</b><small>Indisponível</small></span></button>`).join("")}</div>`):""}
${a.modelo?group("cor","Cor do aparelho",!!a.cor,cores()):""}</div>${!a.modelo?how:""}`},
()=>{const a=S.a,lst=k=>`<div class="multi-options">${DEF.map(d=>opt(k,d,d)).join("")}</div>`;
 return `<h1>Condição técnica.</h1><p class="sub">Vamos conhecer melhor o seu iPhone.</p><div class="question-surface technical">
 ${group("saude","Saúde da bateria",batteryValid(a.saude),batteryField())}
 ${group("orig","Condição da bateria",!!a.orig,`<div class="choice-list three">${opt("orig","orig","Original Apple")}${opt("orig","myfix","Substituída pela My Fix")}${opt("orig","outra","Substituída em outra assistência")}</div>`)}
 ${group("func","Funcionamento",funcDone(a),`<div class="choice-list">${opt("func","sim","Tudo funcionando perfeitamente")}${opt("func","nao","Apresenta alguma falha de funcionamento.")}</div>${a.func==="nao"?`<h2 data-group="defeitos">Quais problemas?</h2>${lst("defeitos")}`:""}`)}
 ${group("reparos","Histórico de manutenção",repairDone(a),`<div class="segments">${opt("fezReparo","nao","Nunca reparado")}${opt("fezReparo","sim","Já passou por reparo")}</div>${a.fezReparo==="sim"?`<h2 data-group="pecas">Qual peça foi substituída?</h2>${lst("pecas")}<p class="nt">A bateria não entra aqui: ela é perguntada em outra etapa.</p>`:""}`)}</div>`},
()=>`<h1>Como está a aparência?</h1><p class="sub">Avalie cada parte separadamente.</p><div class="question-surface">${part("Tela","tela",[["ok",OKL],["fortes","Marcas fortes e muito aparentes"],["reparo","Trincada, quebrada ou com manchas"]])}${part("Traseira e área da câmera","traseira",[["ok",OKL],["fortes","Marcas fortes e muito aparentes"],["reparo","Trincada ou quebrada"]])}${part("Laterais","laterais",[["ok",OKL],["fortes","Marcas fortes ou pequenos amassados estéticos"],["reparo","Dano estrutural ou que exige reparo"]])}</div>`,
()=>`<h1>Você tem os acessórios originais?</h1><div class="question-surface">${group("caixa","Caixa original",!!S.a.caixa,`<div class="segments">${opt("caixa","sim","Sim")}${opt("caixa","nao","Não")}</div>`)}${group("cabo","Cabo original",!!S.a.cabo,`<div class="segments">${opt("cabo","sim","Sim")}${opt("cabo","nao","Não")}</div>`)}</div>`];
const quando=d=>{d=d||new Date();const z=n=>String(n).padStart(2,"0");return z(d.getDate())+"/"+z(d.getMonth()+1)+"/"+d.getFullYear()+" às "+z(d.getHours())+":"+z(d.getMinutes())};
function fatores(a,r){const m=marcas(a),acc=a.caixa==="sim"&&a.cabo==="sim"?"Caixa e cabo originais":a.caixa==="sim"?"Caixa original, sem cabo original":a.cabo==="sim"?"Cabo original, sem caixa original":"Sem caixa e sem cabo originais";
 return [a.orig==="outra"?"Bateria substituída em outra assistência":r.bat>0?"Bateria em ótima saúde":r.bat<0?"Bateria com saúde baixa":"Bateria com saúde dentro do esperado",m.length?"Marcas de uso forte ou aparente: "+lista(m):"Aparelho em bom estado de conservação",acc]}
// gera a imagem (PNG) do resultado, desenhada em canvas, sem bibliotecas externas
async function makeImg(){
 const a={...S.a},when=S.when,r=avaliar(a);if(r.s!=="ok")return null;
 const F='-apple-system,"SF Pro Display","Segoe UI",Roboto,Helvetica,Arial,sans-serif';
 const W=1080,M=40,P=56,CW=W-2*M,TW=CW-2*P;
 const c=document.createElement("canvas");c.width=CW;c.height=3200;const x=c.getContext("2d");x.textBaseline="top";
 const rr=(X,Y,w,h,R,fill,st)=>{x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,R);else x.rect(X,Y,w,h);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=3;x.stroke()}};
 const wr=(t,w)=>{const ls=[];let l="";for(const q of String(t).split(" ")){const n=l?l+" "+q:q;if(l&&x.measureText(n).width>w){ls.push(l);l=q}else l=n}ls.push(l);return ls};
 let y=P;
 const T=(t,sz,wt,col,al,lh)=>{x.font=wt+" "+sz+"px "+F;x.fillStyle=col;x.textAlign=al;const px=al==="center"?CW/2:P;for(const l of wr(t,TW)){x.fillText(l,px,y);y+=lh}};
 T("MYFIX",34,800,"#1d1d1f","center",80);
 const im=imgOf(a.modelo,a.cor),fallback=imgOf(a.modelo);let img=await loadPhoneImage(im);
 if(!img&&fallback!==im)img=await loadPhoneImage(fallback);
 const ph=300;
 if(img){const w=img.width/img.height*ph;x.drawImage(img,(CW-w)/2,y,w,ph)}
 else{const s=ph/96,X=(CW-50*s)/2,pro=/Pro|Air/.test(a.modelo);
  rr(X+s,y+s,48*s,94*s,10*s,H[a.cor]||"#d2d2d7","rgba(142,142,147,.6)");
  rr(X+11*s,y+9*s,28*s,(pro?26:24)*s,7*s,"rgba(0,0,0,.14)");
  x.fillStyle="rgba(29,29,31,.75)";for(const [cx,cy] of pro?[[19,15],[31,15],[25,26]]:[[19,15],[31,24]]){x.beginPath();x.arc(X+cx*s,y+cy*s,4.5*s,0,7);x.fill()}}
 y+=ph+12;
 y+=24;
 T("Oba!! Seu iPhone foi avaliado em:",36,500,"#6e6e73","center",52);y+=4;
 T(brl(r.valor),124,800,"#1d1d1f","center",140);y+=6;
 T("Seu próximo iPhone já ficou mais barato!",28,400,"#6e6e73","center",42);
 T("Você pode usar esse valor como entrada no seu upgrade.",28,400,"#6e6e73","center",42);y+=6;
 T("*Avaliação realizada em "+quando(when),24,400,"#8a8a8f","center",36);y+=20;
 for(const [k,v] of resumo(a)){x.font="500 30px "+F;const ls=wr(v,560);
  x.font="400 28px "+F;x.fillStyle="#6e6e73";x.textAlign="left";x.fillText(k,P,y+20);
  x.font="500 30px "+F;x.fillStyle="#1d1d1f";x.textAlign="right";ls.forEach((l,i)=>x.fillText(l,CW-P,y+20+i*40));
  y+=ls.length*40+40;x.fillStyle="#e3e3e8";x.fillRect(P,y-1,TW,2)}
 y+=34;x.font="400 29px "+F;const fl=fatores(a,r).map(f=>wr(f,TW-90)),bh=34+54+fl.reduce((t,l)=>t+l.length*40+8,0)+22;
 rr(P,y,TW,bh,28,"#f5f5f7");let yy=y+34;x.textAlign="left";x.font="700 30px "+F;x.fillStyle="#1d1d1f";x.fillText("Fatores considerados",P+36,yy);yy+=54;
 x.font="400 29px "+F;fl.forEach(ls=>{ls.forEach((l,i)=>{if(!i){x.fillStyle="#0a74da";x.beginPath();x.arc(P+44,yy+17,6,0,7);x.fill()}x.fillStyle="#1d1d1f";x.fillText(l,P+70,yy);yy+=40});yy+=8});
 y+=bh+36;
 T("Valor estimado com base nas informações fornecidas. Esta avaliação pode ter reajuste e está sujeita à conferência do aparelho pela My Fix.",24,400,"#8a8a8f","center",34);y+=14;
 T("My Fix · Assú/RN · Loja especializada em iPhones",26,600,"#6e6e73","center",38);
 const ch=y+30,o=document.createElement("canvas");o.width=W;o.height=ch+2*M;const g=o.getContext("2d");
 g.fillStyle="#F5F5F7";g.fillRect(0,0,W,o.height);g.fillStyle="#fff";g.beginPath();if(g.roundRect)g.roundRect(M,M,CW,ch,56);else g.rect(M,M,CW,ch);g.fill();g.drawImage(c,0,0,CW,ch,M,M,CW,ch);
 return new Promise(z=>o.toBlob(z,"image/png"))}
function prep(){S.blob=null;const id=S.geracao,r=avaliar(S.a);if(r.s==="ok"){makeImg().then(b=>{if(id===S.geracao&&S.step===RESULT)S.blob=b}).catch(()=>{})}}
async function shareImg(){
 const id=S.geracao,r=avaliar(S.a);if(r.s!=="ok")return;
 const msg="Olá, My Fix! Fiz a avaliação do meu iPhone no site e quero fazer meu upgrade!";
 const b=S.blob||await makeImg();if(id!==S.geracao||!b)return;const f=new File([b],"avaliacao-myfix.png",{type:"image/png"});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:msg});return}catch(e){if(e&&e.name==="AbortError")return}}
 if(id!==S.geracao)return;
 const l=document.createElement("a"),url=URL.createObjectURL(b);l.href=url;l.download="avaliacao-myfix.png";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 $("sm").textContent="Imagem da avaliação salva no seu aparelho. Anexe-a na conversa do WhatsApp que vamos abrir.";
 window.open(wa(msg),"_blank","noopener")}
function wa(txt){return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(txt)}`}
function resumo(a=S.a){const m=marcas(a);return [["Modelo",nome(a.modelo)],["Armazenamento",armFmt(a.arm)],["Cor",corLabel(a.cor)],["Saúde da bateria",Number(a.saude)+"%"],["Procedência da bateria",ORIG[a.orig]],["Conservação",m.length?"Marcas de uso forte ou aparente: "+lista(m):"Bom estado"],["Caixa e cabo","Caixa: "+(a.caixa==="sim"?"sim":"não")+" · Cabo: "+(a.cabo==="sim"?"sim":"não")]]}
// Mesmo padrão de linhas do resultado financeiro, com os dados efetivamente preenchidos.
function resultRows(rows){return rows.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join("")}
function manualReasons(a){
 const reasons=[];
 // Os itens abaixo correspondem às condições de encaminhamento já verificadas pelo motor.
 // Não atribuir motivo a uma avaliação presencial que não possui essas respostas.
 if(a.defeitos?.length)reasons.push("Falha de funcionamento");
 if(a.pecas?.length)reasons.push("Histórico de reparos");
 if(a.tela==="reparo")reasons.push("Condição da tela");
 if(a.traseira==="reparo")reasons.push("Condição da traseira");
 if(a.laterais==="reparo")reasons.push("Condição da estrutura do aparelho");
 return reasons;
}
function resultadoPresencial(an,a){
 const rows=[...(a.modelo?[["Modelo",nome(a.modelo)]]:[]),...summaryRows(a).map(([k,v])=>[k==="Procedência da bateria"?"Condição da bateria":k,v])];
 const reasons=manualReasons(a);
 const msg="Olá, My Fix! Quero uma avaliação presencial do meu "+nome(a.modelo||"iPhone")+(a.arm?" "+armFmt(a.arm):"")+(a.cor?" "+corLabel(a.cor):"")+".";
 return `<div class="res res-presencial${an}">${a.modelo?imageHTML(a,false):""}<h1>Avaliação presencial necessária</h1><p class="sub">Precisamos analisar seu iPhone pessoalmente para determinar o valor de avaliação.</p>${rows.length?`<section class="manual-summary" aria-labelledby="manual-summary-title"><h2 id="manual-summary-title">Resumo do aparelho</h2><div class="sm">${resultRows(rows)}</div></section>`:""}${reasons.length?`<section class="manual-reasons fl" aria-labelledby="manual-reasons-title"><h2 id="manual-reasons-title">Motivo do encaminhamento</h2><ul>${reasons.map(reason=>`<li>${reason}</li>`).join("")}</ul></section>`:""}<a class="cta" target="_blank" rel="noopener noreferrer" href="${wa(msg)}">Fale com nossa equipe</a><button type="button" class="rs" onclick="requestReset(this)">Reiniciar avaliação</button><a class="cta alt" href="${ROOT}catalogo/">Ver iPhones disponíveis</a></div>`;
}
function resultado(an){
 const r=avaliar(S.a),a=S.a;
 if(r.s==="erro")return `<div class="res${an}"><h1>Avaliação indisponível</h1><p class="sub">${r.msg}</p></div>`;
 if(r.s==="inelegivel"&&r.motivo==="caixa_obrigatoria")return `<div class="res${an}"><h1>Caixa original obrigatória</h1><p class="sub">Para aparelhos da linha iPhone 18, a apresentação da caixa original é obrigatória para o recebimento na MyFix.</p><a class="cta wa" target="_blank" rel="noopener" href="${wa("Olá, My Fix! Tenho uma dúvida sobre a obrigatoriedade da caixa original para a linha iPhone 18.")}">Esclarecer dúvidas pelo WhatsApp</a><button class="rs" onclick="requestReset(this)">Refazer avaliação</button></div>`;
 if(r.s==="presencial")return resultadoPresencial(an,a);
 const f=fatores(a,r);
 const pic=imageHTML(a,false);
 return `<div class="res${an}">${pic}<div class="sub" style="margin:0">Oba!! Seu iPhone foi avaliado em:</div><div class="val">${brl(r.valor)}</div><p class="sub" style="margin:0;font-size:14px">Seu próximo iPhone já ficou mais barato!<br>Você pode usar esse valor como entrada no seu upgrade.</p><p class="nt" style="margin:8px 0 0">*Avaliação realizada em ${quando(S.when)}</p><div class="sm">${resultRows(resumo())}</div><div class="fl"><b>Fatores considerados</b>${f.map(x=>`<div>${x}</div>`).join("")}</div><button class="cta" onclick="shareImg()">Quero fazer meu upgrade!</button><a class="cta alt" href="${ROOT}catalogo/">Ver iPhones disponíveis</a><p class="nt" id="sm" style="margin-top:10px"></p><p class="nt">Valor estimado com base nas informações fornecidas. Esta avaliação pode ter reajuste e está sujeita à conferência das condições físicas e funcionais do aparelho pela My Fix.</p><button class="rs" onclick="requestReset(this)">Avaliar outro aparelho</button></div>`}
// Atualiza os componentes sem repetir a animação de entrada a cada resposta.
function draw(){
 const app=$("app"),enter=S.anim,an=enter?(S.dir<0?" anim back-in":" anim"):"",result=S.step===RESULT;
 const oldGroups=new Map([...app.querySelectorAll("[data-group]")].map(el=>[el.dataset.group,!!el.querySelector(".qcheck")]));
 const oldSelected=new Set([...app.querySelectorAll("[data-choice].on")].map(el=>el.dataset.choice));
 const oldSummary=new Set([...app.querySelectorAll("[data-summary]")].map(el=>el.dataset.summary));
 const oldPic=app.querySelector(".pv img.ph"),active=document.activeElement?.dataset?.choice;
 S.anim=false;
 $("simulador").setAttribute("data-mode",result?"result":"questions");document.body.classList.toggle("wizard-active",!result);
 $("wizard-steps").innerHTML=result?"":stepper();
 app.innerHTML=result?`<div class="result-controls"><button class="bk" onclick="voltar()">‹ Voltar</button>${resetControl()}</div>`+resultado(an):`<div class="wizard-layout${S.a.modelo?" has-summary":""}">${preview()}<div class="wizard-main"><div class="step-body stage-${S.step}${an}">${STEPS[S.step]()}</div>${navigation()}</div></div>`;
 const pic=app.querySelector(".pv img.ph");
 if(pic&&oldPic&&pic.getAttribute("src")===oldPic.getAttribute("src")){oldPic.classList.remove("image-in");pic.replaceWith(oldPic)}else if(pic){if(pic.complete&&pic.naturalWidth)pic.classList.add("image-in");else pic.addEventListener("load",()=>pic.classList.add("image-in"),{once:true})}
 if(!enter){
  for(const el of app.querySelectorAll("[data-group]")){const key=el.dataset.group;if(!oldGroups.has(key))el.classList.add("group-in");else if(!oldGroups.get(key)&&el.querySelector(".qcheck"))el.querySelector(".qcheck").classList.add("check-in")}
  for(const el of app.querySelectorAll("[data-choice].on"))if(!oldSelected.has(el.dataset.choice))el.classList.add("select-in");
  if(active){const el=[...app.querySelectorAll("[data-choice]")].find(el=>el.dataset.choice===active);if(el)el.focus({preventScroll:true})}
 }
 for(const el of app.querySelectorAll("[data-summary]"))if(!oldSummary.has(el.dataset.summary))el.classList.add("group-in");
 const details=$("summary-details");if(details)details.toggleAttribute("inert",!S.expanded&&!matchMedia("(min-width: 900px)").matches);
 const progress=(S.step+1)/(RESULT+1)*100;
 $("pg").style.width=progress+"%";$("pt").textContent=result?"Resultado":`Etapa ${S.step+1} de ${RESULT} · ${TITLES[S.step]}`; $("pg").parentElement.setAttribute("aria-valuenow",String(progress));
 if(result&&enter){prep();animateValue()}
}
function animateValue(){
 const el=$("app").querySelector(".val");if(!el)return;
 el.classList.add("value-in");
 if(reduced()||typeof requestAnimationFrame!=="function")return;
 const value=avaliar(S.a).valor,gen=S.geracao,duration=260;
 // A amostra animada é decorativa e parte próxima do valor para evitar oscilar dígitos.
 const visual=document.createElement("span");visual.setAttribute("aria-hidden","true");visual.className="value-visual";visual.textContent=el.textContent;
 const accessible=document.createElement("span");accessible.className="sr-only";accessible.textContent=el.textContent;
 el.replaceChildren(visual,accessible);
 const start=performance.now(),initial=Math.max(0,value-Math.min(value,value*.06));
 function tick(now){if(gen!==S.geracao||!el.isConnected)return;const t=Math.min(1,(now-start)/duration);visual.textContent=brl(Math.round((initial+(value-initial)*(1-(1-t)**3))*100)/100);if(t<1)requestAnimationFrame(tick);else visual.textContent=brl(value)}
 requestAnimationFrame(tick)
}
const resetDialog=$("reset-dialog");
resetDialog.addEventListener("cancel",e=>{e.preventDefault();cancelReset()});
const modelDialog=$("model-dialog");
modelDialog.addEventListener("cancel",e=>{e.preventDefault();closeModels()});
modelDialog.addEventListener("click",e=>{if(e.target===modelDialog){const r=modelDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModels()}});
modelDialog.addEventListener("close",()=>{modelDialog.classList.remove("closing");document.body.classList.remove("model-open");$("model-picker")?.focus({preventScroll:true})});
const summaryMedia=matchMedia("(min-width: 900px)");const updateSummaryMedia=()=>{const d=$("summary-details");if(d)d.toggleAttribute("inert",!S.expanded&&!summaryMedia.matches)};
if(summaryMedia.addEventListener)summaryMedia.addEventListener("change",updateSummaryMedia);else summaryMedia.addListener(updateSummaryMedia);
function institutionalFooter(){
 const footer=$("simulator-footer");if(!footer)return;
 footer.innerHTML=`<div class="institutional-top"><span>© <strong>MyFix</strong> ${new Date().getFullYear()}</span>${INSTAGRAM?`<a href="https://instagram.com/${INSTAGRAM}" target="_blank" rel="noopener noreferrer">@${INSTAGRAM}</a>`:""}</div><p>${ENDERECO.join(" · ")}</p><p>CNPJ: 43.273.842/0001-20</p>`;
}
institutionalFooter();
draw();
