// =========================
// PRODUTOS / CARRINHO
// =========================

const botoesAdicionar =
    document.querySelectorAll(".btn-adicionar");

const quantidadeCarrinho =
    document.querySelector("#quantidade-carrinho");


// Recupera carrinho salvo
let carrinho =
    JSON.parse(localStorage.getItem("carrinhoSousa")) || [];


// =========================
// SALVAR CARRINHO
// =========================

function salvarCarrinho() {

    localStorage.setItem(
        "carrinhoSousa",
        JSON.stringify(carrinho)
    );

}


// =========================
// ADICIONAR PRODUTO
// =========================

botoesAdicionar.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const nome = botao.dataset.nome;

        const preco = Number(botao.dataset.preco);


        const produtoExistente =
            carrinho.find(function (produto) {

                return produto.nome === nome;

            });


        if (produtoExistente) {

            produtoExistente.quantidade++;

        } else {

            const produto = {

                nome: nome,
                preco: preco,
                quantidade: 1

            };

            carrinho.push(produto);

        }


        atualizarCarrinho();

    });

});


// =========================
// ATUALIZAR CARRINHO
// =========================

function atualizarCarrinho() {

    salvarCarrinho();


    const carrinhoItens =
        document.querySelector("#carrinho-itens");

    const valorTotal =
        document.querySelector("#valor-total");


    const quantidadeTotal =
        carrinho.reduce(
            function (total, produto) {

                return total + produto.quantidade;

            },
            0
        );


    quantidadeCarrinho.textContent =
        quantidadeTotal;


    carrinhoItens.innerHTML = "";


    if (carrinho.length === 0) {

        carrinhoItens.innerHTML = `
            <p class="carrinho-vazio">
                Seu carrinho está vazio.
            </p>
        `;

        valorTotal.textContent =
            "R$ 0,00";

        return;

    }


    let total = 0;


    carrinho.forEach(function (produto, index) {

        const subtotal =
            produto.preco * produto.quantidade;

        total += subtotal;


        const item =
            document.createElement("div");

        item.classList.add("carrinho-item");


        item.innerHTML = `

            <div class="item-info">

                <strong>
                    ${produto.nome}
                </strong>

                <span>
                    R$ ${subtotal
                        .toFixed(2)
                        .replace(".", ",")}
                </span>


                <div class="controle-quantidade">

                    <button
                        onclick="diminuirQuantidade(${index})"
                    >
                        −
                    </button>

                    <span>
                        ${produto.quantidade}
                    </span>

                    <button
                        onclick="aumentarQuantidade(${index})"
                    >
                        +
                    </button>

                </div>

            </div>


            <button
                class="btn-remover"
                onclick="removerProduto(${index})"
            >
                ✕
            </button>

        `;


        carrinhoItens.appendChild(item);

    });


    valorTotal.textContent =
        `R$ ${total
            .toFixed(2)
            .replace(".", ",")}`;

}


// =========================
// REMOVER PRODUTO
// =========================

function removerProduto(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();

}


// =========================
// AUMENTAR QUANTIDADE
// =========================

function aumentarQuantidade(index) {

    carrinho[index].quantidade++;

    atualizarCarrinho();

}


// =========================
// DIMINUIR QUANTIDADE
// =========================

function diminuirQuantidade(index) {

    carrinho[index].quantidade--;


    if (carrinho[index].quantidade <= 0) {

        carrinho.splice(index, 1);

    }


    atualizarCarrinho();

}


// =========================
// ABRIR E FECHAR CARRINHO
// =========================

const botaoCarrinho =
    document.querySelector("#btn-carrinho");

const carrinhoLateral =
    document.querySelector("#carrinho-lateral");

const carrinhoOverlay =
    document.querySelector("#carrinho-overlay");

const fecharCarrinho =
    document.querySelector("#fechar-carrinho");


function abrirCarrinho() {

    carrinhoLateral.classList.add("ativo");

    carrinhoOverlay.classList.add("ativo");

}


function fecharPainelCarrinho() {

    carrinhoLateral.classList.remove("ativo");

    carrinhoOverlay.classList.remove("ativo");

}


botaoCarrinho.addEventListener(
    "click",
    abrirCarrinho
);


fecharCarrinho.addEventListener(
    "click",
    fecharPainelCarrinho
);


carrinhoOverlay.addEventListener(
    "click",
    fecharPainelCarrinho
);


// =========================
// CHECKOUT
// =========================

const botaoFinalizar =
    document.querySelector("#btn-finalizar");

const checkoutOverlay =
    document.querySelector("#checkout-overlay");

const fecharCheckout =
    document.querySelector("#fechar-checkout");


botaoFinalizar.addEventListener(
    "click",
    function () {

        if (carrinho.length === 0) {

            alert(
                "Adicione pelo menos um produto ao carrinho."
            );

            return;

        }


        fecharPainelCarrinho();

        checkoutOverlay.classList.add("ativo");

    }
);


