/* Modelos, cores e imagens exibidos na avaliação. */
// Modelos aceitos na avaliação. Não receber iPhone 13 mini, 16e, 17e ou Air.
const LISTA=["18 Pro Max","18 Pro","17 Pro Max","17 Pro","17","16 Pro Max","16 Pro","16 Plus","16","15 Pro Max","15 Pro","15 Plus","15","14 Pro Max","14 Pro","14 Plus","14","13 Pro Max","13 Pro","13"];
// Imagens locais por modelo e cor. default mantém a imagem padrão; a chave da cor é o identificador comercial.
const IMG={
  "18 Pro Max":{"default":ROOT+"assets/img/avaliacao/iphone-18-pro-max-render.png", "Preto":ROOT+"assets/img/avaliacao/iphone-18-pro-max/preto.webp", "Prateado":ROOT+"assets/img/avaliacao/iphone-18-pro-max/prateado.webp", "Glacier":ROOT+"assets/img/avaliacao/iphone-18-pro-max/glacier.webp", "Bordô":ROOT+"assets/img/avaliacao/iphone-18-pro-max/bordo.webp"},
  "18 Pro":{"default":ROOT+"assets/img/avaliacao/iphone-18-pro-render.png", "Preto":ROOT+"assets/img/avaliacao/iphone-18-pro/preto.webp", "Prateado":ROOT+"assets/img/avaliacao/iphone-18-pro/prateado.webp", "Glacier":ROOT+"assets/img/avaliacao/iphone-18-pro/glacier.webp", "Bordô":ROOT+"assets/img/avaliacao/iphone-18-pro/bordo.webp"},
  "17 Pro Max":{"default":ROOT+"assets/img/avaliacao/iphone-17-pro-max-render.png", "Prateado":ROOT+"assets/img/avaliacao/iphone-17-pro-max/prateado.webp", "Azul-profundo":ROOT+"assets/img/avaliacao/iphone-17-pro-max/azul-profundo.webp", "Laranja-cósmico":ROOT+"assets/img/avaliacao/iphone-17-pro-max/laranja-cosmico.webp"},
  "17 Pro":{"default":ROOT+"assets/img/avaliacao/iphone-17-pro-render.png", "Prateado":ROOT+"assets/img/avaliacao/iphone-17-pro/prateado.webp"},
  "17":{"default":ROOT+"assets/img/avaliacao/iphone-17-render.png", "Preto":ROOT+"assets/img/avaliacao/iphone-17/preto.webp", "Branco":ROOT+"assets/img/avaliacao/iphone-17/branco.webp", "Azul-névoa":ROOT+"assets/img/avaliacao/iphone-17/azul-nevoa.webp", "Sálvia":ROOT+"assets/img/avaliacao/iphone-17/salvia.webp", "Lavanda":ROOT+"assets/img/avaliacao/iphone-17/lavanda.webp"},
  "16 Pro Max":{"default":ROOT+"assets/img/avaliacao/iphone-16-pro-max-render.png", "Titânio preto":ROOT+"assets/img/avaliacao/iphone-16-pro-max/titanio-preto.webp", "Titânio branco":ROOT+"assets/img/avaliacao/iphone-16-pro-max/titanio-branco.webp", "Titânio natural":ROOT+"assets/img/avaliacao/iphone-16-pro-max/titanio-natural.webp", "Titânio-deserto":ROOT+"assets/img/avaliacao/iphone-16-pro-max/titanio-deserto.webp"},
  "16 Pro":{"default":ROOT+"assets/img/avaliacao/iphone-16-pro-render.png", "Titânio preto":ROOT+"assets/img/avaliacao/iphone-16-pro/titanio-preto.webp", "Titânio branco":ROOT+"assets/img/avaliacao/iphone-16-pro/titanio-branco.webp", "Titânio natural":ROOT+"assets/img/avaliacao/iphone-16-pro/titanio-natural.webp", "Titânio-deserto":ROOT+"assets/img/avaliacao/iphone-16-pro/titanio-deserto.webp"},
  "16 Plus":{"default":ROOT+"assets/img/avaliacao/iphone-16-plus-render.png", "Preto":ROOT+"assets/img/avaliacao/iphone-16-plus/preto.webp", "Branco":ROOT+"assets/img/avaliacao/iphone-16-plus/branco.webp", "Rosa":ROOT+"assets/img/avaliacao/iphone-16-plus/rosa.webp", "Verde-acinzentado":ROOT+"assets/img/avaliacao/iphone-16-plus/verde-acinzentado.webp", "Ultramarino":ROOT+"assets/img/avaliacao/iphone-16-plus/ultramarino.webp"},
  "16":{"default":ROOT+"assets/img/avaliacao/iphone-16-render.png", "Preto":ROOT+"assets/img/avaliacao/iphone-16/preto.webp", "Branco":ROOT+"assets/img/avaliacao/iphone-16/branco.webp", "Rosa":ROOT+"assets/img/avaliacao/iphone-16/rosa.webp", "Verde-acinzentado":ROOT+"assets/img/avaliacao/iphone-16/verde-acinzentado.webp", "Ultramarino":ROOT+"assets/img/avaliacao/iphone-16/ultramarino.webp"},
  "15 Pro Max":{"default":ROOT+"assets/img/avaliacao/iphone-15-pro-max-render.png", "Titânio natural":ROOT+"assets/img/avaliacao/iphone-15-pro-max/titanio-natural.webp", "Titânio azul":ROOT+"assets/img/avaliacao/iphone-15-pro-max/titanio-azul.webp", "Titânio branco":ROOT+"assets/img/avaliacao/iphone-15-pro-max/titanio-branco.webp", "Titânio preto":ROOT+"assets/img/avaliacao/iphone-15-pro-max/titanio-preto.webp"},
  "15 Pro":{"default":ROOT+"assets/img/avaliacao/iphone-15-pro-render.png", "Titânio natural":ROOT+"assets/img/avaliacao/iphone-15-pro/titanio-natural.webp", "Titânio azul":ROOT+"assets/img/avaliacao/iphone-15-pro/titanio-azul.webp", "Titânio branco":ROOT+"assets/img/avaliacao/iphone-15-pro/titanio-branco.webp", "Titânio preto":ROOT+"assets/img/avaliacao/iphone-15-pro/titanio-preto.webp"},
  "15 Plus":{"default":ROOT+"assets/img/avaliacao/iphone-15-plus-render.png", "Preto":ROOT+"assets/img/avaliacao/iphone-15-plus/preto.webp", "Azul":ROOT+"assets/img/avaliacao/iphone-15-plus/azul.webp", "Verde":ROOT+"assets/img/avaliacao/iphone-15-plus/verde.webp", "Amarelo":ROOT+"assets/img/avaliacao/iphone-15-plus/amarelo.webp", "Rosa":ROOT+"assets/img/avaliacao/iphone-15-plus/rosa.webp"},
  "15":{"default":ROOT+"assets/img/avaliacao/iphone-15-render.png", "Preto":ROOT+"assets/img/avaliacao/iphone-15/preto.webp", "Azul":ROOT+"assets/img/avaliacao/iphone-15/azul.webp", "Verde":ROOT+"assets/img/avaliacao/iphone-15/verde.webp", "Amarelo":ROOT+"assets/img/avaliacao/iphone-15/amarelo.webp", "Rosa":ROOT+"assets/img/avaliacao/iphone-15/rosa.webp"},
  "14 Pro Max":{"default":ROOT+"assets/img/avaliacao/iphone-14-pro-max-render.png", "Preto-espacial":ROOT+"assets/img/avaliacao/iphone-14-pro-max/preto-espacial.webp", "Prateado":ROOT+"assets/img/avaliacao/iphone-14-pro-max/prateado.webp", "Dourado":ROOT+"assets/img/avaliacao/iphone-14-pro-max/dourado.webp", "Roxo-profundo":ROOT+"assets/img/avaliacao/iphone-14-pro-max/roxo-profundo.webp"},
  "14 Pro":{"default":ROOT+"assets/img/avaliacao/iphone-14-pro-render.png", "Preto-espacial":ROOT+"assets/img/avaliacao/iphone-14-pro/preto-espacial.webp", "Prateado":ROOT+"assets/img/avaliacao/iphone-14-pro/prateado.webp", "Dourado":ROOT+"assets/img/avaliacao/iphone-14-pro/dourado.webp", "Roxo-profundo":ROOT+"assets/img/avaliacao/iphone-14-pro/roxo-profundo.webp"},
  "14 Plus":{"default":ROOT+"assets/img/avaliacao/iphone-14-plus-render.png", "Meia-noite":ROOT+"assets/img/avaliacao/iphone-14-plus/meia-noite.webp", "Estelar":ROOT+"assets/img/avaliacao/iphone-14-plus/estelar.webp", "Azul":ROOT+"assets/img/avaliacao/iphone-14-plus/azul.webp", "Roxo":ROOT+"assets/img/avaliacao/iphone-14-plus/roxo.webp", "Amarelo":ROOT+"assets/img/avaliacao/iphone-14-plus/amarelo.webp", "(PRODUCT)RED":ROOT+"assets/img/avaliacao/iphone-14-plus/vermelho.webp"},
  "14":{"default":ROOT+"assets/img/avaliacao/iphone-14-render.png", "Meia-noite":ROOT+"assets/img/avaliacao/iphone-14/meia-noite.webp", "Estelar":ROOT+"assets/img/avaliacao/iphone-14/estelar.webp", "Azul":ROOT+"assets/img/avaliacao/iphone-14/azul.webp", "Roxo":ROOT+"assets/img/avaliacao/iphone-14/roxo.webp", "Amarelo":ROOT+"assets/img/avaliacao/iphone-14/amarelo.webp", "(PRODUCT)RED":ROOT+"assets/img/avaliacao/iphone-14/vermelho.webp"},
  "13 Pro Max":{"default":ROOT+"assets/img/avaliacao/iphone-13-pro-max-render.png", "Grafite":ROOT+"assets/img/avaliacao/iphone-13-pro-max/grafite.webp", "Prateado":ROOT+"assets/img/avaliacao/iphone-13-pro-max/prateado.webp", "Dourado":ROOT+"assets/img/avaliacao/iphone-13-pro-max/dourado.webp", "Azul-sierra":ROOT+"assets/img/avaliacao/iphone-13-pro-max/azul-sierra.webp", "Verde-alpino":ROOT+"assets/img/avaliacao/iphone-13-pro-max/verde-alpino.webp"},
  "13 Pro":{"default":ROOT+"assets/img/avaliacao/iphone-13-pro-render.png", "Grafite":ROOT+"assets/img/avaliacao/iphone-13-pro/grafite.webp", "Prateado":ROOT+"assets/img/avaliacao/iphone-13-pro/prateado.webp", "Dourado":ROOT+"assets/img/avaliacao/iphone-13-pro/dourado.webp", "Azul-sierra":ROOT+"assets/img/avaliacao/iphone-13-pro/azul-sierra.webp", "Verde-alpino":ROOT+"assets/img/avaliacao/iphone-13-pro/verde-alpino.webp"},
  "13":{"default":ROOT+"assets/img/avaliacao/iphone-13-render.png", "Meia-noite":ROOT+"assets/img/avaliacao/iphone-13/meia-noite.webp", "Estelar":ROOT+"assets/img/avaliacao/iphone-13/estelar.webp", "Azul":ROOT+"assets/img/avaliacao/iphone-13/azul.webp", "Rosa":ROOT+"assets/img/avaliacao/iphone-13/rosa.webp", "Verde":ROOT+"assets/img/avaliacao/iphone-13/verde.webp", "(PRODUCT)RED":ROOT+"assets/img/avaliacao/iphone-13/vermelho.webp"}
};
const imgOf=(m,c)=>{const o=IMG[m]||{};return o[c]||o.default||null};
const H={"Meia-noite":"#2e3641","Estelar":"#f0ebe3","Azul":"#9fb9d1","Rosa":"#f4d4d2","Verde":"#4a6150","(PRODUCT)RED":"#bf1a2f","Roxo":"#d1cdda","Amarelo":"#f9e479","Glacier":"#a9c3d6","Bordô":"#6d1f2f","Azul-céu":"#bcd3e6","Dourado-claro":"#eadfc8","Branco-nuvem":"#f2f1ee","Preto":"#3b3b3d","Branco":"#f2f2f2","Verde-acinzentado":"#a9c9c4","Ultramarino":"#9aaff6","Azul-névoa":"#a9b9cf","Sálvia":"#b4c0a8","Lavanda":"#cdc3e0","Grafite":"#54524f","Prateado":"#eceef0","Dourado":"#f4e4cc","Azul-sierra":"#a7c1d9","Verde-alpino":"#576856","Preto-espacial":"#2f2d2b","Roxo-profundo":"#5e5370","Titânio natural":"#bab5a9","Titânio azul":"#3f4a54","Titânio branco":"#f2f1ed","Titânio preto":"#3b3b3d","Titânio-deserto":"#bfa48f","Azul-profundo":"#2f3d57","Laranja-cósmico":"#d9702d"};
const P13=["Grafite","Prateado","Dourado","Azul-sierra","Verde-alpino"],P14=["Preto-espacial","Prateado","Dourado","Roxo-profundo"],P15=["Titânio natural","Titânio azul","Titânio branco","Titânio preto"],P16=["Titânio preto","Titânio branco","Titânio natural","Titânio-deserto"],P17=["Prateado","Azul-profundo","Laranja-cósmico"];
const P18=["Preto","Prateado","Glacier","Bordô"];
const CORES={"13":["Meia-noite","Estelar","Azul","Rosa","Verde","(PRODUCT)RED"],"14":["Meia-noite","Estelar","Azul","Roxo","Amarelo","(PRODUCT)RED"],"15":["Preto","Azul","Verde","Amarelo","Rosa"],"16":["Preto","Branco","Rosa","Verde-acinzentado","Ultramarino"],"17":["Preto","Branco","Azul-névoa","Sálvia","Lavanda"],
"13 Pro":P13,"13 Pro Max":P13,"14 Pro":P14,"14 Pro Max":P14,"15 Pro":P15,"15 Pro Max":P15,"16 Pro":P16,"16 Pro Max":P16,"17 Pro Max":P17,"17 Pro":P17,"18 Pro":P18,"18 Pro Max":P18};
Object.assign(CORES,{"14 Plus":CORES["14"],"15 Plus":CORES["15"],"16 Plus":CORES["16"]});

