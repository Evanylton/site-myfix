/* INTERFACE DA AVALIAÇÃO: etapas, resultado, imagem e WhatsApp. */
/* ============ INTERFACE ============ */
const currency=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
const brl=n=>currency.format(n);
const NEW=()=>({modelo:null,arm:null,cor:null,saude:"",orig:null,func:null,defeitos:[],fezReparo:null,pecas:[],tela:null,traseira:null,laterais:null,caixa:null,cabo:null});
const S={step:0,from:0,open:null,anim:true,rev:false,dir:1,blob:null,geracao:0,a:NEW()};
const DEF=["Face ID","Câmeras","Microfone","Alto-falantes","Botões","Carregamento","Conectividade","Outros problemas"];
const ORIG={orig:"Original Apple",myfix:"Substituída pela My Fix",outra:"Substituída em outra assistência"};
const faixa=h=>h>=95?"100% a 95%":h>=84?"94% a 84%":"83% ou menos";
const lista=x=>x.length>1?x.slice(0,-1).join(", ")+" e "+x[x.length-1]:x[0];
const marcas=a=>[["tela",a.tela],["traseira",a.traseira],["laterais",a.laterais]].filter(x=>x[1]==="fortes").map(x=>x[0]);
const $=id=>document.getElementById(id);
const nome=m=>"iPhone "+m;
const armFmt=g=>+g>=1024?(+g/1024)+" TB":g+" GB";
const temPreco=(m,g)=>Number.isFinite((BASE[m]||{})[g])&&Number.isFinite(BAT[m]);
const temAvaliacao=m=>(CAPACIDADES[m]||[]).some(g=>temPreco(m,g));
function phone(c,pro){const f=H[c]||"#d2d2d7",l=pro?'<circle cx="19" cy="17" r="4.5"/><circle cx="31" cy="17" r="4.5"/><circle cx="25" cy="28" r="4.5"/>':'<circle cx="19" cy="17" r="4.5"/><circle cx="31" cy="26" r="4.5"/>';
 return `<svg class="ph" viewBox="0 0 50 96"><rect x="1" y="1" width="48" height="94" rx="10" fill="${f}" stroke="#8e8e93" stroke-opacity=".5"/><rect x="11" y="9" width="28" height="${pro?26:24}" rx="7" fill="#000" fill-opacity=".14"/><g fill="#1d1d1f" fill-opacity=".75" transform="translate(0,-2)">${l}</g></svg>`}
const bat=(p,c)=>`<svg class="bt" viewBox="0 0 46 24"><rect x="1" y="1" width="39" height="22" rx="6" fill="none" stroke="#8e8e93" stroke-width="2"/><rect x="42" y="8" width="3" height="8" rx="1.5" fill="#8e8e93"/><rect x="4.5" y="4.5" width="${32*p}" height="15" rx="3.5" fill="${c}"/></svg>`;
function opt(k,v,label,sub,ico){const on=Array.isArray(S.a[k])?S.a[k].includes(v):String(S.a[k])===String(v);return `<button class="o${on?" on":""}" data-choice="${k}:${v}" aria-pressed="${on}" onclick="pick('${k}','${v}')">${ico||""}<span class="ot"><b>${label}</b>${sub?`<small>${sub}</small>`:""}</span><span class="ck"></span></button>`}
const chev='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
function dd(k,ph,items,cur,dis){const c=items.find(i=>String(i.v)===String(cur));return `<div class="dd"><button class="ddb${S.open===k?" op":""}${dis?" dis":""}" ${dis?"disabled":""} data-choice="dropdown:${k}" aria-expanded="${S.open===k}" onclick="tg('${k}')"><span class="${c?"":"p0"}">${c?c.l:ph}</span>${chev}</button>${S.open===k?`<div class="ddl">${items.map(i=>i.off?`<div class="ddi off">${i.l}<small>Indisponível para avaliação no momento.</small></div>`:`<button class="ddi${String(i.v)===String(cur)?" on":""}" data-choice="${k}:${i.v}" onclick="pick('${k}','${i.v}')">${i.l}</button>`).join("")}</div>`:""}</div>`}
const RESULT=4;
const TITLES=["Seu iPhone","Bateria e funcionamento","Conservação","Acessórios"];
const modelDone=a=>!!(a.modelo&&a.arm&&temPreco(a.modelo,a.arm));
const batteryDone=a=>!!(a.orig&&a.saude);
const funcDone=a=>a.func==="sim"||(a.func==="nao"&&a.defeitos.length>0);
const repairDone=a=>a.fezReparo==="nao"||(a.fezReparo==="sim"&&a.pecas.length>0);
const manualTech=a=>a.func==="nao"||a.fezReparo==="sim";
const manualLooks=a=>[a.tela,a.traseira,a.laterais].includes("reparo");
const DONE=[a=>modelDone(a)&&!!a.cor,a=>batteryDone(a)&&funcDone(a)&&repairDone(a),a=>manualLooks(a)||!!(a.tela&&a.traseira&&a.laterais),a=>!!(a.caixa&&a.cabo)];
const reduced=()=>typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const cb=()=>S.rev&&DONE[S.step](S.a)?'<button class="cf" onclick="cfm()">Confirmar mudanças e prosseguir</button>':"";
function go(n){
 if(!Number.isInteger(n)||n<0||n>RESULT)return;
 if(n>S.step&&!DONE[S.step]?.(S.a))return;
 if(n===RESULT){S.from=S.step;S.when=new Date()}
 S.dir=n<S.step?-1:1;S.geracao++;S.blob=null;S.step=n;S.open=null;S.anim=true;
 S.rev=n<RESULT&&!!DONE[n](S.a);draw();scrollTo(0,0);
 const title=$("app").querySelector("h1");if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
}
function cfm(){const a=S.a,s=S.step;if(!DONE[s]?.(a))return;
 if((s===1&&manualTech(a))||(s===2&&manualLooks(a)))return go(RESULT);go(s+1)}
