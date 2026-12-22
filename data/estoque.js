/* Estoque do catálogo: iPhones e cases. Fotos ficam em assets/img/estoque/. */
var APARELHOS=[
 {id:"iphone-18-pro-max-256gb-bordo",modelo:"iPhone 18 Pro Max",arm:256,cor:"Bordô",saude:100,condicao:"Lacrado",bateriaSubstituida:false,preco:9990,foto:"assets/img/estoque/iphone-18-pro-max-256gb-bordo.jpg",fotoFull:"assets/img/estoque/iphone-18-pro-max-256gb-bordo-full.jpg",ativo:true},
 {id:"iphone-16-pro-max-256gb-deserto",modelo:"iPhone 16 Pro Max",arm:256,cor:"Deserto",saude:88,condicao:"Seminovo",bateriaSubstituida:false,preco:5490,foto:"assets/img/estoque/iphone-16-pro-max-256gb-deserto.jpg",fotoFull:"assets/img/estoque/iphone-16-pro-max-256gb-deserto-full.jpg",ativo:true},
 {id:"iphone-15-pro-max-256gb-titanio-natural",modelo:"iPhone 15 Pro Max",arm:256,cor:"Titânio natural",saude:100,condicao:"Seminovo",bateriaSubstituida:true,preco:4490,foto:"assets/img/estoque/iphone-15-pro-max-256gb-titanio-natural.jpg",fotoFull:"assets/img/estoque/iphone-15-pro-max-256gb-titanio-natural-full.jpg",ativo:true},
 {id:"iphone-15-128gb-rosa",modelo:"iPhone 15",arm:128,cor:"Rosa",saude:86,condicao:"Seminovo",adicionadoEm:"2026-12-19",bateriaSubstituida:false,preco:3090,foto:"assets/img/estoque/iphone-15-128gb-rosa.jpg",fotoFull:"assets/img/estoque/iphone-15-128gb-rosa-full.jpg",ativo:true},
 {id:"iphone-15-128gb-azul",modelo:"iPhone 15",arm:128,cor:"Azul",saude:89,condicao:"Seminovo",bateriaSubstituida:false,preco:3090,foto:"assets/img/estoque/iphone-15-128gb-azul.jpg",fotoFull:"assets/img/estoque/iphone-15-128gb-azul-full.jpg",ativo:true},
 {id:"iphone-13-128gb-estelar",modelo:"iPhone 13",arm:128,cor:"Estelar",saude:100,condicao:"Seminovo",bateriaSubstituida:true,preco:2190,foto:"assets/img/estoque/iphone-13-128gb-estelar.jpg",fotoFull:"assets/img/estoque/iphone-13-128gb-estelar-full.jpg",ativo:true},
 {id:"iphone-12-128gb-preto",modelo:"iPhone 12",arm:128,cor:"Preto",saude:100,condicao:"Seminovo",bateriaSubstituida:true,preco:1690,foto:"assets/img/estoque/iphone-12-128gb-preto.jpg",fotoFull:"assets/img/estoque/iphone-12-128gb-preto-full.jpg",ativo:true}
];
// Capas premium. Para tirar uma capa do ar: ativo:false. compat = modelos compatíveis (como aparecem após "iPhone").
var CAPAS=[
 {nome:"Degradê fosca",preco:69,parcelas:6,compat:["15","16","17","15 Pro Max","16 Pro Max","17 Pro Max","18 Pro Max"],foto:"assets/img/estoque/capa-degrade-fosca.jpg",ativo:true},
 {nome:"Couro Luxo",preco:79,parcelas:6,compat:["15 Pro Max","16 Pro Max","17","17 Pro Max","18 Pro Max"],foto:"assets/img/estoque/capa-couro-luxo.jpg",fotoFull:"assets/img/estoque/capa-couro-luxo-full.jpg",ativo:true}
];

// Vitrine editorial opcional: informe o id exato de um APARELHOS ativo e mude ativo para true.
var CATALOGO_DESTAQUE={ativo:false,id:""};
// Campos opcionais por unidade: fotos:[{foto:"assets/img/estoque/...",fotoFull:"assets/img/estoque/...",alt:"Traseira"}],
// conservacao, garantia, acessorios (texto ou lista), observacoes. fotoFull é ampliação da foto, não outra imagem.
// Também é possível usar caminhos simples em fotos:[ "assets/img/estoque/..." ]. Não preencha dados desconhecidos.
