// CADASTRAR JOGO

const formCadastro = document.getElementById("formCadastro");
const cadNome = document.getElementById("cadNome");
const cadDescricao = document.getElementById("cadDescricao");
const cadCategoria = document.getElementById("cadCategoria");
const cadNota = document.getElementById("cadNota");
const cadFoto = document.getElementById("cadFoto");
const cadPlataformas = document.querySelectorAll("input[name='plataforma']");
const erroCadPlataforma = document.getElementById("erroCadPlataforma");
const msgCadastro = document.getElementById("msgCadastro");

// coloca o campo vermelho com a msg embaixo
function marcarErro(campo, idErro, texto) {
    campo.classList.add("is-invalid");
    document.getElementById(idErro).textContent = texto;
}

// tira o vermelho de todos os campos
function limparErros() {
    formCadastro.querySelectorAll(".is-invalid").forEach(function (campo) {
        campo.classList.remove("is-invalid");
    });
    erroCadPlataforma.classList.remove("d-block");
}

// mostra a msg embaixo do formulario
function mostrarMsgCadastro(texto, tipo) {
    msgCadastro.textContent = texto;
    msgCadastro.classList.remove("d-none", "msg-sucesso", "msg-aviso", "msg-erro");
    msgCadastro.classList.add("msg-" + tipo);
}

// cria o card igual aos que ja tem no html
function criarCard(jogo) {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4";
    col.dataset.nome = jogo.nome;
    col.dataset.categoria = jogo.categoria;
    col.dataset.descricao = jogo.descricao;
    col.dataset.plataforma = jogo.plataforma;
    col.dataset.nota = jogo.nota;

    // a parte da foto fica vazia aqui e e preenchida embaixo (foto ou letra)
    col.innerHTML =
        '<article class="game-card h-100">' +
        '<div class="game-icon"></div>' +
        '<div class="card-body-custom">' +
        '<span class="game-category"></span>' +
        '<h3></h3>' +
        '<p></p>' +
        '<a href="detalhes.html" target="_blank" class="btn btn-outline-light btn-sm">Detalhes do jogo</a>' +
        ' <button type="button" class="btn btn-outline-danger btn-sm btn-excluir">Excluir jogo</button>' +
        '</div>' +
        '</article>';

    const icone = col.querySelector(".game-icon");
    if (jogo.foto) {
        // escolheu foto: cria a img igual a dos cards do html
        // o createObjectURL faz um link temporario pro arquivo, entao a foto aparece
        // enquanto a pagina ta aberta (se recarregar ela some, igual o card)
        // o css do .game-icon img ja deixa a foto com 100% de largura e cortada certinho
        // entao ela se ajusta sozinha no celular, tablet e pc
        const img = document.createElement("img");
        img.src = URL.createObjectURL(jogo.foto);
        img.alt = jogo.nome;
        icone.appendChild(img);
    } else {
        // sem foto continua usando a primeira letra do nome
        icone.classList.add("game-icon-letra");
        const letra = document.createElement("span");
        letra.textContent = jogo.nome.charAt(0).toUpperCase(); // textContent pra nao rodar html que a pessoa digitar
        icone.appendChild(letra);
    }

    col.querySelector(".game-category").textContent = jogo.categoria;
    col.querySelector("h3").textContent = jogo.nome;
    col.querySelector(".card-body-custom p").textContent = "Categoria: " + jogo.categoria;

    listaJogos.appendChild(col);
    return col;
}