function reset(){S.a=NEW();go(0)}
function voltar(){go(S.step===RESULT?S.from:S.step-1)}
function tg(k){S.open=S.open===k?null:k;draw()}
function pick(k,v){const a=S.a;S.open=null;
 if(k==="modelo"&&!temAvaliacao(v)||k==="arm"&&!temPreco(a.modelo,v)||k==="cor"&&!(CORES[a.modelo]||[]).includes(v))return draw();
 if(k==="defeitos"||k==="pecas"){a[k]=a[k].includes(v)?a[k].filter(x=>x!==v):[...a[k],v];return draw()}
 if(k==="modelo"&&a.modelo!==v){a.arm=null;a.cor=null}
 a[k]=v;if(k==="func"&&v==="sim")a.defeitos=[];if(k==="fezReparo"&&v==="nao")a.pecas=[];
 const step=S.step;
 if(!S.rev&&DONE[step](a)){
  if(step===1&&manualTech(a))return draw();
  if(step===2&&manualLooks(a))return go(RESULT);
  return go(step+1);
 }
 draw(true)}
function preview(){const a=S.a,s=S.step;if(!a.modelo||s>=RESULT)return"";
 const r=[];
 if(a.arm)r.push(["Armazenamento",armFmt(a.arm)]);
 if(a.cor)r.push(["Cor",a.cor]);
 if(s>=1&&a.saude)r.push(["Saúde da bateria",faixa(a.saude)]);
 if(s>=1&&a.orig)r.push(["Procedência da bateria",ORIG[a.orig]]);
 if(s>=1&&funcDone(a)){
  const func=a.func==="sim"?"Perfeito":"Com problemas";
  r.push(["Funcionamento",func+(repairDone(a)?(a.fezReparo==="nao"?", sem reparos":", com reparos"):"")]);
 }
 if(s>=2){
  const partes=[["Tela",a.tela],["Traseira",a.traseira],["Laterais",a.laterais]],respondidas=partes.filter(x=>x[1]);
  if(respondidas.length===3){const m=marcas(a);r.push(["Conservação",manualLooks(a)?"Requer reparo":m.length?"Marcas fortes: "+lista(m):"Bom estado"])}
  else if(respondidas.length)r.push(["Conservação",respondidas.map(([label,v])=>label.toLowerCase()+": "+(v==="ok"?"bom estado":v==="fortes"?"marcas fortes":"requer reparo")).join(" · ")]);
 }
 if(s>=3&&(a.caixa||a.cabo))r.push(["Acessórios",[a.caixa?"Caixa: "+(a.caixa==="sim"?"sim":"não"):"",a.cabo?"Cabo: "+(a.cabo==="sim"?"sim":"não"):""].filter(Boolean).join(" · ")]);
 const pic=imgOf(a.modelo,a.cor)?`<img class="ph" src="${imgOf(a.modelo,a.cor)}" alt="${nome(a.modelo)}" width="88" height="88">`:phone(a.cor||(CORES[a.modelo]||[])[0],/Pro|Air/.test(a.modelo));
 return `<div class="pv"><div class="pv-device"><div class="pt1">${nome(a.modelo)}</div>${pic}</div>${r.length?`<div class="pg">${r.map(x=>`<div data-summary="${x[0]}"><small>${x[0]}</small><b>${x[1]}</b></div>`).join("")}</div>`:""}</div>`}