// Capacidades cadastradas pelas planilhas (GB; 1024 = 1 TB, 2048 = 2 TB).
const CAPACIDADES={
  "18 Pro Max": [
    256,
    512,
    1024,
    2048
  ],
  "18 Pro": [
    256,
    512,
    1024,
    2048
  ],
  "17 Pro Max": [
    256,
    512,
    1024,
    2048
  ],
  "17 Pro": [
    256,
    512,
    1024
  ],
  "17": [
    256,
    512
  ],
  "16 Pro Max": [
    256,
    512,
    1024
  ],
  "16 Pro": [
    128,
    256,
    512,
    1024
  ],
  "16 Plus": [
    128,
    256,
    512
  ],
  "16": [
    128,
    256,
    512
  ],
  "15 Pro Max": [
    256,
    512,
    1024
  ],
  "15 Pro": [
    128,
    256,
    512,
    1024
  ],
  "15 Plus": [
    128,
    256,
    512
  ],
  "15": [
    128,
    256,
    512
  ],
  "14 Pro Max": [
    128,
    256,
    512,
    1024
  ],
  "14 Pro": [
    128,
    256,
    512,
    1024
  ],
  "14 Plus": [
    128,
    256,
    512
  ],
  "14": [
    128,
    256,
    512
  ],
  "13 Pro Max": [
    128,
    256,
    512,
    1024
  ],
  "13 Pro": [
    128,
    256,
    512,
    1024
  ],
  "13": [
    128,
    256,
    512
  ]
};
