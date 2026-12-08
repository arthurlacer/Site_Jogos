// UTILIDADES
// funcoes usadas em varias partes do site, por isso esse arquivo carrega primeiro

// pega os cards na hora, assim os jogos cadastrados entram tambem
function pegarCards() {
    return document.querySelectorAll(".game-card");
}

// tira acento e deixa minusculo pra comparar
function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

// mostra todos os cards de novo
function mostrarTodos() {
    pegarCards().forEach(function (card) {
        card.parentElement.classList.remove("d-none");
    });
}

// lista dos cards de jogos, usada na busca, nos detalhes e no cadastro
const listaJogos = document.getElementById("listaJogos");

// acha a div do jogo (a que tem os data-) pelo nome, se nao achar volta null
function acharJogo(nome) {
    let achado = null;
    pegarCards().forEach(function (card) {
        if (normalizar(card.parentElement.dataset.nome) === normalizar(nome)) achado = card.parentElement;
    });
    return achado;
}

// ve se ja tem um card com esse nome (usado no cadastro pra nao repetir jogo)
function jogoExiste(nome) {
    return acharJogo(nome) !== null;
}