const ico={tela:'<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 5h4"/></svg>',traseira:'<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><circle cx="10.5" cy="7" r="1.6"/><circle cx="10.5" cy="12" r="1.6"/><circle cx="13.5" cy="9.5" r="1.1"/></svg>',laterais:'<svg viewBox="0 0 24 24"><rect x="9.5" y="2.5" width="5" height="19" rx="2"/><path d="M12 7v2"/></svg>'};
const OKL="Excelente ou com pequenas marcas de uso";
const questionCheck=valid=>valid?'<span class="qcheck" role="img" aria-label="Respondida">✓</span>':"";
const part=(n,t,k,items)=>`<section class="pc" data-group="${k}"><div class="pch"><span class="n">${ico[k]}</span><div><small>Parte ${n} de 3${questionCheck(items.some(e=>e[0]===S.a[k]))}</small><b>${t}</b></div></div><div class="l">${items.map(e=>opt(k,e[0],e[1])).join("")}</div></section>`;
const group=(key,label,valid,body)=>`<section class="pc" data-group="${key}"><div class="pch"><div><b>${label}</b>${questionCheck(valid)}</div></div>${body}</section>`;
const cores=()=>`<div class="cols">${(CORES[S.a.modelo]||[]).map(c=>`<button class="cc${S.a.cor===c?" on":""}" data-choice="cor:${c}" aria-pressed="${S.a.cor===c}" onclick="pick('cor','${c}')"><span class="dot" style="background:${H[c]}"></span><small>${c}</small></button>`).join("")}</div>`;
const how=`<div class="how"><h2>Como funciona</h2><ol><li><i>1</i><div><b>Conte sobre o seu iPhone</b><span>Modelo, bateria e estado, em poucos toques.</span></div></li><li><i>2</i><div><b>Saiba na hora</b><span>Cálculo automático, sem precisar falar com vendedor.</span></div></li><li><i>3</i><div><b>Faça o seu upgrade</b><span>Chame a My Fix no WhatsApp e use o valor na compra de outro iPhone.</span></div></li></ol></div><p class="trust">Ainda não escolheu o próximo? <a href="${ROOT}catalogo/">Veja os iPhones disponíveis</a></p>`;
const tip=`<p class="tip">Como checar a saúde da bateria: <span class="ajt"><svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5.5" fill="#8e8e93"/><circle cx="12" cy="12" r="6.3" fill="none" stroke="#e5e5ea" stroke-width="3" stroke-dasharray="2.47 2.47"/><circle cx="12" cy="12" r="5.2" fill="#e5e5ea"/><circle cx="12" cy="12" r="2.3" fill="#8e8e93"/></svg>Ajustes</span> › Bateria › Saúde da Bateria</p>`;
const STEPS=[
()=>{const a=S.a;return `<h1>Por quanto recebemos o seu iPhone?</h1><p class="sub">Descubra agora por quanto nós recebemos o seu aparelho e use-o como entrada no seu próximo iPhone.</p>
<div class="card device-select" data-group="modelo"><span class="lb">Modelo${questionCheck(!!a.modelo)}</span>${dd("modelo","Selecione o modelo",LISTA.map(m=>({v:m,l:nome(m),off:!temAvaliacao(m)})),a.modelo)}</div>
${a.modelo?group("armazenamento","Armazenamento",modelDone(a),`<div class="storage-grid">${(CAPACIDADES[a.modelo]||[]).map(g=>temPreco(a.modelo,g)?opt("arm",g,armFmt(g)):`<button class="o storage-off" disabled><span class="ot"><b>${armFmt(g)}</b><small>Indisponível</small></span></button>`).join("")}</div>`):""}
${modelDone(a)?group("cor","Qual a cor do seu iPhone?",!!a.cor,cores()):""}${cb()}${!a.modelo?how:""}`},
()=>{const a=S.a,lst=k=>`<div class="row2 conditional">${DEF.map(d=>opt(k,d,d)).join("")}</div>`;
 const ready=DONE[1](a);
 return `<h1>Bateria e funcionamento</h1><p class="sub">Conte como está o funcionamento do seu iPhone.</p>
 ${group("saude","Qual a saúde da bateria?",!!a.saude,`${tip}<div class="l battery-options">${opt("saude",100,"100% a 95%","",bat(1,"#2fb457"))}${opt("saude",90,"94% a 84%","",bat(.72,"#f2a900"))}${opt("saude",80,"83% ou menos","",bat(.3,"#e5484d"))}</div>`)}
 ${group("orig","A bateria já foi substituída?",!!a.orig,`<div class="l">${opt("orig","orig","Não, é original Apple")}${opt("orig","myfix","Sim, pela My Fix")}${opt("orig","outra","Sim, em outra assistência")}</div>`)}
 ${batteryDone(a)?group("func","Seu iPhone funciona perfeitamente?",funcDone(a),`<div class="l">${opt("func","sim","Sim, funciona perfeitamente")}${opt("func","nao","Não, apresenta algum problema")}</div>${a.func==="nao"?`<h2 data-group="defeitos">Quais problemas?</h2>${lst("defeitos")}`:""}`):""}
 ${batteryDone(a)&&a.func?group("reparos","Já fez reparo no seu aparelho?",repairDone(a),`<div class="row2">${opt("fezReparo","nao","Não")}${opt("fezReparo","sim","Sim")}</div>${a.fezReparo==="sim"?`<h2 data-group="pecas">Qual peça foi substituída?</h2>${lst("pecas")}<p class="nt">A bateria não entra aqui: ela é perguntada em outra etapa.</p>`:""}`):""}
 ${ready&&(manualTech(a)||S.rev)?`<button class="cf" onclick="cfm()">${S.rev?"Confirmar mudanças e prosseguir":"Confirmar e continuar"}</button>`:""}`},
()=>`<h1>Como está a aparência?</h1><p class="sub">Avalie cada parte separadamente.</p>${part(1,"Tela","tela",[["ok",OKL],["fortes","Marcas fortes e muito aparentes"],["reparo","Trincada, quebrada ou com manchas"]])}${part(2,"Traseira e área da câmera","traseira",[["ok",OKL],["fortes","Marcas fortes e muito aparentes"],["reparo","Trincada ou quebrada"]])}${part(3,"Laterais","laterais",[["ok",OKL],["fortes","Marcas fortes ou pequenos amassados estéticos"],["reparo","Dano estrutural ou que exige reparo"]])}${cb()}`,
()=>`<h1>Você tem os acessórios originais?</h1>${group("caixa","Caixa original",!!S.a.caixa,`<div class="row2">${opt("caixa","sim","Sim")}${opt("caixa","nao","Não")}</div>`)}${group("cabo","Cabo original",!!S.a.cabo,`<div class="row2">${opt("cabo","sim","Sim")}${opt("cabo","nao","Não")}</div>`)}${cb()}`];
const quando=d=>{d=d||new Date();const z=n=>String(n).padStart(2,"0");return z(d.getDate())+"/"+z(d.getMonth()+1)+"/"+d.getFullYear()+" às "+z(d.getHours())+":"+z(d.getMinutes())};
function fatores(a,r){const m=marcas(a),acc=a.caixa==="sim"&&a.cabo==="sim"?"Caixa e cabo originais":a.caixa==="sim"?"Caixa original, sem cabo original":a.cabo==="sim"?"Cabo original, sem caixa original":"Sem caixa e sem cabo originais";
 return [a.orig==="outra"?"Bateria substituída em outra assistência":r.bat>0?"Bateria em ótima saúde":r.bat<0?"Bateria com saúde baixa":"Bateria com saúde dentro do esperado",m.length?"Marcas de uso forte ou aparente: "+lista(m):"Aparelho em bom estado de conservação",acc]}
