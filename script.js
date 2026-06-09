let orcamentos =
JSON.parse(localStorage.getItem("orcamentos")) || [];

let vendas =
JSON.parse(localStorage.getItem("vendas")) || [];

carregarSistema();

function salvarDados() {

    localStorage.setItem(
        "orcamentos",
        JSON.stringify(orcamentos)
    );

    localStorage.setItem(
        "vendas",
        JSON.stringify(vendas)
    );
}

function gerarNumeroOrcamento() {

    return "ORC-" + Date.now();
}

function salvarOrcamento() {

    const cliente =
        document.getElementById("cliente").value;

    const telefone =
        document.getElementById("telefone").value;

    const vendedor =
        document.getElementById("vendedor").value;

    const valor =
        document.getElementById("valor").value;

    if (
        cliente === "" ||
        telefone === "" ||
        vendedor === "" ||
        valor === ""
    ) {

        alert("Preencha todos os campos!");
        return;
    }

    const novoOrcamento = {

        numero: gerarNumeroOrcamento(),
        cliente,
        telefone,
        vendedor,
        valor: Number(valor),
        data: new Date().toLocaleDateString()

    };

    orcamentos.push(novoOrcamento);

    salvarDados();

    limparFormulario();

    carregarSistema();
}

function limparFormulario() {

    document.getElementById("cliente").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("vendedor").value = "";
    document.getElementById("valor").value = "";
}

function carregarSistema() {

    carregarOrcamentos();
    carregarVendas();
    atualizarDashboard();
}

function carregarOrcamentos() {

    const tabela =
        document.getElementById("listaOrcamentos");

    tabela.innerHTML = "";

    orcamentos.forEach((orcamento, index) => {

        tabela.innerHTML += `
        <tr>
            <td>${orcamento.numero}</td>
            <td>${orcamento.cliente}</td>
            <td>${orcamento.telefone}</td>
            <td>${orcamento.vendedor}</td>
            <td>R$ ${orcamento.valor.toFixed(2)}</td>
            <td>${orcamento.data}</td>
            <td>

                <button
                    class="btn-venda"
                    onclick="fecharVenda(${index})">
                    Fechar Venda
                </button>

                <button
                    class="btn-excluir"
                    onclick="excluirOrcamento(${index})">
                    Excluir
                </button>

            </td>
        </tr>
        `;
    });
}

function carregarVendas() {

    const tabela =
        document.getElementById("listaVendas");

    tabela.innerHTML = "";

    vendas.forEach((venda, index) => {

        tabela.innerHTML += `
        <tr>
            <td>${venda.numero}</td>
            <td>${venda.cliente}</td>
            <td>${venda.vendedor}</td>
            <td>R$ ${venda.valor.toFixed(2)}</td>
            <td>${venda.data}</td>
            <td>

                <button
                    class="btn-excluir"
                    onclick="excluirVenda(${index})">
                    Excluir
                </button>

            </td>
        </tr>
        `;
    });
}

function fecharVenda(index) {

    if (!confirm("Transformar orçamento em venda?")) {
        return;
    }

    vendas.push(orcamentos[index]);

    orcamentos.splice(index, 1);

    salvarDados();

    carregarSistema();
}

function excluirOrcamento(index) {

    if (!confirm("Deseja excluir este orçamento?")) {
        return;
    }

    orcamentos.splice(index, 1);

    salvarDados();

    carregarSistema();
}

function excluirVenda(index) {

    if (!confirm("Deseja excluir esta venda?")) {
        return;
    }

    vendas.splice(index, 1);

    salvarDados();

    carregarSistema();
}

function atualizarDashboard() {

    document.getElementById("totalOrcamentos")
        .innerText = orcamentos.length;

    document.getElementById("totalVendas")
        .innerText = vendas.length;

    let total = 0;

    vendas.forEach(venda => {

        total += venda.valor;
    });

    document.getElementById("valorVendido")
        .innerText =
        "R$ " + total.toLocaleString("pt-BR", {
            minimumFractionDigits: 2
        });
}

function filtrarOrcamentos() {

    const filtro =
        document.getElementById("pesquisa")
        .value
        .toLowerCase();

    const linhas =
        document.querySelectorAll(
            "#listaOrcamentos tr"
        );

    linhas.forEach(linha => {

        if (
            linha.innerText
            .toLowerCase()
            .includes(filtro)
        ) {

            linha.style.display = "";

        } else {

            linha.style.display = "none";
        }
    });
}

function gerarRelatorioDiario() {

    let total = 0;

    vendas.forEach(venda => {

        total += venda.valor;
    });

    document.getElementById(
        "resultadoRelatorio"
    ).innerHTML = `

        <h3>Relatório Diário</h3>

        <p>
        Total de Orçamentos:
        ${orcamentos.length}
        </p>

        <p>
        Total de Vendas:
        ${vendas.length}
        </p>

        <p>
        Valor Vendido:
        R$ ${total.toFixed(2)}
        </p>
    `;
}

function gerarRelatorioSemanal() {

    let total = 0;

    vendas.forEach(venda => {

        total += venda.valor;
    });

    document.getElementById(
        "resultadoRelatorio"
    ).innerHTML = `

        <h3>Relatório Semanal</h3>

        <p>
        Orçamentos Registrados:
        ${orcamentos.length}
        </p>

        <p>
        Vendas Registradas:
        ${vendas.length}
        </p>

        <p>
        Valor Total da Semana:
        R$ ${total.toFixed(2)}
        </p>
    `;
}