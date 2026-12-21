/* DADOS COMERCIAIS DA AVALIAÇÃO (preços, margens, custos e descontos). Ver README: hoje este arquivo é público. */
/* ============ BASE COMERCIAL (edite aqui) ============ */
// Número do WhatsApp: formato internacional, só dígitos
const CONFIG={whatsapp:WHATSAPP,reserva:100,descMarcas:100,descMarcasExtra:50,
 bateria:{bonus:50,bonusMin:95,neutroMin:84},
 // desvalorização por cor: modelo -> {cor: desconto em R$}. Rosa (15/16) e Lavanda (17) valem metade.
 cor:{"13":{"Verde":100,"(PRODUCT)RED":100},
  "13 Pro":{"Verde-alpino":100},"13 Pro Max":{"Verde-alpino":100},
  "14":{"Amarelo":100,"(PRODUCT)RED":100},
  "15":{"Verde":100,"Rosa":50,"Amarelo":100},
  "16":{"Ultramarino":100,"Rosa":50,"Verde-acinzentado":100},
  "17":{"Sálvia":100,"Lavanda":50,"Azul-névoa":100}},
 // caixa: "nao" é o padrão; caixaNao sobrescreve por modelo (linhas 17 e 16 completas)
 caixa:{sim:0,nao:-50},
 caixaNao:{"17":-150,"17 Pro":-150,"17 Pro Max":-150,"16":-100,"16 Plus":-100,"16 Pro":-100,"16 Pro Max":-100},
 cabo:{sim:50,nao:-50}};
// custo de troca da bateria por modelo
const BAT={"13":200,"14":200,"15":200,"16":300,"17":400,"13 Pro":300,"14 Pro":300,"15 Pro":300,"16 Pro":300,"17 Pro":400,"13 Pro Max":300,"14 Pro Max":300,"15 Pro Max":300,"16 Pro Max":400,"17 Pro Max":400};
// preço à vista e margem: [preço, margem] por armazenamento
const PRECO={
"13":{128:[2200,400],256:[2400,400]},"14":{128:[2400,500],256:[2600,400]},"15":{128:[3100,400],256:[3400,400]},"16":{128:[4000,500],256:[4400,500]},"17":{256:[5300,600]},
"13 Pro":{128:[2800,400],256:[3000,400]},"14 Pro":{128:[3300,500],256:[3500,500]},"15 Pro":{128:[4100,500],256:[4300,500]},"16 Pro":{128:[5000,600],256:[5200,600]},
"13 Pro Max":{128:[3000,500],256:[3200,500]},"14 Pro Max":{128:[3500,500],256:[3700,500]},"15 Pro Max":{256:[4500,500],512:[4800,500]},"16 Pro Max":{256:[5300,600],512:[5900,600]},"17 Pro Max":{256:[7500,800],512:[8200,900]}};
