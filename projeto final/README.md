DOLL CLUB — Boutique de Moda
 1. Nome e tema do sistema
  Nome: Doll Club Tema: Loja de Roupas 
  Descrição: 
  A Doll Club é uma loja virtual de roupas desenvolvida utilizando HTML, CSS e JavaScript. 
  O projeto apresenta uma boutique com identidade visual inspirada na estética vintage  ilustrada e em cadernos de estilistas retrô. 
2. Organização do sistema
   O sistema possui três páginas principais:
    - Página inicial: Apresentação da boutique e sua identidade visual feita por meio de colagens de desenhos pelo canva. Essa página foi feita para que fosse possível ser visto melhor o fundo personalizado que adicionamos, servindo como apresentação.
    - Coleção:  Exibição das roupas disponíveis na loja. As peças foram feitas usando o Chat Gpt. - Carrinho: Formulário para realização dos pedidos. 
    Lógica de Navegação entre páginas :
      loja/ ├── index.html ├── catalogo.html ├── formulario.html ├── css/ └── style.css ├── js/ └── script.js ├── imagens/
3. Relação entre os campos da Byte Burger e da Doll Club
        Byte Burger -         [Nome do Cliente]             [Telefone ]                           [Lanche ]                             |              Doll Club - [Nome do Cliente ] [Telefone ] [Peça desejada ] 
        [Tamanho P, M e G ]           [Tamanho PP, P, M, G e GG]  
        [Quantidade]                       [Quantidade de                                                                                                             peças] 
        [Adicionais:                         [Adicionais:  1- alface, 2- queijo,             1- Embalagem                                                       3-bacon, 4- molho              para presente,  5 - frango]                           2- Sacola                                              Personalizada                                                                  3- Cartão com                                               Mensagens,                                             4- adesivos                                                decorativos,                                             5- Chaveiros                                             encaixotados] 
        [Nível de Pimenta ]              [ Nível de                                               Perfumação  ]  


        [Entrega: Retirada               [Entrega: Retirada   no balcão ou entrega          na loja ou entrega  por delivery]                        via motoboy]                   [Horário]                              [Horário]  [Observação]                      [Observação] 

4. Novos recursos implementados -  Armazenamento de dados utilizando Localstorage | 3 pontos  Layout responsivo com o @media | 1 ponto  Busca dinâmica de pedidos pelo nome (evento input) | 2 pontos  Total | 6 pontos 

5. Instruções para testar os recursos
        1. Local Storage 
        - Acesse a página Coleção.  
        - Escolha um produto e seja direcionado a página Formulário do Pedido. 
        - Preencha o Formulário e cadastre um pedido  
        - Atualize ou saia da página e entre novamente. 
        - Verifique se os dados continuam armazenados. 
        2. Layout responsivo 
        - Abra o site em diferentes tamanhos de tela. 
        - Teste a visualização em computador e celular. 
        - Verifique se os elementos se adaptam da seguinte forma: Largura da tela maior que 820px: os painéis ficam lado a lado, o catálogo passa a ter 3 produtos por linha. Até 820px: os painéis ficam um abaixo do outro, o catálogo passa a apresentar 2 produtos por linha. Até 480px: o catálogo passa a ter apenas 1 produto por linha e painéis ficam um abaixo do outro.  

        3. Pesquisa de pedidos pelo nome 
        - Acesse a página Carrinho. 
        - Utilize a funcionalidade de pesquisa de pedidos pelo nome. 
        - Digite o nome de um Cliente que teve seu pedido cadastrado. 
        - Verifique se o sistema apresenta o resultado esperado. 