// gera a imagem (PNG) do resultado, desenhada em canvas, sem bibliotecas externas
async function makeImg(){
 const a={...S.a},when=S.when,r=avaliar(a),F='-apple-system,"SF Pro Display","Segoe UI",Roboto,Helvetica,Arial,sans-serif';
 const W=1080,M=40,P=56,CW=W-2*M,TW=CW-2*P;
 const c=document.createElement("canvas");c.width=CW;c.height=3200;const x=c.getContext("2d");x.textBaseline="top";
 const rr=(X,Y,w,h,R,fill,st)=>{x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,R);else x.rect(X,Y,w,h);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=3;x.stroke()}};
 const wr=(t,w)=>{const ls=[];let l="";for(const q of String(t).split(" ")){const n=l?l+" "+q:q;if(l&&x.measureText(n).width>w){ls.push(l);l=q}else l=n}ls.push(l);return ls};
 let y=P;
 const T=(t,sz,wt,col,al,lh)=>{x.font=wt+" "+sz+"px "+F;x.fillStyle=col;x.textAlign=al;const px=al==="center"?CW/2:P;for(const l of wr(t,TW)){x.fillText(l,px,y);y+=lh}};
 T("MYFIX",34,800,"#1d1d1f","center",80);
 const im=imgOf(a.modelo,a.cor);let img=null;
 if(im)img=await new Promise(z=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>z(i);i.onerror=()=>z(null);i.src=im});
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
function prep(){S.blob=null;const id=S.geracao,r=avaliar(S.a);if(r.s==="ok"){salvarCtx(r);makeImg().then(b=>{if(id===S.geracao&&S.step===RESULT)S.blob=b}).catch(()=>{})}}
function salvarCtx(r){try{localStorage.setItem("myfix_avaliacao_v2",JSON.stringify({valor:r.valor,modelo:S.a.modelo,arm:S.a.arm,em:Date.now()}))}catch(e){}}
async function shareImg(){
 const id=S.geracao,r=avaliar(S.a);if(r.s!=="ok")return;
 const msg="Olá, My Fix! Fiz a avaliação do meu iPhone no site e quero fazer meu upgrade!";
 const b=S.blob||await makeImg();if(id!==S.geracao||!b)return;const f=new File([b],"avaliacao-myfix.png",{type:"image/png"});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:msg});return}catch(e){if(e&&e.name==="AbortError")return}}
 if(id!==S.geracao)return;
 const l=document.createElement("a");l.href=URL.createObjectURL(b);l.download="avaliacao-myfix.png";document.body.appendChild(l);l.click();l.remove();
 $("sm").textContent="Imagem da avaliação salva no seu aparelho. Anexe-a na conversa do WhatsApp que vamos abrir.";
 window.open(wa(msg),"_blank","noopener")}
