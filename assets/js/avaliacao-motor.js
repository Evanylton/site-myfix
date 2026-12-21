/* MOTOR DE AVALIAÇÃO: regras de cálculo, sem interface. Valores-base líquidos importados da planilha. */
// @core-start
function avaliar(a,C=CONFIG){
 const p=(BASE[a.modelo]||{})[a.arm],bc=BAT[a.modelo];
 if(!Number.isFinite(p)||!Number.isFinite(bc))return{s:"erro",msg:"Parâmetro comercial ausente para este modelo/armazenamento."};
 if(a.defeitos&&a.defeitos.length||a.pecas&&a.pecas.length||[a.tela,a.traseira,a.laterais].includes("reparo"))return{s:"presencial"};
 let v=p,bat=0;
 if(a.orig==="outra")bat=-bc;
 else{const h=+a.saude;bat=h>=C.bateria.bonusMin?C.bateria.bonus:h>=C.bateria.neutroMin?0:-bc}
 v+=bat;
 const nM=[a.tela,a.traseira,a.laterais].filter(x=>x==="fortes").length;if(nM)v-=C.descMarcas+(nM-1)*C.descMarcasExtra;
 v-=(C.cor[a.modelo]||{})[a.cor]||0;
 v+=(a.caixa==="sim"?C.caixa.sim:(C.caixaNao[a.modelo]??C.caixa.nao))+C.cabo[a.cabo];
 if(v<=0)return{s:"presencial"};
 const bonusMyFix=a.comprouMyFix==="sim"?150:0;
 return{s:"ok",valor:v+bonusMyFix,bat,bonusMyFix};
}
// @core-end
