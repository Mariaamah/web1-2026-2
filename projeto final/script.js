document.addEventListener('DOMContentLoaded', () => { //trecho que permite que o código seja executado depois que o html estiver completamente carregado.
  const CHAVE_STORAGE = 'dollclub_vintage_pedidos_v1';
  //seleção e armazenamento das referencias.
  const formPedido = document.getElementById('form-pedido');
  const inputNome = document.getElementById('nome-cliente');
  const inputTelefone = document.getElementById('telefone-cliente');
  const selectPeca = document.getElementById('peca-desejada');
  const grupoTamanho = document.getElementById('grupo-tamanho');
  const inputQuantidade = document.getElementById('quantidade-pecas');
  const inputPerfumacao = document.getElementById('nivel-perfumacao');
  const spanValorPerfumacao = document.getElementById('valor-perfumacao');
  const grupoEntrega = document.getElementById('grupo-entrega');
  const inputHorario = document.getElementById('horario-pedido');
  const textareaObservacoes = document.getElementById('observacoes-pedido');

  const inputBusca = document.getElementById('busca-pedidos');
  const listaPedidos = document.getElementById('lista-pedidos');
  const mensagemVazia = document.getElementById('mensagem-vazia');
  const mensagemSemResultados = document.getElementById('mensagem-sem-resultados');
  const spanTotalPedidos = document.getElementById('total-pedidos');
  const spanValorTotalGeral = document.getElementById('valor-total-geral');

  let pedidosSalvos = []; //principal variável, um array que criamos para armazenar todos os pedidos, durante a execução do código

  // funções utilitárias; essa função é responsável por receber algum número e o transoformar em uma string formatada como moeda brasileira, com o símbolo "R$".
  const formatarMoeda = (valor) => 'R$ ' + valor.toFixed(2).replace('.', ',');
  // criação de elementos html de forma dinâmica, e ela tbm evita repetições.
  function criarElemento(tag, classe, texto) {
    const el = document.createElement(tag);
    if (classe) el.classList.add(classe);
    if (texto !== undefined) el.textContent = texto;
    return el;
  }
  //função responsável por aplicar a máscara de telefone(parenteses, espaço e hífen). Enqt a pessoa digita xyxyyxxy o sistema vai transformando...
  function aplicarMascaraTelefone(valor) {
    const nums = valor.replace(/\D/g, '').slice(0, 11);
    if (!nums) return '';
    if (nums.length <= 2) return `(${nums}`;
    if (nums.length <= 7) return `(${nums.slice(0, 2)}) ${nums.slice(2)}`;
    return `(${nums.slice(0, 2)}) ${nums.slice(2, 7)}-${nums.slice(7)}`;
  }
  //executa a função aplicarMask sempre q alguem digita no campo relacionado.
  inputTelefone.addEventListener('input', () => {
    inputTelefone.value = aplicarMascaraTelefone(inputTelefone.value);
  });

  // atualizaçao em tempo real do valor do nível de perfumaçao, conforme o usuario mexe o range, o valor do span é atualizado, sem necessidade de enviar o formulário.
  inputPerfumacao.addEventListener('input', () => {
    spanValorPerfumacao.textContent = inputPerfumacao.value;
  });

  // armazanamento dos pedidos, ou seja manter eles msm dps de fechar o navegador
  const salvarPedidos = () => localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pedidosSalvos));
  //aq ta criando uma funçao (salvarpedidos) q vai executar sempre que essa tarefa for solicitada... o local storage é o comando pra gravar alguma informaçao no navegador.
  //a parte do json ta transformando o array de pedidos em uma string, pq o local storage só aceita strings.
  function carregarPedidos() { //e por fim ao abrir denovo a pagina o sistema lê os pedidos que foram armazanados, assim os dados nao sao perdidos.
    try {
      const dados = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
      return Array.isArray(dados) ? dados : [];
    } catch {
      return [];
    }
  }

  // o sistema vai limpar os erros de validação e dps verifica se todos os campos que são OBRIGATÓRIOS foram preenchidos. Se houver falha, o sistema impede o envio do pedido.
  function limparErros() {
    formPedido.querySelectorAll('.erro').forEach((campo) => campo.classList.remove('erro'));
    formPedido.querySelectorAll('.mensagem-erro').forEach((msg) => msg.remove());
  }

  function exibirErro(elemento, mensagem) {
    elemento.classList.add('erro');
    const paragrafoErro = criarElemento('p', 'mensagem-erro', mensagem);
    paragrafoErro.setAttribute('role', 'alert');
    (elemento.closest('.grupo-campo') || elemento.parentElement).appendChild(paragrafoErro);
  }

  // Resumo auto de pedidos, e consulta os cartões de pedidos existentes
  function atualizarResumo() {
    const cartoes = listaPedidos.querySelectorAll('.cartao-pedido');
    let somaGeral = 0;

    cartoes.forEach((cartao) => {
      somaGeral += parseFloat(cartao.dataset.total) || 0;
    });

    spanTotalPedidos.textContent = String(cartoes.length);
    spanValorTotalGeral.textContent = formatarMoeda(somaGeral);
    mensagemVazia.classList.toggle('oculto', cartoes.length > 0);
  }

  //funçao que permite pesquisar clientes pelo nome, e vai ocultando os cartões que nao correspondem ao termo digitado, tudo isso acontece em tempo real.
  function filtrarPedidos() {
    const termo = inputBusca.value.trim().toLowerCase();
    const cartoes = listaPedidos.querySelectorAll('.cartao-pedido');
    let encontrados = 0;

    cartoes.forEach((cartao) => {
      const corresponde = (cartao.dataset.cliente || '').includes(termo);
      cartao.classList.toggle('oculto', !corresponde);
      if (corresponde) encontrados += 1;
    });

    mensagemSemResultados.classList.toggle(
      'oculto',
      cartoes.length === 0 || encontrados > 0 || termo === ''
    );
  }

  inputBusca.addEventListener('input', filtrarPedidos);

  //  Criação dos cartões elemento por elemento (sem innerHTML)
  function criarLinhaDetalhe(rotulo, valor, classe = 'cartao-linha') {
    const paragrafo = criarElemento('p', classe);
    paragrafo.appendChild(criarElemento('strong', '', `${rotulo}: `));
    paragrafo.appendChild(document.createTextNode(valor));
    return paragrafo;
  }
  //criaçao do cartao de pedidos visualmente.Armazenamento de dados
  function criarCartaoPedido(pedido) {
    const cartao = criarElemento('article', 'cartao-pedido');
    cartao.dataset.id = pedido.id;
    cartao.dataset.total = pedido.valorTotal.toFixed(2);
    cartao.dataset.cliente = pedido.nome.toLowerCase();

    const topo = criarElemento('div', 'cartao-topo');
    const btnRemover = criarElemento('button', 'btn-remover', '✕ Remover'); //cria botao com o texto remover
    btnRemover.type = 'button';//feito para evitar q  o botão seja interpretado como submit, e assim evitar que o formulário seja enviado quando clicado.
    btnRemover.setAttribute('aria-label', `Remover pedido de ${pedido.nome}`);
    btnRemover.addEventListener('click', () => {
      cartao.remove();
      pedidosSalvos = pedidosSalvos.filter((item) => item.id !== pedido.id);
      salvarPedidos();
      atualizarResumo();
      filtrarPedidos();
    });
    topo.append(criarElemento('h3', 'cartao-cliente', pedido.nome), btnRemover);
    //criaçao de bloco html div pra exibir informaçoes na tela(opedido)
    const detalhes = criarElemento('div', 'cartao-detalhes');
    if (pedido.telefone) detalhes.appendChild(criarLinhaDetalhe('Telefone', pedido.telefone));
    detalhes.append(
      criarLinhaDetalhe('Peça', pedido.peca),
      criarLinhaDetalhe('Tamanho / Qtd.', `${pedido.tamanho} • ${pedido.quantidade} un.`),
      criarLinhaDetalhe('Perfumação', `Nível ${pedido.perfumacao}/5`),
      criarLinhaDetalhe('Entrega', `${pedido.entrega} às ${pedido.horario}`)
    );
    //criaçao de lista com complementos adicionais, caso o cliente tenha escolhido algum.
    if (pedido.adicionais && pedido.adicionais.length > 0) {
      const caixaAdicionais = criarElemento('div', 'cartao-adicionais');
      const listaUl = document.createElement('ul');
      pedido.adicionais.forEach((item) => listaUl.appendChild(criarElemento('li', '', item)));
      caixaAdicionais.append(criarElemento('strong', '', 'Adicionais:'), listaUl);
      detalhes.appendChild(caixaAdicionais);
    }
    //criaçao de campo de observações, caso o cliente tenha preenchido.
    if (pedido.observacoes) {
      detalhes.appendChild(criarLinhaDetalhe('Observações', pedido.observacoes, 'cartao-observacoes'));
    }

    const rodape = criarElemento('div', 'cartao-rodape');
    rodape.append(
      criarElemento('span', '', 'Total do pedido'),
      criarElemento('span', 'cartao-valor', formatarMoeda(pedido.valorTotal))
    );

    cartao.append(topo, detalhes, rodape);
    return cartao;
  }

  function obterRadioMarcado(nome) {
  const radios = formPedido.querySelectorAll(`input[name="${nome}"]`);
  return Array.from(radios).find((radio) => radio.checked) || null;
  }
  // Envio do formulário
  formPedido.addEventListener('submit', (event) => {
    event.preventDefault();
    limparErros();

    const nome = inputNome.value.trim();
    const peca = selectPeca.value;
    const tamanhoSelecionado = obterRadioMarcado('tamanho');
    const entregaSelecionada = obterRadioMarcado('entrega');
    const horario = inputHorario.value;
    const quantidade = Number(inputQuantidade.value);
    const quantidadeInvalida =
      inputQuantidade.value.trim() === '' ||
      !Number.isInteger(quantidade) ||
      quantidade < 1 ||
      quantidade > 10;

    const validacoes = [
      [nome === '', inputNome, 'Informe o nome do cliente.'],
      [peca === '', selectPeca, 'Selecione a peça desejada.'],
      [!tamanhoSelecionado, grupoTamanho, 'Selecione um tamanho para a peça.'],
      [quantidadeInvalida, inputQuantidade, 'Informe uma quantidade inteira entre 1 e 10.'],
      [!entregaSelecionada, grupoEntrega, 'Escolha a modalidade de entrega.'],
      [horario === '', inputHorario, 'Informe o horário de retirada ou entrega.']
    ];

    let possuiErro = false;
    validacoes.forEach(([invalido, elemento, mensagem]) => {
      if (invalido) {
        exibirErro(elemento, mensagem);
        possuiErro = true;
      }
    });

    if (possuiErro) return;

    const checkboxesMarcados = formPedido.querySelectorAll('input[name="adicionais"]:checked');
    const adicionais = [];
    let somaAdicionais = 0;

    checkboxesMarcados.forEach((checkbox) => {
      adicionais.push(checkbox.value);
      somaAdicionais += parseFloat(checkbox.dataset.preco) || 0;
    });

    const precoPeca = parseFloat(selectPeca.options[selectPeca.selectedIndex].dataset.preco) || 0;
    const precoTamanho = parseFloat(tamanhoSelecionado.dataset.preco) || 0;

    const novoPedido = {
      id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      nome,
      telefone: inputTelefone.value.trim(),
      peca,
      tamanho: tamanhoSelecionado.value,
      quantidade,
      perfumacao: inputPerfumacao.value,
      adicionais,
      entrega: entregaSelecionada.value,
      horario,
      observacoes: textareaObservacoes.value.trim(),
      valorTotal: (precoPeca + precoTamanho + somaAdicionais) * quantidade
    };

    listaPedidos.appendChild(criarCartaoPedido(novoPedido));
    pedidosSalvos.push(novoPedido);
    salvarPedidos();
    atualizarResumo();
    filtrarPedidos();

    formPedido.reset();
    spanValorPerfumacao.textContent = inputPerfumacao.value;
    inputNome.focus();
  });

  //Inicialização
  pedidosSalvos = carregarPedidos();
  pedidosSalvos.forEach((pedido) => listaPedidos.appendChild(criarCartaoPedido(pedido)));
  atualizarResumo();
  filtrarPedidos();
});