function wa(txt){return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(txt)}`}
function resumo(a=S.a){const m=marcas(a);return [["Modelo",nome(a.modelo)],["Armazenamento",armFmt(a.arm)],["Cor",a.cor],["Saúde da bateria",faixa(a.saude)],["Procedência da bateria",ORIG[a.orig]],["Conservação",m.length?"Marcas de uso forte ou aparente: "+lista(m):"Bom estado"],["Caixa e cabo","Caixa: "+(a.caixa==="sim"?"sim":"não")+" · Cabo: "+(a.cabo==="sim"?"sim":"não")]]}
function resultado(an){
 const r=avaliar(S.a),a=S.a;
 if(r.s==="erro")return `<div class="res${an}"><h1>Avaliação indisponível</h1><p class="sub">${r.msg}</p></div>`;
 if(r.s==="presencial")return `<div class="res${an}"><h1>Seu iPhone precisa de uma avaliação presencial.</h1><p class="sub">Identificamos uma condição que pode exigir substituição de peças ou reparos. Como os custos desses componentes podem variar, precisamos avaliar seu aparelho pessoalmente para oferecer uma proposta justa.</p><a class="cta wa" target="_blank" rel="noopener" href="${wa("Olá, My Fix! Quero uma avaliação presencial do meu "+nome(a.modelo||"iPhone")+(a.arm?" "+armFmt(a.arm):"")+(a.cor?" "+a.cor:"")+".")}">Conversar com a My Fix pelo WhatsApp</a><a class="cta alt" href="${ROOT}catalogo/">Ver iPhones disponíveis</a><button class="rs" onclick="reset()">Refazer avaliação</button></div>`;
 const f=fatores(a,r);
 const pic=imgOf(a.modelo,a.cor)?`<img class="ph" src="${imgOf(a.modelo,a.cor)}" alt="${nome(a.modelo)}">`:phone(a.cor,/Pro|Air/.test(a.modelo));
 return `<div class="res${an}">${pic}<div class="sub" style="margin:0">Oba!! Seu iPhone foi avaliado em:</div><div class="val">${brl(r.valor)}</div><p class="sub" style="margin:0;font-size:14px">Seu próximo iPhone já ficou mais barato!<br>Você pode usar esse valor como entrada no seu upgrade.</p><p class="nt" style="margin:8px 0 0">*Avaliação realizada em ${quando(S.when)}</p><div class="sm">${resumo().map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join("")}</div><div class="fl"><b>Fatores considerados</b>${f.map(x=>`<div>${x}</div>`).join("")}</div><button class="cta" onclick="shareImg()">Quero fazer meu upgrade!</button><a class="cta alt" href="${ROOT}catalogo/">Ver iPhones disponíveis</a><p class="nt" id="sm" style="margin-top:10px"></p><p class="nt">Valor estimado com base nas informações fornecidas. Esta avaliação pode ter reajuste e está sujeita à conferência das condições físicas e funcionais do aparelho pela My Fix.</p><button class="rs" onclick="reset()">Avaliar outro aparelho</button></div>`}
// Atualiza os componentes sem repetir a animação de entrada a cada resposta.
function draw(reveal=false){
 const app=$("app"),enter=S.anim,an=enter?(S.dir<0?" anim back-in":" anim"):"";
 const oldGroups=new Map([...app.querySelectorAll("[data-group]")].map(el=>[el.dataset.group,!!el.querySelector(".qcheck")]));
 const oldSelected=new Set([...app.querySelectorAll("[data-choice].on")].map(el=>el.dataset.choice));
 const oldSummary=new Set([...app.querySelectorAll("[data-summary]")].map(el=>el.dataset.summary));
 const oldPic=app.querySelector(".pv img.ph"),active=document.activeElement?.dataset?.choice;
 S.anim=false;
 $("simulador")?.setAttribute("data-mode",S.step===RESULT?"result":"questions");
 app.innerHTML=(S.step?`<button class="bk" onclick="voltar()">‹ Voltar</button>`:"")+(S.step===RESULT?resultado(an):preview()+`<div class="step-body stage-${S.step}${an}">${STEPS[S.step]()}</div>`);
 const pic=app.querySelector(".pv img.ph");
 if(pic&&oldPic&&pic.getAttribute("src")===oldPic.getAttribute("src")){oldPic.classList.remove("image-in");pic.replaceWith(oldPic)}
 else if(pic)pic.classList.add("image-in");
 let firstNew=null;
 if(!enter){
  for(const el of app.querySelectorAll("[data-group]")){
   const key=el.dataset.group;
   if(!oldGroups.has(key)){el.classList.add("group-in");firstNew??=el}
   else if(!oldGroups.get(key)&&el.querySelector(".qcheck"))el.querySelector(".qcheck").classList.add("check-in");
  }
  for(const el of app.querySelectorAll("[data-choice].on"))if(!oldSelected.has(el.dataset.choice))el.classList.add("select-in");
  if(active){const el=[...app.querySelectorAll("[data-choice]")].find(el=>el.dataset.choice===active);if(el)el.focus({preventScroll:true});else if(active.startsWith("modelo:"))app.querySelector('[data-choice="dropdown:modelo"]')?.focus({preventScroll:true})}
 }
 for(const el of app.querySelectorAll("[data-summary]"))if(!oldSummary.has(el.dataset.summary))el.classList.add("group-in");
 if(reveal&&firstNew&&firstNew.getBoundingClientRect().bottom>window.innerHeight+30){
  firstNew.scrollIntoView({block:"start",behavior:reduced()?"auto":"smooth"});
 }
 const progress=(S.step+1)/(RESULT+1)*100;
 $("pg").style.width=progress+"%";$("pt").textContent=S.step===RESULT?"Resultado":`Etapa ${S.step+1} de ${RESULT} · ${TITLES[S.step]}`;
 $("pg").parentElement.setAttribute("aria-valuenow",String(progress));
 if(S.step===RESULT&&enter){prep();animateValue()}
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
document.addEventListener("click",e=>{if(S.open&&!e.target.closest(".dd")){S.open=null;draw()}});
draw();
