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
| WhatsApp, Instagram, taxas do cartão, "atualizado em", endereço | `data/loja.js` |
| Valores-base líquidos, custos de bateria e descontos | `data/avaliacao-comercial.js` |
| Modelos, cores e fotos da avaliação | `data/avaliacao-modelos.js` |
| Regras de cálculo (sem interface) | `assets/js/avaliacao-motor.js` |
| Telas e imagem do resultado da avaliação | `assets/js/avaliacao-ui.js` |
| Cores, fontes e cabeçalho | `assets/css/base.css` |
| Logo | `assets/img/logo.jpg` |

## Publicar no GitHub Pages

1. No GitHub, abra o repositório do site (ou crie um novo) e envie **todo o conteúdo desta pasta** para a raiz, incluindo `.nojekyll`.
2. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. Aguarde 1 a 2 minutos e abra o endereço que o GitHub mostrar.
4. Para usar o domínio da loja, preencha "Custom domain" na mesma tela e aponte o DNS conforme o GitHub orientar.

Todos os links são relativos, então funciona tanto em `usuario.github.io/repositorio/` quanto em domínio próprio.

## Segurança dos dados da avaliação

**Atenção:** enquanto o site estiver só no GitHub Pages, `data/avaliacao-comercial.js` é público. O arquivo contém os valores-base líquidos e os ajustes, mas não contém a tabela de preços de venda nem as margens separadamente. Ainda é possível inspecionar as ofertas e estimar as margens. Ofuscar o código não resolve.

O projeto já está separado para a mudança futura: motor (`avaliacao-motor.js`) e dados (`avaliacao-comercial.js`) não dependem da interface. Para proteger, o motor e os dados vão para um Cloudflare Worker, que recebe as respostas do cliente e devolve só o valor. Na interface, `avaliar()` é chamada em 3 pontos (`resultado`, `prep` e `makeImg`) e precisará virar uma chamada assíncrona. Depois disso, `avaliacao-comercial.js` sai do repositório público.

## Atualizações comerciais por planilha

- Atualizar os valores-base líquidos por modelo e capacidade a partir dos preços, margens e reserva de R$ 100,00, mantidos na planilha privada.
- As regras de caixa e cabo por geração estão em `CONFIG.acessorios` de `data/avaliacao-comercial.js`. A caixa é obrigatória na linha 18; não substituir essas regras pelas antigas abas Modelos/Regras da planilha.
- Usar a planilha Importação Baterias e Cores como fonte mais recente de custos de bateria e descontos por cor.
- Não incluir iPhone 13 mini, iPhone 16e, iPhone 17e nem iPhone Air (17 Air) em futuras planilhas ou no simulador: não são aceitos como entrada.
- Calcular o valor-base (venda à vista menos margem menos reserva) antes de publicar. Não publicar as planilhas privadas.
- Capacidades sem valores completos devem ficar indisponíveis. O iPhone 18 Pro Max e o iPhone 18 Pro ainda estão indisponíveis.

## Manutenção do catálogo boutique

Em `data/estoque.js`, edite os objetos de `APARELHOS` e `CAPAS`:
- `preco`: valor à vista em reais, sem símbolo ou separador de milhares. Não mude as taxas em `data/loja.js` ao alterar o preço.
- `ativo:false`: retira a unidade da vitrine; `ativo:true`: disponibiliza. Use identificadores `id` únicos e estáveis para novas unidades.
- `foto`: caminho da foto principal 5:4 dentro de `assets/img/estoque/`. `fotoFull` pode apontar para a versão de ampliação da mesma foto. Não conta como segunda foto.
- `fotos`: lista opcional de fotos adicionais reais, como `[{foto:"assets/img/estoque/verso.jpg",fotoFull:"assets/img/estoque/verso-full.jpg",alt:"Traseira"}]` (caminhos exemplificativos, não arquivos cadastrados).
- `modelo`, `arm` (GB), `cor`, `condicao`, `saude`, `bateriaSubstituida` e `telaOriginal`: informe somente dados reais. `conservacao`, `garantia`, `acessorios` e `observacoes` são opcionais. A garantia segue a política já existente quando não houver especificação individual.
- `adicionadoEm`: data real no formato AAAA-MM-DD; unidades sem data aparecem depois das datadas na ordenação por inclusão.
- `CATALOGO_DESTAQUE`: por padrão desativado. Para habilitar, configure `ativo:true` e `id` igual ao identificador de uma unidade disponível com foto. O destaque não é selecionado automaticamente.
- Depois de atualizar, publique o arquivo de dados e as novas fotos no GitHub. Atualize `ATUALIZADO` em `data/loja.js` conforme a atualização real do estoque (a lógica atual do site não calcula a data pelo relógio).

## Manutenção da página inicial

Edite `data/home.js` para alterar títulos, descrições, imagens dos dois acessos, diferenciais e textos de atendimento. Os caminhos e o texto alternativo das imagens estão em `HOME_CONFIG.cards`. Use fotos reais locais, sem alterar as proporções dos arquivos.

- Foto institucional: adicione uma fotografia real da loja a `assets/img/`, preferencialmente 16:9. Defina `HOME_CONFIG.loja.ativa=true`, preencha `imagem` com o caminho relativo do arquivo e ajuste `alt`. Sem configuração ou se a imagem falhar, a seção não aparece.
- Reputação: em `HOME_CONFIG.google`, coloque o link oficial do perfil de avaliações da MyFix em `url` e defina `ativo:true`. A seção aparece somente com um endereço HTTPS de um domínio reconhecido do Google configurado. Para mostrar apenas o link, mantenha `nota:null`, `quantidade:null` e `verificadoEm:""`. Preencha esses três campos somente com dados verificáveis e a data real da consulta (AAAA-MM-DD); revise periodicamente.
- WhatsApp, Instagram e endereço permanecem em `data/loja.js`.
- A página inicial não consulta o estoque ou os resultados da avaliação; os dois links continuam independentes.

## Atualizar imagens por cor no simulador

1. Salve uma imagem transparente em WebP ou PNG na pasta `assets/img/avaliacao/iphone-<modelo>/`. Use nomes simples, sem acentos e com hífen (ex.: `azul-profundo.webp`).
2. Padronize em 720 × 720 px, centralizando o aparelho sem distorção e mantendo uma margem transparente discreta.
3. Abra `data/avaliacao-modelos.js`, procure o modelo dentro de `IMG` e associe a chave exata da cor em `CORES` ao caminho relativo, usando `ROOT+"assets/img/avaliacao/iphone-17-pro-max/azul-profundo.webp"`.
4. Preserve a chave `default` para a imagem inicial e de contingência. Para Vermelho, a chave interna permanece `(PRODUCT)RED`, pois está ligada aos descontos por cor.
5. Atualize o versionamento da referência ao arquivo de modelos em `avaliar/index.html` e publique o arquivo JS e a imagem. Não altere os dados comerciais para atualizar uma fotografia.
