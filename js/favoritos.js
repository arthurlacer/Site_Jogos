// FAVORITOS (atividade 5 e 6)
// fluxo: escolher o jogo -> ver detalhes -> favoritar ou desfavoritar
// -> conferir o total na lista -> a lista fica salva mesmo recarregando a pagina

const listaFavoritos = document.getElementById("listaFavoritos");
// usamos o texto que ja tinha embaixo do titulo Favoritos pra mostrar o total
const textoFavoritos = document.querySelector("#favoritos .section-description");
const msgFavorito = document.getElementById("msgFavorito");

// mostra a msg embaixo da lista (tipo = sucesso, aviso ou erro)
// (antes ficava no detalhes.js, mas os detalhes agora sao outra pagina)
function mostrarMsgFavorito(texto, tipo) {
    msgFavorito.textContent = texto;
    msgFavorito.classList.remove("d-none", "msg-sucesso", "msg-aviso", "msg-erro");
    msgFavorito.classList.add("msg-" + tipo);
}

// pega o nome dos jogos que ja estao na lista
function nomesFavoritos() {
    const nomes = [];
    listaFavoritos.querySelectorAll(".favorite-item span").forEach(function (span) {
        nomes.push(span.textContent.replace("-", "").trim());
    });
    return nomes;
}

// acha o item da lista de favoritos pelo nome do jogo
function acharItemFavorito(nome) {
    let achado = null;
    listaFavoritos.querySelectorAll(".favorite-item").forEach(function (item) {
        const nomeItem = item.querySelector("span").textContent.replace("-", "").trim();
        if (nomeItem === nome) achado = item;
    });
    return achado;
}

// cria o item igual aos que ja tinham no html
// virou funcao pq agora tambem usa quando carrega a lista salva
function criarItemFavorito(nomeJogo) {
    const item = document.createElement("div");
    item.className = "favorite-item";

    const nome = document.createElement("span");
    nome.textContent = " - " + nomeJogo;
    nome.title = "Clique para ver os detalhes";

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.className = "btn btn-outline-danger btn-sm";
    botaoRemover.textContent = "Remover";

    item.appendChild(nome);
    item.appendChild(botaoRemover);
    listaFavoritos.appendChild(item);
}

// mostra quantos jogos tem na lista (seria o "total" do pedido)
function atualizarTotal() {
    const total = nomesFavoritos().length;
    if (total === 0) {
        textoFavoritos.textContent = "Nenhum jogo nos favoritos ainda. Clique em \"Detalhes do jogo\" em um card para escolher.";
    } else if (total === 1) {
        textoFavoritos.textContent = "Você tem 1 jogo nos favoritos.";
    } else {
        textoFavoritos.textContent = "Você tem " + total + " jogos nos favoritos.";
    }
}

// salva a lista no navegador pra nao perder quando recarregar a pagina
// o try e porque em aba anonima as vezes o localStorage da erro
function salvarFavoritos() {
    try {
        localStorage.setItem("favoritos", JSON.stringify(nomesFavoritos()));
    } catch (erro) {
        // se nao der pra salvar o site continua funcionando, so nao guarda
    }
}

// quando abre a pagina, se tiver lista salva, troca a do html por ela
function carregarFavoritos() {
    let salvos = null;
    try {
        salvos = JSON.parse(localStorage.getItem("favoritos"));
    } catch (erro) {
        salvos = null;
    }

    listaFavoritos.innerHTML = ""; // sempre limpa os exemplos do html
    if (Array.isArray(salvos)) {
        salvos.forEach(function (nome) {
            criarItemFavorito(nome);
        });
    }
    salvarFavoritos(); // assim a pagina de detalhes sempre le a mesma lista que aparece aqui
    atualizarTotal();
}

// toda vez que a lista muda chama essa, pra nao esquecer de atualizar nada
function listaMudou() {
    salvarFavoritos();
    atualizarTotal();
}

// o botao de favoritar agora fica na pagina de detalhes (js/detalhes.js)
// quando ela muda a lista salva, essa pagina percebe e atualiza a lista sozinha
window.addEventListener("storage", function (evento) {
    if (evento.key === "favoritos") carregarFavoritos();
});


// REMOVER DOS FAVORITOS

// tira o item da lista (funciona pros que ja tinham no html e pros novos)
function removerFavorito(item) {
    item.remove();
    msgFavorito.classList.add("d-none");
    listaMudou();
}

// o clique fica na lista toda, assim os itens criados depois tambem funcionam
listaFavoritos.addEventListener("click", function (evento) {
    const botao = evento.target.closest("button");
    if (botao !== null) {
        removerFavorito(botao.closest(".favorite-item"));
        return;
    }

    // clicou no nome do jogo: abre os detalhes dele de novo
    const nome = evento.target.closest(".favorite-item span");
    if (nome === null) return; // clicou no espaco vazio do item

    const jogo = acharJogo(nome.textContent.replace("-", "").trim());
    if (jogo === null) {
        // os "Jogo 1" e "Jogo 2" do html sao so exemplo, nao tem card deles
        mostrarMsgFavorito("Esse jogo não está no catálogo, então não tem detalhes.", "aviso");
    } else {
        msgFavorito.classList.add("d-none");
        abrirDetalhes(jogo); // abre a pagina de detalhes (js/cards.js)
    }
});

// monta a lista e o total assim que a pagina abre
carregarFavoritos();