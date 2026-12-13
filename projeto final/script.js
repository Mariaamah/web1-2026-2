/* ==========================================================================
   DOLL CLUB — VINTAGE BOUTIQUE
   JavaScript puro (Vanilla JS) — Requisitos RF01 a RF08 + Níveis 1, 2 e 3
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const CHAVE_STORAGE = 'dollclub_vintage_pedidos_v1';

  const formPedido = document.getElementById('form-pedido');
  const inputNome = document.getElementById('nome-cliente');
  const inputTelefone = document.getElementById('telefone-cliente');
  const selectPeca = document.getElementById('peca-desejada');
  const grupoTamanho = document.getElementById('grupo-tamanho');
  const inputQuantidade = document.getElementById('quantidade-pecas');
  const inputPersonalizacao = document.getElementById('nivel-personalizacao');
  const spanValorPersonalizacao = document.getElementById('valor-personalizacao');
  const grupoEntrega = document.getElementById('grupo-entrega');
  const inputHorario = document.getElementById('horario-pedido');
  const textareaObservacoes = document.getElementById('observacoes-pedido');

  const inputBusca = document.getElementById('busca-pedidos');
  const listaPedidos = document.getElementById('lista-pedidos');
  const mensagemVazia = document.getElementById('mensagem-vazia');
  const mensagemSemResultados = document.getElementById('mensagem-sem-resultados');
  const spanTotalPedidos = document.getElementById('total-pedidos');
  const spanValorTotalGeral = document.getElementById('valor-total-geral');

  let pedidosSalvos = [];

  // ========================================================================
  // FUNÇÕES UTILITÁRIAS
  // ========================================================================

  function formatarMoeda(valor) {
    return 'R$ ' + valor.toFixed(2).replace('.', ',');
  }

  function aplicarMascaraTelefone(valor) {
    const apenasNumeros = valor.replace(/\D/g, '').slice(0, 11);

    if (apenasNumeros.length === 0) {
      return '';
    }
    if (apenasNumeros.length <= 2) {
      return '(' + apenasNumeros;
    }
    if (apenasNumeros.length <= 7) {
      return '(' + apenasNumeros.slice(0, 2) + ') ' + apenasNumeros.slice(2);
    }
    return (
      '(' +
      apenasNumeros.slice(0, 2) +
      ') ' +
      apenasNumeros.slice(2, 7) +
      '-' +
      apenasNumeros.slice(7)
    );
  }

  inputTelefone.addEventListener('input', () => {
    inputTelefone.value = aplicarMascaraTelefone(inputTelefone.value);
  });

  // ========================================================================
  // RF01 — ATUALIZAÇÃO EM TEMPO REAL DO INPUT TYPE="RANGE"
  // ========================================================================
  inputPersonalizacao.addEventListener('input', () => {
    spanValorPersonalizacao.textContent = inputPersonalizacao.value;
  });

  // ========================================================================
  // RF03 — FUNÇÕES DE VALIDAÇÃO E MENSAGENS DE ERRO DINÂMICAS
  // ========================================================================

  function limparErros() {
    const camposComErro = formPedido.querySelectorAll('.erro');
    camposComErro.forEach((campo) => {
      campo.classList.remove('erro');
    });

    const mensagensAnteriores = formPedido.querySelectorAll('.mensagem-erro');
    mensagensAnteriores.forEach((mensagem) => {
      mensagem.remove();
    });
  }

  function exibirErro(elementoAlvo, textoMensagem) {
    elementoAlvo.classList.add('erro');

    const paragrafoErro = document.createElement('p');
    paragrafoErro.classList.add('mensagem-erro');
    paragrafoErro.setAttribute('role', 'alert');
    paragrafoErro.textContent = textoMensagem;

    const containerCampo = elementoAlvo.closest('.grupo-campo');
    if (containerCampo) {
      containerCampo.appendChild(paragrafoErro);
    } else {
      elementoAlvo.parentElement.appendChild(paragrafoErro);
    }
  }

  // ========================================================================
  // NÍVEL 3 — PERSISTÊNCIA NO LOCALSTORAGE
  // ========================================================================

  function salvarNoLocalStorage() {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(pedidosSalvos));
  }

  function carregarDoLocalStorage() {
    const dadosTexto = localStorage.getItem(CHAVE_STORAGE);
    if (!dadosTexto) {
      return [];
    }

    try {
      const dadosConvertidos = JSON.parse(dadosTexto);
      return Array.isArray(dadosConvertidos) ? dadosConvertidos : [];
    } catch (erro) {
      return [];
    }
  }

  // ========================================================================
  // RF07 — ATUALIZAÇÃO DO CONTADOR E VALOR TOTAL CONSULTANDO O DOM
  // ========================================================================

  function atualizarResumo() {
    const cartoes = listaPedidos.querySelectorAll('.cartao-pedido');
    const quantidadePedidos = cartoes.length;
    let somaGeral = 0;

    cartoes.forEach((cartao) => {
      const valorCartao = parseFloat(cartao.dataset.total);
      if (!Number.isNaN(valorCartao)) {
        somaGeral += valorCartao;
      }
    });

    spanTotalPedidos.textContent = String(quantidadePedidos);
    spanValorTotalGeral.textContent = formatarMoeda(somaGeral);

    if (quantidadePedidos === 0) {
      mensagemVazia.classList.remove('oculto');
    } else {
      mensagemVazia.classList.add('oculto');
    }
  }

  // ========================================================================
  // NÍVEL 2 — BUSCA POR NOME EM TEMPO REAL
  // ========================================================================

  function filtrarPedidos() {
    const termoBusca = inputBusca.value.trim().toLowerCase();
    const cartoes = listaPedidos.querySelectorAll('.cartao-pedido');

    if (cartoes.length === 0) {
      mensagemSemResultados.classList.add('oculto');
      return;
    }

    let encontrados = 0;

    cartoes.forEach((cartao) => {
      const nomeCliente = cartao.dataset.cliente || '';
      const corresponde = nomeCliente.includes(termoBusca);

      if (corresponde) {
        cartao.classList.remove('oculto');
        encontrados += 1;
      } else {
        cartao.classList.add('oculto');
      }
    });

    if (encontrados === 0 && termoBusca !== '') {
      mensagemSemResultados.classList.remove('oculto');
    } else {
      mensagemSemResultados.classList.add('oculto');
    }
  }

  inputBusca.addEventListener('input', filtrarPedidos);

  // ========================================================================
  // RF05 E RF06 — CRIAÇÃO DO CARTÃO ELEMENTO POR ELEMENTO (SEM INNERHTML)
  // ========================================================================

  function criarLinhaDetalhe(rotulo, valor) {
    const paragrafo = document.createElement('p');
    paragrafo.classList.add('cartao-linha');

    const tituloNegrito = document.createElement('strong');
    tituloNegrito.textContent = rotulo + ': ';

    const textoValor = document.createTextNode(valor);

    paragrafo.appendChild(tituloNegrito);
    paragrafo.appendChild(textoValor);
    return paragrafo;
  }

  function criarCartaoPedido(pedido) {
    const cartao = document.createElement('article');
    cartao.classList.add('cartao-pedido');

    cartao.dataset.id = pedido.id;
    cartao.dataset.total = pedido.valorTotal.toFixed(2);
    cartao.dataset.cliente = pedido.nome.toLowerCase();

    const topo = document.createElement('div');
    topo.classList.add('cartao-topo');

    const nomeTitulo = document.createElement('h3');
    nomeTitulo.classList.add('cartao-cliente');
    nomeTitulo.textContent = pedido.nome;

    const btnRemover = document.createElement('button');
    btnRemover.type = 'button';
    btnRemover.classList.add('btn-remover');
    btnRemover.textContent = '✕ Remover';
    btnRemover.setAttribute('aria-label', 'Remover pedido de ' + pedido.nome);

    btnRemover.addEventListener('click', () => {
      cartao.remove();

      pedidosSalvos = pedidosSalvos.filter((item) => item.id !== pedido.id);
      salvarNoLocalStorage();

      atualizarResumo();
      filtrarPedidos();
    });

    topo.appendChild(nomeTitulo);
    topo.appendChild(btnRemover);
    cartao.appendChild(topo);

    const detalhes = document.createElement('div');
    detalhes.classList.add('cartao-detalhes');

    if (pedido.telefone) {
      detalhes.appendChild(criarLinhaDetalhe('Telefone', pedido.telefone));
    }

    detalhes.appendChild(criarLinhaDetalhe('Peça', pedido.peca));
    detalhes.appendChild(
      criarLinhaDetalhe('Tamanho / Qtd.', pedido.tamanho + ' • ' + pedido.quantidade + ' un.')
    );
    detalhes.appendChild(
      criarLinhaDetalhe('Personalização', 'Nível ' + pedido.personalizacao + '/5')
    );
    detalhes.appendChild(
      criarLinhaDetalhe('Entrega', pedido.entrega + ' às ' + pedido.horario)
    );

    if (pedido.adicionais && pedido.adicionais.length > 0) {
      const caixaAdicionais = document.createElement('div');
      caixaAdicionais.classList.add('cartao-adicionais');

      const tituloAdicionais = document.createElement('strong');
      tituloAdicionais.textContent = 'Adicionais:';

      const listaUl = document.createElement('ul');
      pedido.adicionais.forEach((adicional) => {
        const itemLi = document.createElement('li');
        itemLi.textContent = adicional;
        listaUl.appendChild(itemLi);
      });

      caixaAdicionais.appendChild(tituloAdicionais);
      caixaAdicionais.appendChild(listaUl);
      detalhes.appendChild(caixaAdicionais);
    }

    if (pedido.observacoes) {
      const caixaObs = document.createElement('p');
      caixaObs.classList.add('cartao-observacoes');

      const rotuloObs = document.createElement('strong');
      rotuloObs.textContent = 'Observações: ';

      caixaObs.appendChild(rotuloObs);
      caixaObs.appendChild(document.createTextNode(pedido.observacoes));
      detalhes.appendChild(caixaObs);
    }

    cartao.appendChild(detalhes);

    const rodapeCartao = document.createElement('div');
    rodapeCartao.classList.add('cartao-rodape');

    const rotuloSubtotal = document.createElement('span');
    rotuloSubtotal.textContent = 'Total do pedido';

    const spanValor = document.createElement('span');
    spanValor.classList.add('cartao-valor');
    spanValor.textContent = formatarMoeda(pedido.valorTotal);

    rodapeCartao.appendChild(rotuloSubtotal);
    rodapeCartao.appendChild(spanValor);
    cartao.appendChild(rodapeCartao);

    return cartao;
  }

  // ========================================================================
  // RF02, RF03, RF04 E RF08 — ENVIO DO FORMULÁRIO
  // ========================================================================

  formPedido.addEventListener('submit', (event) => {
    event.preventDefault();
    limparErros();

    let possuiErro = false;

    const nome = inputNome.value.trim();
    if (nome === '') {
      exibirErro(inputNome, 'Informe o nome do cliente.');
      possuiErro = true;
    }

    const telefone = inputTelefone.value.trim();

    const opcaoPecaSelecionada = selectPeca.options[selectPeca.selectedIndex];
    const peca = selectPeca.value;
    const precoPeca = parseFloat(opcaoPecaSelecionada.dataset.preco) || 0;

    if (peca === '') {
      exibirErro(selectPeca, 'Selecione a peça desejada.');
      possuiErro = true;
    }

    const radiosTamanho = formPedido.querySelectorAll('input[name="tamanho"]');
    let tamanhoSelecionado = null;

    radiosTamanho.forEach((radio) => {
      if (radio.checked) {
        tamanhoSelecionado = radio;
      }
    });

    let tamanho = '';
    let precoTamanho = 0;

    if (!tamanhoSelecionado) {
      exibirErro(grupoTamanho, 'Selecione um tamanho para a peça.');
      possuiErro = true;
    } else {
      tamanho = tamanhoSelecionado.value;
      precoTamanho = parseFloat(tamanhoSelecionado.dataset.preco) || 0;
    }

    const quantidadeNumero = Number(inputQuantidade.value);
    if (
      inputQuantidade.value.trim() === '' ||
      !Number.isInteger(quantidadeNumero) ||
      quantidadeNumero < 1 || 
      quantidadeNumero > 10
    ) {
      exibirErro(inputQuantidade, 'Informe uma quantidade inteira entre 1 e 10.');
      possuiErro = true;
    }

    const personalizacao = inputPersonalizacao.value;

    const checkboxesAdicionais = formPedido.querySelectorAll('input[name="adicionais"]');
    const adicionaisSelecionados = [];
    let somaAdicionais = 0;

    checkboxesAdicionais.forEach((checkbox) => {
      if (checkbox.checked) {
        adicionaisSelecionados.push(checkbox.value);
        somaAdicionais += parseFloat(checkbox.dataset.preco) || 0;
      }
    });

    const radiosEntrega = formPedido.querySelectorAll('input[name="entrega"]');
    let entregaSelecionada = null;

    radiosEntrega.forEach((radio) => {
      if (radio.checked) {
        entregaSelecionada = radio;
      }
    });

    let entrega = '';
    if (!entregaSelecionada) {
      exibirErro(grupoEntrega, 'Escolha a modalidade de entrega.');
      possuiErro = true;
    } else {
      entrega = entregaSelecionada.value;
    }

    const horario = inputHorario.value;
    if (horario === '') {
      exibirErro(inputHorario, 'Informe o horário de retirada ou entrega.');
      possuiErro = true;
    }

    const observacoes = textareaObservacoes.value.trim();

    if (possuiErro) {
      return;
    }

    const valorPedido = (precoPeca + precoTamanho + somaAdicionais) * quantidadeNumero;

    const novoPedido = {
      id: String(Date.now()) + '-' + String(Math.floor(Math.random() * 1000)),
      nome: nome,
      telefone: telefone,
      peca: peca,
      tamanho: tamanho,
      quantidade: quantidadeNumero,
      personalizacao: personalizacao,
      adicionais: adicionaisSelecionados,
      entrega: entrega,
      horario: horario,
      observacoes: observacoes,
      valorTotal: valorPedido
    };

    const cartaoElemento = criarCartaoPedido(novoPedido);
    listaPedidos.appendChild(cartaoElemento);

    pedidosSalvos.push(novoPedido);
    salvarNoLocalStorage();

    atualizarResumo();
    filtrarPedidos();

    formPedido.reset();
    spanValorPersonalizacao.textContent = inputPersonalizacao.value;
    inputNome.focus();
  });

  // ========================================================================
  // INICIALIZAÇÃO DA PÁGINA — RECONSTRÓI OS PEDIDOS DO LOCALSTORAGE
  // ========================================================================

  function inicializarAplicacao() {
    pedidosSalvos = carregarDoLocalStorage();

    pedidosSalvos.forEach((pedido) => {
      const cartao = criarCartaoPedido(pedido);
      listaPedidos.appendChild(cartao);
    });

    atualizarResumo();
    filtrarPedidos();
  }

  inicializarAplicacao();
});