6. Uso de Inteligência Artificial Foram utilizadas as ferramentas Chat GPT, Gemini e Copilot como apoio durante o desenvolvimento do projeto a fim de corrigir  erros, esclarecer dúvidas, gerar imagens, modificar elementos, adicionar funções, revisar o código e organizar as nossas ideias

        Finalidade de utilização: - Esclarecimento de dúvidas sobre HTML,   CSS e JavaScript. - Auxílio na compreensão de funcionalidades. 
        - Organização do esqueleto do projeto.   - Dúvidas na implementação de ferramentas.  - Correções de erros no código.  - Geração e alteração de imagens.  - Revisão do código. 

        Partes do código auxiliadas por IA: 

        const salvarPedidos = () => localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pedidosSalvos)); 
         function carregarPedidos() { 
             try { 
                 const dados = JSON.parse(localStorage.getItem(CHAVE_STORAGE)); 
                  return Array.isArray(dados) ? dados : []; 
            } catch {  
                return[];
            }
         }
         function filtrarPedidos(){
            const termo = inputBusca.value.trim().toLowerCase();
            const cartoes = listaPedidos.querySelectorAll('.cartao-pedido');
            let encontrados = 0;
            cartoes.forEach((cartao)  => {
                const corresponde = (cartao.dataset.cliente || ").includes(termo);
                cartao.classList.toggle('oculto',!corresponde);
                if(corresponde) encontrador+=1;
            }
        });
          mensagemSemResultados.classList.toggle( 
                'oculto', 
                  cartoes.length === 0 || encontrados > 0 || termo === '' 
            );
            }
        inputBusca.addEventListener('input',filtrarPedidos);
        @media(max-width:480px){
            .grade-catalogo{
                grid-template-columns:1fr;
            }
        }
        @media (max-width:820px){
            .area-principal,
            .linha-dupla{
                grid-template-columns:1fr;

            }
        }
        .btnprincipal, .btn-voltar, btn-remover{
            display:inline-block;
            text-decoration:none;
            font-family: inherit;
            font-weight:700;
            color  var(--marrom-cacau);
            background: var(--rosa-pastel);
            border: 1.5px solid var(--rosa-antigo);
            border-radius:24px;
            padding:8px 18px;
            cursor: pointer;
        }
        .btn-principal { border-color: var(--marrom-cacau); padding: 11px 28px; font-size: 1.1rem; } 
        .btn-remover { padding: 3px 10px; font-size: 0.85rem; } 
        .btn-principal:hover, .btn-voltar:hover, .btn-remover:hover { background: var(--rosa-antigo); 
        color: var(--creme); } 
        .barra-navegador { 
             display: flex; 
             align-items: center; 
             gap: 12px; 
             padding: 8px 16px; 
             background: var(--rosa-antigo); 
             border-bottom: 2px solid var(--marrom-cacau);
        }
         .barra-endereco {   
            flex: 1;   
            max-width: 480px;   
            margin: 0 auto;   
            background: var(--creme);   
            border: 1px solid var(--marrom-cacau);   
            border-radius: 20px;   
            padding: 2px 14px;   
            font-size: 0.9rem;   
            font-weight: 600; 
            } 
            .titulo-marca {   
                font-family: 'Brush Script MT', 'Segoe Script', cursive;   font-size: 3rem;   
                font-weight: 400;   
                line-height: 1.1;  
            }
            .imagem-produto {   
                width: 100%;   
                height: 215px;   
                object-fit: contain;   object-position: 
                center;   cursor: 
                grab;   user-select: 
                none;   border-radius:
                8px;   
                border: 1px solid var(--rosa-antigo); 
            } 
            .imagem-produto:active { cursor: grabbing; }  
            .tela-inicial { min-height: 320px; display: flex; justify-content: center; align-items: center; background: rgba(244, 226, 242, 0.203); } .area-catalogo { padding: 20px; } .grade-catalogo { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; } .rodape-catalogo { text-align: center; margin-top: 20px; 
            } 
            .item-catalogo {   
                background: #fff;   
                border: 1px solid var(--rosa-antigo);   border-radius: 10px;   
                padding: 16px;   
                text-align: center;   
                display: flex;   
                flex-direction: column;   align-items: center;   
                gap: 8px; 
            }
            .caixa-imagem{   
                width: 100%;   
                height: 200px;   overflow-y:auto;   border-radius: 8px;   
                border: 1px solid var(--rosa-antigo); 
            } 
            .detalhe-laco, .ornamento-titulo, .subtitulo-marca { color: var(--rosa-antigo); font-size: 0.85rem; } 
            .titulo-marca { 
                font-family: 'Brush Script MT', 'Segoe Script', cursive; font-size: 3rem; fontweight: 400; line-height: 1.1; } .titulo-secao { font-family: 'Brush Script MT', 'Segoe Script', cursive; font-size: 2rem; fontweight: 400; 
                } 
            .painel-vitoriano {
                 background: var(--creme); border: 1.5px solid var(--rosa-antigo); 
                 borderradius: 12px; padding: 18px; } 
                 .topo-painel { 
                    display: flex; justify-content: space-between; align-items: center; borderbottom: 1px dashed var(--rosa-antigo); margin-bottom: 14px; padding-bottom: 6px; 
                } 
                .janela-navegador {  
                     max-width: 1240px;   margin: 0 auto;   background: rgba(227, 212, 227, 0.499);   border: 2px solid var(--rosa-antigo);   border-radius: 16px;   overflow: hidden; 
                }
                .oculto { display: none !important; } .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); 
                } 
                <div class="barra-endereco" aria-label="Endereço do site">           <span class=Vintage Doll Boutique</span>         </div>       </div> 
                <div class="area-placa">         <div class="placa-ornamental">           <span class="detalhe-laco" aria-hidden="true">&#10023; &#9825; &#10023;</span>           <h1 class="titulo-marca">Doll Club</h1>           <p class="subtitulo-marca">Vintage Boutique &amp; Atelier</p>         </div>       </div> 
                <div class="controles-navegador" aria-hidden="true">           <span>&#9664;</span>           <span>&#9654;</span>           <span>&#8635;</span>         </div> 
                <section id="secao-pedido" class="painel-vitoriano coluna-formulario" aria-labelledby="tituloformulario">         <div class="topo-painel">           <h2 id="titulo-formulario" class="titulo-secao">Seu pedido &#9825;</h2>           <span class="ornamento-titulo" aria-hidden="true">&#10022; &#9986; &#10022;</ span>         </div> 

                *Também foi utilizado o Chat Gpt para gerar as fotos das roupas apresentadas na loja, tal como modificar determinados elementos do fundo personalizado com colagens. O Copilot e o Gemini foram usados para revisar os códigos, esclarecer dúvidas e adicionar funções.* 
                EXEMPLOS DE PROMPTS UTILIZADOS: 
                Crie uma busca dinâmica em JavaScript para localizar pedidos já realizados pelo nome do cliente. Utilize o evento input para filtrar os pedidos enquanto o usuário digita. A pesquisa deve funcionar junto com os pedidos armazenados no LocalStorage. 

                Implemente o LocalStorage em JavaScript para armazenar os pedidos realizados pelos clientes no navegador. Crie funções para salvar e recuperar os pedidos, para que os dados permaneçam disponíveis após atualizar ou fechar a página. 

                Como colocamos barras de rolagem nas áreas que exibem as fotografias dos produto? E como fazemos para que as fotos “longas” não sejam cortadas? 

                Personalize os botões do site utilizando CSS. Ajuste cores, bordas, arredondamento, espaçamento e efeitos de hover, mantendo um padrão visual entre os botões de navegação e interação. 
                Personalize a tipografia do nome da loja utilizando uma fonte cursiva e elegante. Centralize a placa da marca no cabeçalho, preservando a organização dos demais elementos. 
                Revise o código completo sem fazer alterações no código em si, apenas aponte os possíveis erros e verifique se está organizado e com tudo funcionando corretamente. 
                APRENDIZADO:
                NO HTML-
                Aprendemos a organizar o site em páginas diferentes, dividindo suas funções e conteúdos. A lógica de navegação entre elas, permitindo que o usuário passe do início para o catálogo e, depois, para o formulário de pedidos, com as opções de retorno necessárias.  

                NO JAVASCRIPT-
                Aprendemos a utilizar o LocalStorage para armazenar informações no navegador e a desenvolver a busca dinâmica de pedidos pelo nome do cliente, permitindo encontrar os pedidos enquanto o usuário digita. 

                Outro aprendizado importante foi testar as funcionalidades aos poucos, identificando e corrigindo os erros durante o desenvolvimento, em vez de deixar todos os testes para o final. 
                 
                NO CSS-
                Aprendemos a personalizar a aparência do site, trabalhando com: Ajuste das imagens dos produtos para que aparecessem maiores e sem cortes indesejados. Adição de barras de rolagem nas áreas das fotografias. Controle da opacidade para deixar os painéis parcialmente transparentes. Combinação de cores harmoniosas, buscando uma identidade visual agradável e que não fosse cansativa. Criação e personalização de botões. Personalização da fonte e centralização do nome da loja. Utilização do @media para adaptar o layout a diferentes tamanhos de tela, tornando o site responsivo. 

                Além disso, aprendemos a realizar um código trabalhando em conjunto, dividimos tarefas e compartilhar ideias durante o desenvolvimento do projeto. Nos ajudamos também fora das funções que nos foram estabelecidas mantendo sempre uma boa comunicação e participação na resolução dos problemas de cada parte do projeto. E também aprendemos a utilizar HTML e CSS em conjunto, como por exemplo, para criar uma barra de endereço decorativa, simulando a interface de um navegador e reforçando a identidade visual da loja.

                Participantes:  
                Vitória Santana 
                e
                Andressa Angelo. 



                      

