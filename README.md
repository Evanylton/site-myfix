# Site oficial da My Fix

Site estático (HTML, CSS e JavaScript puros) feito para o GitHub Pages. Um endereço só, três áreas:

- `/` página inicial
- `/catalogo/` catálogo de iPhones e cases, com simulador de parcelas
- `/avaliar/` avaliação automática de seminovos

## Onde editar

| O que mudar | Arquivo |
|---|---|
| Aparelhos, preços, vendido/disponível (`ativo:true/false`), cases | `data/estoque.js` |
| Fotos dos aparelhos | `assets/img/estoque/` (e o nome no `data/estoque.js`) |
| WhatsApp, Instagram, taxas do cartão, destaques, "atualizado em", endereço, horário | `data/loja.js` |
| Preços de compra, margens, custos de bateria, descontos | `data/avaliacao-comercial.js` |
| Modelos, cores e fotos da avaliação | `data/avaliacao-modelos.js` |
| Regras de cálculo (sem interface) | `assets/js/avaliacao-motor.js` |
| Telas e imagem do resultado da avaliação | `assets/js/avaliacao-ui.js` |
| Cores, fontes, botões, cabeçalho e rodapé | `assets/css/base.css` |
| Logo | `assets/img/logo.jpg` |

## Publicar no GitHub Pages

1. No GitHub, abra o repositório do site (ou crie um novo) e envie **todo o conteúdo desta pasta** para a raiz, incluindo `.nojekyll`.
2. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. Aguarde 1 a 2 minutos e abra o endereço que o GitHub mostrar.
4. Para usar o domínio da loja, preencha "Custom domain" na mesma tela e aponte o DNS conforme o GitHub orientar.

Todos os links são relativos, então funciona tanto em `usuario.github.io/repositorio/` quanto em domínio próprio.

## Segurança dos dados da avaliação

**Atenção:** enquanto o site estiver só no GitHub Pages, `data/avaliacao-comercial.js` é público. Qualquer pessoa consegue ver os preços de compra, as margens e os custos. Ofuscar o código não resolve.

O projeto já está separado para a mudança futura: motor (`avaliacao-motor.js`) e dados (`avaliacao-comercial.js`) não dependem da interface. Para proteger, o motor e os dados vão para um Cloudflare Worker, que recebe as respostas do cliente e devolve só o valor. Na interface, `avaliar()` é chamada em 3 pontos (`resultado`, `prep` e `makeImg`) e precisará virar uma chamada assíncrona. Depois disso, `avaliacao-comercial.js` sai do repositório público.
