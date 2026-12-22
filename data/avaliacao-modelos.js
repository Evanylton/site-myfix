/* Modelos, cores e imagens exibidos na avaliação. */
// Modelos aceitos na avaliação. Não receber iPhone 13 mini, 16e, 17e ou Air.
const LISTA=["18 Pro Max","18 Pro","17 Pro Max","17 Pro","17","16 Pro Max","16 Pro","16 Plus","16","15 Pro Max","15 Pro","15 Plus","15","14 Pro Max","14 Pro","14 Plus","14","13 Pro Max","13 Pro","13"];
// Imagens reais (opcional): IMG["17 Pro Max"]={default:"url","Prateado":"url",...}. Sem URL, usa o desenho provisório.
const IMG={
  "18 Pro Max":{default:ROOT+ "assets/img/avaliacao/iphone-18-pro-max-render.png"},
  "18 Pro":{default:ROOT+ "assets/img/avaliacao/iphone-18-pro-render.png"},
  "17 Pro Max":{default:ROOT+ "assets/img/avaliacao/iphone-17-pro-max-render.png"},
  "17 Pro":{default:ROOT+ "assets/img/avaliacao/iphone-17-pro-render.png"},
  "17":{default:ROOT+ "assets/img/avaliacao/iphone-17-render.png"},
  "16 Pro Max":{default:ROOT+ "assets/img/avaliacao/iphone-16-pro-max-render.png"},
  "16 Pro":{default:ROOT+ "assets/img/avaliacao/iphone-16-pro-render.png"},
  "16 Plus":{default:ROOT+ "assets/img/avaliacao/iphone-16-plus-render.png"},
  "16":{default:ROOT+ "assets/img/avaliacao/iphone-16-render.png"},
  "15 Pro Max":{default:ROOT+ "assets/img/avaliacao/iphone-15-pro-max-render.png"},
  "15 Pro":{default:ROOT+ "assets/img/avaliacao/iphone-15-pro-render.png"},
  "15 Plus":{default:ROOT+ "assets/img/avaliacao/iphone-15-plus-render.png"},
  "15":{default:ROOT+ "assets/img/avaliacao/iphone-15-render.png"},
  "14 Pro Max":{default:ROOT+ "assets/img/avaliacao/iphone-14-pro-max-render.png"},
  "14 Pro":{default:ROOT+ "assets/img/avaliacao/iphone-14-pro-render.png"},
  "14 Plus":{default:ROOT+ "assets/img/avaliacao/iphone-14-plus-render.png"},
  "14":{default:ROOT+ "assets/img/avaliacao/iphone-14-render.png"},
  "13 Pro Max":{default:ROOT+ "assets/img/avaliacao/iphone-13-pro-max-render.png"},
  "13 Pro":{default:ROOT+ "assets/img/avaliacao/iphone-13-pro-render.png"},
  "13":{default:ROOT+ "assets/img/avaliacao/iphone-13-render.png"}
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
