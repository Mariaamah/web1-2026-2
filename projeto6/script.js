
const nome = document.getElementById("nome");
const telefone = document.getElementById("telefone");
const lanche = document.getElementById("lanche");
const quantidade = document.getElementById("quantidade");
const pimenta = document.getElementById("pimenta");
const horario = document.getElementById("horario");
const observacoes = document.getElementById("observacoes");

const mensagens = document.getElementById("mensagens");
const listaPedidos = document.getElementById("lista-pedidos");

const btnAdicionar = document.getElementById("btn-adicionar");
const form = document.getElementById("form-pedido");

pimenta.addEventListener("input", function () {
    document.getElementById("valor-pimenta").textContent = pimenta.value;
});


function obterRadioMarcado(nomeDoGrupo) {

    const opcoes = document.querySelectorAll(
        'input[name="' + nomeDoGrupo + '"]'
    );

    for (const opcao of opcoes) {
        if (opcao.checked) {
            return opcao;
        }
    }

    return null;
}


function obterAdicionais() {

    const marcados = document.querySelectorAll(
        'input[name="adicional"]:checked'
    );

    const nomes = [];
    let soma = 0;

    marcados.forEach(function (item) {
        nomes.push(item.value);
        soma = soma + Number(item.dataset.preco);
    });

    return {
        nomes: nomes,
        soma: soma
    };
}

function obterPrecoLanche() {

    const opcaoEscolhida = lanche.options[lanche.selectedIndex];

    return Number(opcaoEscolhida.dataset.preco);
}

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

function validarFormulario() {

    mensagens.replaceChildren();

    const campos = document.querySelectorAll(
        "input, select, textarea, fieldset"
    );

    campos.forEach(function (campo) {
        campo.classList.remove("erro");
    });

    let valido = true;

    function mostrarErro(campo, texto) {

        const mensagem = document.createElement("p");

        mensagem.textContent = texto;

        mensagens.appendChild(mensagem);

        campo.classList.add("erro");

        valido = false;
    }

    if (nome.value.trim() === "") {
        mostrarErro(nome, "Informe o nome do cliente.");
    }

    if (lanche.value === "") {
        mostrarErro(lanche, "Selecione um lanche.");
    }

    const tamanho = obterRadioMarcado("tamanho");

    if (tamanho === null) {

        mostrarErro(
            document.querySelector('input[name="tamanho"]').closest("fieldset"),
            "Selecione o tamanho do lanche."
        );

    }

    const entrega = obterRadioMarcado("entrega");

    if (entrega === null) {

        mostrarErro(
            document.querySelector('input[name="entrega"]').closest("fieldset"),
            "Selecione a forma de entrega."
        );

    }

    if (horario.value === "") {
        mostrarErro(horario, "Informe o horário.");
    }

    if (
        quantidade.value === "" ||
        Number(quantidade.value) < 1 ||
        Number(quantidade.value) > 10 ||
        !Number.isInteger(Number(quantidade.value))
    ) {

        mostrarErro(
            quantidade,
            "Informe uma quantidade entre 1 e 10."
        );

    }

    return valido;
}

function calcularSubtotal() {

    const tamanho = obterRadioMarcado("tamanho");

    const adicionais = obterAdicionais();

    const precoLanche = obterPrecoLanche();

    const precoTamanho = Number(tamanho.dataset.preco);

    const qtd = Number(quantidade.value);

    const subtotal = (
        precoLanche + precoTamanho + adicionais.soma
    ) * qtd;

    return subtotal;
}

function criarListaAdicionais(adicionais) {

    const ul = document.createElement("ul");

    adicionais.nomes.forEach(function (nomeAdicional) {

        const li = document.createElement("li");

        li.textContent = nomeAdicional;

        ul.appendChild(li);

    });

    return ul;
}

function criarCartao() {

    const tamanho = obterRadioMarcado("tamanho");

    const entrega = obterRadioMarcado("entrega");

    const adicionais = obterAdicionais();

    const subtotal = calcularSubtotal();

    const qtd = Number(quantidade.value);

    const nivelPimenta = Number(pimenta.value);

    const observacao = observacoes.value.trim();

    const cartao = document.createElement("article");

    cartao.classList.add("card-pedido");

    cartao.dataset.subtotal = subtotal;


    const titulo = document.createElement("h3");

    titulo.textContent =
        nome.value.trim() + " — " +
        lanche.value + " (" + tamanho.value + ")";

    cartao.appendChild(titulo);


    const info = document.createElement("p");

    info.textContent =
        "Qtd: " + qtd +
        " | " + entrega.value +
        " às " + horario.value;

    cartao.appendChild(info);

    const infoPimenta = document.createElement("p");

    infoPimenta.textContent =
        "Pimenta: " + nivelPimenta + "/5 " +
        "🌶️".repeat(nivelPimenta);

    cartao.appendChild(infoPimenta);

    if (adicionais.nomes.length > 0) {

        const ul = criarListaAdicionais(adicionais);

        cartao.appendChild(ul);

    }

    if (observacao !== "") {

        const obs = document.createElement("p");

        obs.textContent = "Obs.: " + observacao;

        cartao.appendChild(obs);

    }

    const valorSubtotal = document.createElement("p");

    valorSubtotal.classList.add("subtotal");

    valorSubtotal.textContent =
        "Subtotal: " + formatarPreco(subtotal);

    cartao.appendChild(valorSubtotal);

    const botaoRemover = document.createElement("button");

    botaoRemover.textContent = "Remover";

    botaoRemover.classList.add("btn-remover");

    botaoRemover.addEventListener("click", function () {

        cartao.remove();

        atualizarResumo();

    });

    cartao.appendChild(botaoRemover);

    listaPedidos.appendChild(cartao);

}

function atualizarResumo() {

    const cartoes = document.querySelectorAll(".card-pedido");

    let total = 0;

    cartoes.forEach(function (cartao) {

        total = total + Number(cartao.dataset.subtotal);

    });

    document.getElementById("contador").textContent =
        cartoes.length + " pedido(s) registrado(s)";


    document.getElementById("total-geral").textContent =
        "Total geral: " + formatarPreco(total);

    if (cartoes.length === 0) {

        const vazio = document.createElement("p");

        vazio.classList.add("vazio");

        vazio.textContent = "Nenhum pedido registrado";

        listaPedidos.appendChild(vazio);

    } else {

        const vazio = listaPedidos.querySelector(".vazio");

        if (vazio !== null) {
            vazio.remove();
        }

    }

}

btnAdicionar.addEventListener("click", function () {

    if (!validarFormulario()) {
        return;
    }

    criarCartao();

    atualizarResumo();

    form.reset();

    document.getElementById("valor-pimenta").textContent = "0";

    mensagens.replaceChildren();

    nome.focus();

});

form.addEventListener("reset", function () {

    mensagens.replaceChildren();

    document.querySelectorAll(".erro").forEach(function (campo) {
        campo.classList.remove("erro");
    });

    document.getElementById("valor-pimenta").textContent = "0";

});
atualizarResumo();