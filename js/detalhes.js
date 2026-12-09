// DETALHES DO JOGO (pagina detalhes.html)
// agora os detalhes ficam em outra pagina
// os dados do jogo chegam pelo endereco da pagina, ex: detalhes.html?nome=CS2&categoria=FPS...
// quem monta esse endereco e a funcao abrirDetalhes (js/cards.js) quando clica no botao do card

const detalheNome = document.getElementById("detalheNome");
const detalheDescricao = document.getElementById("detalheDescricao");
const detalhePlataforma = document.getElementById("detalhePlataforma");
const detalheCategoria = document.getElementById("detalheCategoria");
const detalheNota = document.getElementById("detalheNota");
const btnFavoritar = document.getElementById("btnFavoritar");
const msgFavorito = document.getElementById("msgFavorito");
const cardDetalhes = document.getElementById("cardDetalhes");
const semJogo = document.getElementById("semJogo");

// le os dados que vieram no endereco
const parametros = new URLSearchParams(window.location.search);

// guarda o jogo que ta aberto nos detalhes
const jogoSelecionado = parametros.get("nome");

// mostra a msg embaixo do botao (tipo = sucesso, aviso ou erro)
function mostrarMsgFavorito(texto, tipo) {
    msgFavorito.textContent = texto;
    msgFavorito.classList.remove("d-none", "msg-sucesso", "msg-aviso", "msg-erro");
    msgFavorito.classList.add("msg-" + tipo);
}

// pega a lista de favoritos salva no navegador (a mesma que a pagina inicial usa)
function lerFavoritos() {
    try {
        const salvos = JSON.parse(localStorage.getItem("favoritos"));
        return Array.isArray(salvos) ? salvos : [];
    } catch (erro) {
        return [];
    }
}

// salva a lista, a pagina inicial percebe a mudanca e atualiza a lista dela
function salvarFavoritos(lista) {
    try {
        localStorage.setItem("favoritos", JSON.stringify(lista));
    } catch (erro) {
        // se nao der pra salvar o site continua funcionando, so nao guarda
    }
}

// o mesmo botao adiciona ou remove, depende se o jogo ja ta na lista
function atualizarBotaoFavoritar() {
    if (lerFavoritos().includes(jogoSelecionado)) {
        btnFavoritar.textContent = "Remover dos favoritos";
    } else {
        btnFavoritar.textContent = "Adicionar aos favoritos";
    }
}

// se abriu a pagina sem escolher jogo, esconde os detalhes e mostra o aviso
if (jogoSelecionado === null || jogoSelecionado === "") {
    cardDetalhes.classList.add("d-none");
    semJogo.classList.remove("d-none");
} else {
    // textContent pra nao rodar html que vier no endereco
    detalheNome.textContent = jogoSelecionado;
    detalheDescricao.textContent = parametros.get("descricao");
    detalhePlataforma.textContent = parametros.get("plataforma");
    detalheCategoria.textContent = parametros.get("categoria");
    detalheNota.textContent = " " + parametros.get("nota");
    document.title = jogoSelecionado + " - Catálogo de Jogos";
    atualizarBotaoFavoritar();
}

// quando clica no botao adiciona ou remove dos favoritos
btnFavoritar.addEventListener("click", function () {
    const favoritos = lerFavoritos();

    // ja ta na lista, entao o botao funciona como remover
    if (favoritos.includes(jogoSelecionado)) {
        salvarFavoritos(favoritos.filter(function (nome) {
            return nome !== jogoSelecionado;
        }));
        atualizarBotaoFavoritar();
        mostrarMsgFavorito(jogoSelecionado + " foi removido dos favoritos.", "aviso");
        return;
    }

    favoritos.push(jogoSelecionado);
    salvarFavoritos(favoritos);
    atualizarBotaoFavoritar();
    mostrarMsgFavorito(jogoSelecionado + " foi adicionado aos favoritos!", "sucesso");
});