fecharCheckout.addEventListener(
    "click",
    function () {

        checkoutOverlay.classList.remove("ativo");

    }
);


// =========================
// ENTREGA OU RETIRADA
// =========================

const opcoesEntrega =
    document.querySelectorAll(
        'input[name="entrega"]'
    );

const campoEndereco =
    document.querySelector(
        "#campo-endereco"
    );

const inputEndereco =
    document.querySelector(
        "#endereco"
    );

inputEndereco.required = true;


opcoesEntrega.forEach(function (opcao) {

    opcao.addEventListener(
        "change",
        function () {

            if (this.value === "Retirada") {

                campoEndereco.style.display =
                    "none";

                inputEndereco.required =
                    false;

                inputEndereco.value =
                    "";

            } else {

                campoEndereco.style.display =
                    "flex";

                inputEndereco.required =
                    true;

            }

        }
    );

});


// =========================
// TROCO
// =========================

const selectPagamento =
    document.querySelector("#pagamento");

const campoTroco =
    document.querySelector("#campo-troco");

const inputTroco =
    document.querySelector("#troco");


selectPagamento.addEventListener(
    "change",
    function () {

        if (this.value === "Dinheiro") {

            campoTroco.style.display =
                "flex";

        } else {

            campoTroco.style.display =
                "none";

            inputTroco.value =
                "";

        }

    }
);


// =========================
// ENVIAR PEDIDO WHATSAPP
// =========================

const formPedido =
    document.querySelector("#form-pedido");


formPedido.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        if (carrinho.length === 0) {

            alert(
                "Seu carrinho está vazio."
            );

            return;

        }


        const nome =
            document
                .querySelector("#nome")
                .value
                .trim();


        const tipoEntrega =
            document.querySelector(
                'input[name="entrega"]:checked'
            ).value;


        const endereco =
            document
                .querySelector("#endereco")
                .value
                .trim();


        const pagamento =
            document
                .querySelector("#pagamento")
                .value;


        const observacao =
            document
                .querySelector("#observacao")
                .value
                .trim();


        const valorTroco =
            document
                .querySelector("#troco")
                .value;


        // =========================
        // PRODUTOS E TOTAL
        // =========================

        let textoProdutos = "";

        let total = 0;


        carrinho.forEach(
            function (produto) {

                const subtotal =
                    produto.preco *
                    produto.quantidade;


                total += subtotal;


                textoProdutos +=
                    `${produto.quantidade}x ${produto.nome} - ` +
                    `R$ ${subtotal
                        .toFixed(2)
                        .replace(".", ",")}\n`;

            }
        );


        // =========================
        // TAXA DE ENTREGA
        // =========================

        let taxaEntrega = 0;


        if (tipoEntrega === "Entrega") {

            taxaEntrega = 5;

        }


        const totalFinal =
            total + taxaEntrega;


        // =========================
        // MENSAGEM
        // =========================

        let mensagem =
`🍔 *NOVO PEDIDO - SOUSA LANCHES*

👤 *Cliente:* ${nome}

🛒 *PEDIDO:*
${textoProdutos}
💵 *Subtotal:* R$ ${total
    .toFixed(2)
    .replace(".", ",")}

🚚 *Taxa de entrega:* R$ ${taxaEntrega
    .toFixed(2)
    .replace(".", ",")}

💰 *TOTAL:* R$ ${totalFinal
    .toFixed(2)
    .replace(".", ",")}*

🚚 *Recebimento:* ${tipoEntrega}`;


        if (tipoEntrega === "Entrega") {

            mensagem +=
`

📍 *Endereço:* ${endereco}`;

        }


        mensagem +=
`

💳 *Pagamento:* ${pagamento}`;


        // =========================
        // TROCO
        // =========================

        if (
            pagamento === "Dinheiro" &&
            valorTroco !== ""
        ) {

            const trocoPara =
                parseFloat(valorTroco);


            if (trocoPara < totalFinal) {

                alert(
                    "O valor para troco não pode ser menor que o total do pedido."
                );

                return;

            }


            const trocoCalculado =
                trocoPara - totalFinal;


            mensagem +=
`

💵 *Troco para:* R$ ${trocoPara
    .toFixed(2)
    .replace(".", ",")}

💰 *Troco:* R$ ${trocoCalculado
    .toFixed(2)
    .replace(".", ",")}`;

        }


        // =========================
        // OBSERVAÇÃO
        // =========================

        if (observacao !== "") {

            mensagem +=
`

📝 *Observações:* ${observacao}`;

        }


        // =========================
        // WHATSAPP
        // =========================

        const numeroWhatsApp =
            "5583921468755";


        const url =
            `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;


        window.open(
            url,
            "_blank"
        );

    }
);


// =========================
// CARREGAR CARRINHO SALVO
// =========================

atualizarCarrinho();