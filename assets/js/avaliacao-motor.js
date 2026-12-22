/* MOTOR DE AVALIAÇÃO: regras de cálculo, sem interface. Valores-base líquidos importados da planilha. */
// @core-start
function avaliar(a,C=CONFIG){
 const acc=C.acessorios[String(a.modelo||"").split(" ")[0]];
 if(acc?.caixa.obrigatoria&&a.caixa==="nao")return{s:"inelegivel",motivo:"caixa_obrigatoria"};
 const p=(BASE[a.modelo]||{})[a.arm],bc=BAT[a.modelo];
 if(!Number.isFinite(p)||!Number.isFinite(bc))return{s:"erro",msg:"Parâmetro comercial ausente para este modelo/armazenamento."};
 if(a.defeitos&&a.defeitos.length||a.pecas&&a.pecas.length||[a.tela,a.traseira,a.laterais].includes("reparo"))return{s:"presencial"};
 if(!acc||!["orig","myfix","outra"].includes(a.orig)||!/^[0-9]{1,3}$/.test(String(a.saude))||Number(a.saude)>100||!["sim","nao"].includes(a.caixa)||!["sim","nao"].includes(a.cabo)||![a.tela,a.traseira,a.laterais].every(x=>["ok","fortes"].includes(x))||!(CORES[a.modelo]||[]).includes(a.cor))return{s:"erro",msg:"Respostas inválidas ou incompletas."};
 let v=p,bat=0;
 if(a.orig==="outra")bat=-bc;
 else{const h=+a.saude;bat=h>=C.bateria.bonusMin?C.bateria.bonus:h>=C.bateria.neutroMin?0:-bc}
 v+=bat;
 const nM=[a.tela,a.traseira,a.laterais].filter(x=>x==="fortes").length;if(nM)v-=C.descMarcas+(nM-1)*C.descMarcasExtra;
 v-=(C.cor[a.modelo]||{})[a.cor]||0;
 v+=acc.caixa[a.caixa]+acc.cabo[a.cabo];
 if(!Number.isFinite(v))return{s:"erro",msg:"Parâmetro comercial inválido."};
 if(v<=0)return{s:"presencial"};
 return{s:"ok",valor:v,bat};
}
// @core-end
