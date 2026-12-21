/* MOTOR DE AVALIAÇÃO: regras de cálculo, sem interface. Copiado sem alterações do simulador original. */
// @core-start
function avaliar(a,C=CONFIG){
 const p=(PRECO[a.modelo]||{})[a.arm],bc=BAT[a.modelo];
 if(!p||bc==null)return{s:"erro",msg:"Parâmetro comercial ausente para este modelo/armazenamento."};
 if(a.defeitos&&a.defeitos.length||a.pecas&&a.pecas.length||[a.tela,a.traseira,a.laterais].includes("reparo"))return{s:"presencial"};
 let v=p[0]-p[1]-C.reserva,bat=0;
 if(a.orig==="outra")bat=-bc;
 else{const h=+a.saude;bat=h>=C.bateria.bonusMin?C.bateria.bonus:h>=C.bateria.neutroMin?0:-bc}
 v+=bat;
 const nM=[a.tela,a.traseira,a.laterais].filter(x=>x==="fortes").length;if(nM)v-=C.descMarcas+(nM-1)*C.descMarcasExtra;
 v-=(C.cor[a.modelo]||{})[a.cor]||0;
 v+=(a.caixa==="sim"?C.caixa.sim:(C.caixaNao[a.modelo]??C.caixa.nao))+C.cabo[a.cabo];
 return v<=0?{s:"presencial"}:{s:"ok",valor:v,bat};
}
// @core-end