// quando envia o cadastro valida os campos e cria o card
formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault(); // pra pagina nao recarregar
    limparErros();

    const nome = cadNome.value.trim();
    const descricao = cadDescricao.value.trim();
    const categoria = cadCategoria.value;
    const nota = cadNota.value.trim();
    const plataformas = [];
    cadPlataformas.forEach(function (check) {
        if (check.checked) plataformas.push(check.value);
    });

    let temErro = false;

    // nome
    if (nome === "") {
        marcarErro(cadNome, "erroCadNome", "Digite o nome do jogo.");
        temErro = true;
    } else if (nome.length < 2) {
        marcarErro(cadNome, "erroCadNome", "O nome precisa ter pelo menos 2 caracteres.");
        temErro = true;
    } else if (!/^[A-Za-zÀ-ÿ0-9 ]+$/.test(nome)) {
        marcarErro(cadNome, "erroCadNome", "Use apenas letras, números e espaços (sem símbolos como @, #, !).");
        temErro = true;
    } else if (jogoExiste(nome)) {
        marcarErro(cadNome, "erroCadNome", "Esse jogo já está no catálogo.");
        temErro = true;
    }

    // descricao
    if (descricao.length < 10) {
        marcarErro(cadDescricao, "erroCadDescricao", "A descrição precisa ter pelo menos 10 caracteres.");
        temErro = true;
    }

    // plataforma, pelo menos uma
    if (plataformas.length === 0) {
        cadPlataformas.forEach(function (check) {
            check.classList.add("is-invalid");
        });
        erroCadPlataforma.textContent = "Marque pelo menos uma plataforma.";
        erroCadPlataforma.classList.add("d-block"); // o feedback nao fica do lado do checkbox entao mostra na mao
        temErro = true;
    }

    // categoria
    if (categoria === "") {
        marcarErro(cadCategoria, "erroCadCategoria", "Escolha uma categoria.");
        temErro = true;
    }

    // nota de 0 a 10, aceita 8 ou 8,5
    const notaNumero = Number(nota.replace(",", "."));
    if (nota === "") {
        marcarErro(cadNota, "erroCadNota", "Digite a nota do jogo.");
        temErro = true;
    } else if (!/^\d+([,.]\d+)?$/.test(nota) || notaNumero < 0 || notaNumero > 10) {
        marcarErro(cadNota, "erroCadNota", "A nota tem que ser um número de 0 a 10 (ex: 8 ou 8,5).");
        temErro = true;
    }

    // foto nao e obrigatoria, mas se escolher tem que ser imagem
    // (o accept do input ajuda, mas da pra trocar pra "todos os arquivos" na janela)
    const foto = cadFoto.files[0];
    let fotoInvalida = false;
    if (foto && !foto.type.startsWith("image/")) {
        cadFoto.classList.add("is-invalid");
        fotoInvalida = true;
        temErro = true;
    }

    if (temErro) {
        let textoErro = "Não foi possível cadastrar. Corrija os campos em vermelho.";
        if (fotoInvalida) textoErro += " A foto precisa ser um arquivo de imagem (jpg, png...).";
        mostrarMsgCadastro(textoErro, "erro");
        return;
    }

    criarCard({
        nome: nome,
        descricao: descricao,
        plataforma: plataformas.join(", "),
        categoria: categoria,
        nota: nota.replace(".", ","),
        foto: foto // se nao escolheu fica undefined e o card usa a letra
    });

    // se tinha busca ou categoria filtrando, limpa pra o jogo novo nao ficar misturado com o filtro
    campoBusca.value = "";
    campoBusca.classList.remove("is-invalid", "is-valid");
    resultadoBusca.classList.add("d-none");
    mostrarTodos();

    formCadastro.reset(); // limpa primeiro, senao o reset apaga a msg de sucesso
    mostrarMsgCadastro(nome + " foi cadastrado! Ele já aparece em Jogos em destaque.", "sucesso");
});

// quando mexe no campo tira o erro dele
formCadastro.addEventListener("input", function (evento) {
    evento.target.classList.remove("is-invalid");
    if (evento.target.name === "plataforma") {
        cadPlataformas.forEach(function (check) {
            check.classList.remove("is-invalid");
        });
        erroCadPlataforma.classList.remove("d-block");
    }
});

// botao limpar tira os erros e a msg tambem
formCadastro.addEventListener("reset", function () {
    limparErros();
    msgCadastro.classList.add("d-none");
});