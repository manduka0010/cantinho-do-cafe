console.log("Javascript carregado com sucesso!");

// VARIÁVEIS GLOBAIS
let carrinho = []; 
let totalCompra = 0;

document.addEventListener("DOMContentLoaded", function () {

    // SELETORES DO DOM
    const painelCarrinho = document.getElementById("painel-carrinho");
    const iconeAbrirCarrinho = document.getElementById("abrir-carrinho");
    const botaoFecharCarrinho = document.getElementById("botão-fechar-carrinho");
    const areaItensCarrinho = document.getElementById("itens-carrinho");
    const totalSpan = document.getElementById("total");
    const botaoLimpar = document.getElementById("Limpar");
    const botaoFinalizar = document.getElementById("finalizar");
    const inputBusca = document.getElementById("campo-buscca");

    // EVENTOS: ABRIR E FECHAR CARRINHO
    if (iconeAbrirCarrinho) {
        iconeAbrirCarrinho.addEventListener("click", () => {
            painelCarrinho.classList.remove("carrinho-fechado");
            painelCarrinho.classList.add("carrinho-aberto");
        });
    }

    if (botaoFecharCarrinho) {
        botaoFecharCarrinho.addEventListener("click", () => {
            painelCarrinho.classList.remove("carrinho-aberto");
            painelCarrinho.classList.add("carrinho-fechado");
        });
    }

    // BARRA DE PESQUISA
    if (inputBusca) {
        inputBusca.addEventListener("keyup", (e) => {
            const termo = e.target.value.toLowerCase();
            const todosProdutos = document.querySelectorAll(".card-produto"); // Pega só os cards

            todosProdutos.forEach(produto => {
                const nomeProduto = produto.querySelector(".nome-produto").textContent.toLowerCase();
                // Estrutura Condicional para busca
                if (nomeProduto.includes(termo)) {
                    produto.style.display = "block";
                } else {
                    produto.style.display = "none";
                }
            });
        });
    }

    // LÓGICA DE QUANTIDADE
    document.querySelectorAll(".card-produto, tr").forEach(container => {
        const btnMais = container.querySelector(".botao-maior, .btn-maior");
        const btnMenos = container.querySelector(".botao-menor, .btn-menor");
        const spanQtd = container.querySelector(".quantidade");

        if (btnMais && spanQtd) {
            btnMais.addEventListener("click", () => {
                let qtd = parseInt(spanQtd.textContent);
                qtd++; // Operação Matemática
                spanQtd.textContent = qtd;
            });
        }

        if (btnMenos && spanQtd) {
            btnMenos.addEventListener("click", () => {
                let qtd = parseInt(spanQtd.textContent);
                // Condicional
                if (qtd > 0) { qtd--;}
                spanQtd.textContent = qtd;
            });
        }
    });

    // ADICIONAR AO CARRINHO
    const botoesAdicionar = document.querySelectorAll(".botao-adicionar, .btn-adicionar");

    botoesAdicionar.forEach(btn => {
        btn.addEventListener("click", (event) => {
            const container = event.target.closest("article, tr");

            if (container) {
                const nome = container.querySelector(".nome-produto").textContent.trim();
                const elementoPreco = container.querySelector(".preco-produto");
                const preco = parseFloat(elementoPreco.getAttribute("data-preco"));
                const spanQtd = container.querySelector(".quantidade");
                const quantidade = parseInt(spanQtd.textContent);

                if (quantidade > 0) {
                    adicionarItemLogica(nome, preco, quantidade);
                    spanQtd.textContent = "0"; // Reseta visualmente
                    
                    // Feedback visual simples
                    alert(`${quantidade}x ${nome} adicionado!`);
                    
                    // Abre o carrinho automaticamente para ver o item
                    painelCarrinho.classList.remove("carrinho-fechado");
                    painelCarrinho.classList.add("carrinho-aberto");
                } else {
                    alert("Selecione uma quantidade maior que 0.");
                }
            }
        });
    });

    // FILTRO DE CATEGORIAS
    const categoriaBoxes = document.querySelectorAll(".categoria-box");
    const cardsProduto = document.querySelectorAll(".card-produto");

    let categoriaAtivaAnterior = null; // Variável para armazenar a categoria atualmente ativa

    categoriaBoxes.forEach(box => {
        box.addEventListener("click", () => {
            const categoriaSelecionada = box.dataset.categoria;
        
           // checagem se a categoria selecionada é a mesma Ativa de antes
            const deveDesativar = categoriaSelecionada === categoriaAtivaAnterior;

            // Limpa todas as classes 'ativa'
            categoriaBoxes.forEach(b => b.classList.remove("ativa"));
        
            if (deveDesativar) {
                // Desativa seleção se for a mesma categoria
                categoriaAtivaAnterior = null;
                
                // Mostra TODOS os produtos
                cardsProduto.forEach(card => {
                    card.style.display = "block";
                });
            } else {
                // Filtra seleção para nova categoria
                box.classList.add("ativa");
                categoriaAtivaAnterior = categoriaSelecionada;

                // Filtra os produtos
                cardsProduto.forEach(card => {
                    const categoriaCard = card.dataset.categoria;
                    if (categoriaSelecionada === categoriaCard) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            }
        });
    });

    // BOTÕES DO CARRINHO
    if (botaoLimpar) {
        botaoLimpar.addEventListener("click", () => {
            carrinho = [];
            atualizarVisualCarrinho();
        });
    }

    if (botaoFinalizar) {
        botaoFinalizar.addEventListener("click", () => {
            if (carrinho.length > 0) {
                alert(`Compra finalizada com sucesso!\nTotal: R$ ${totalCompra.toFixed(2)}`);
                carrinho = [];
                atualizarVisualCarrinho();
                painelCarrinho.classList.remove("carrinho-aberto");
                painelCarrinho.classList.add("carrinho-fechado");
            } else {
                alert("Seu carrinho está vazio!");
            }
        });
    }

    // FUNÇÕES AUXILIARES

    function adicionarItemLogica(nome, preco, qtd) {
        const itemExistente = carrinho.find(item => item.nome === nome);

        if (itemExistente) {
            itemExistente.qtd += qtd;
        } else {
            carrinho.push({ nome, preco, qtd });
        }
        atualizarVisualCarrinho();
    }

    function atualizarVisualCarrinho() {
        if (!areaItensCarrinho) return; // Segurança caso o HTML não tenha a div

        areaItensCarrinho.innerHTML = "";
        totalCompra = 0;

        carrinho.forEach(item => {
            const subtotal = item.preco * item.qtd;
            totalCompra += subtotal;

            const divItem = document.createElement("div");

            // Estilização inline básica
            divItem.style.marginBottom = "10px";
            divItem.style.borderBottom = "1px solid #ccc";
            divItem.style.paddingBottom = "5px";
            
            divItem.innerHTML = `
                <div style="display: flex; justify-content: space-between;">
                    <strong>${item.nome}</strong>
                    <span>R$ ${subtotal.toFixed(2).replace('.', ',')}</span>
                </div>
                <div style="font-size: 0.9em; color: #555;">
                    ${item.qtd} x R$ ${item.preco.toFixed(2).replace('.', ',')}
                </div>
            `;
            areaItensCarrinho.appendChild(divItem);
        });

        totalSpan.textContent = "R$ " + totalCompra.toFixed(2).replace('.', ',');
    }

});