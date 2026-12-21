/* Configuração pública da loja (edite aqui). */
var LOJA={nome:"MY FIX",sub:"Loja de Celulares · Assú/RN",logo:"" /* data:image/... opcional */};
var WHATSAPP="5584998544265"; // 55 + DDD + número
var INSTAGRAM="myfix.oficial";
// icone: shield | card | troca
var DESTAQUES=[{icone:"shield",titulo:"Garantia",texto:"5 meses nos seminovos"},{icone:"card",titulo:"Parcelamento",texto:"Até 12x no cartão"},{icone:"troca",titulo:"Troca",texto:"Seu iPhone como entrada"}];
var ATUALIZADO="19/12/2026 às 15:55"; // muda sozinha quando o estoque ou os preços dos aparelhos mudam (capas não contam)
var ESTOQUE_ASSINATURA="aa411cae691c"; // controle interno da data acima, não edite
var MSG_COMPARTILHAR="Eii, da uma olhada no que eu achei no catálogo da My Fix:"; // texto que vai antes do link ao compartilhar um produto
var NOVO_DIAS=7; // quantos dias a etiqueta "Novo no catálogo" fica visível a partir de adicionadoEm
var PAGINAS_DE_PREVIA=""; // ao hospedar: endereço das páginas de prévia por item (ex.: "https://catalogo.suaurl.com.br/p/")

// Taxa da maquininha por nº de parcelas, em % (taxas da maquininha da loja).
var TAXAS={1:3.04,2:4.52,3:5.37,4:6.22,5:6.55,6:7.38,7:8.06,8:8.87,9:9.60,10:10.40,11:11.20,12:12.00};
var REPASSAR_TAXA=true;   // true = a taxa entra no valor parcelado; false = parcela sem acréscimo
var PARCELA_DESTAQUE=12;  // parcela que recebe o selo MAIS ESCOLHIDA

// Estoque. Para tirar um aparelho vendido: ativo:false. A linha some do menu se não houver nenhum ativo. adicionadoEm:"AAAA-MM-DD" (opcional) liga a etiqueta Novo no catálogo.
// foto: imagem embutida ("data:image/jpeg;base64,...") ou "" para o desenho padrão.

// Endereço e horário (aparecem no rodapé de todas as páginas)
var ENDERECO=["Rua Professor Alfredo Simonetti, 932, Centro","Assú - Rio Grande do Norte"];
var HORARIOS=["Segunda a sexta: 8h às 12h e das 14h às 17h","Sábado: 8h às 13h"];
