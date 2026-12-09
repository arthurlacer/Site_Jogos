// BOTOES DOS CARDS: DETALHES DO JOGO E EXCLUIR JOGO

// abre a pagina de detalhes em outra aba
// os dados do jogo vao junto no endereco (?nome=...&categoria=...)
// em outra aba pra pagina inicial continuar aberta com os jogos cadastrados
function abrirDetalhes(jogo) {
    const parametros = new URLSearchParams({
        nome: jogo.dataset.nome,
        descricao: jogo.dataset.descricao,
        plataforma: jogo.dataset.plataforma,
        categoria: jogo.dataset.categoria,
        nota: jogo.dataset.nota
    });
    window.open("detalhes.html?" + parametros.toString(), "_blank");
}


// EXCLUIR JOGO
// o jogo some so enquanto a pagina ta aberta
// nao salva nada, entao quando recarrega ou reabre a pagina tudo volta ao normal

// tira o card do catalogo
function excluirJogo(jogo) {
    const nome = jogo.dataset.nome;

    // pergunta antes pra nao excluir sem querer
    if (!confirm("Tem certeza que deseja excluir " + nome + " do catálogo?")) return;

    jogo.remove();
    const item = acharItemFavorito(nome);
    if (item !== null) removerFavorito(item);
}

// o clique fica na lista de jogos pra funcionar nos cards novos tambem
listaJogos.addEventListener("click", function (evento) {
    const botaoExcluir = evento.target.closest(".btn-excluir");
    if (botaoExcluir !== null) {
        excluirJogo(botaoExcluir.closest(".game-card").parentElement); // a div que tem os data-
        return;
    }

    const botaoDetalhes = evento.target.closest("a.btn");
    if (botaoDetalhes === null) return; // nao clicou em nenhum botao

    evento.preventDefault(); // quem abre a pagina e o abrirDetalhes, com os dados do jogo
    abrirDetalhes(botaoDetalhes.closest(".game-card").parentElement);
});
