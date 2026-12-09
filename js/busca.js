// BUSCA E FILTRO POR CATEGORIA

// validacao do formulario de busca

const formBusca = document.getElementById("formBusca");
const campoBusca = document.getElementById("busca");
const erroBusca = document.getElementById("erroBusca");
const resultadoBusca = document.getElementById("resultadoBusca");


// retorna o erro, se tiver tudo certo retorna vazio
function validarBusca(valor) {
    const texto = valor.trim();

    if (texto === "") {
        return "Digite o nome de um jogo para pesquisar.";
    }
    if (texto.length < 2) {
        return "A busca precisa ter pelo menos 2 caracteres.";
    }
    if (texto.length > 30) {
        return "A busca pode ter no máximo 30 caracteres.";
    }
    // so deixa letra, numero e espaço
    if (!/^[A-Za-zÀ-ÿ0-9 ]+$/.test(texto)) {
        return "Use apenas letras, números e espaços (sem símbolos como @, #, !).";
    }
    return "";
}

// quando envia a busca valida e filtra os jogos
formBusca.addEventListener("submit", function (evento) {
    evento.preventDefault(); // pra pagina nao recarregar

    const valor = campoBusca.value.trim();
    const erro = validarBusca(valor);

    // deu erro: campo vermelho e mostra a msg
    if (erro !== "") {
        campoBusca.classList.remove("is-valid");
        campoBusca.classList.add("is-invalid");
        erroBusca.textContent = erro;
        resultadoBusca.classList.add("d-none");
        mostrarTodos();
        return;
    }

    // ta valido: campo verde e filtra os jogos pelo nome
    campoBusca.classList.remove("is-invalid");
    campoBusca.classList.add("is-valid");

    let encontrados = 0;
    pegarCards().forEach(function (card) {
        const nome = card.querySelector("h3").textContent;
        const achou = normalizar(nome).includes(normalizar(valor));
        card.parentElement.classList.toggle("d-none", !achou);
        if (achou) encontrados++;
    });

    resultadoBusca.classList.remove("d-none", "msg-sucesso", "msg-aviso");
    if (encontrados > 0) {
        resultadoBusca.textContent = encontrados + " jogo(s) encontrado(s) para \"" + valor + "\".";
        resultadoBusca.classList.add("msg-sucesso");
    } else {
        // nao achou nada, volta a mostrar tudo
        resultadoBusca.textContent = "Nenhum jogo encontrado para \"" + valor + "\".";
        resultadoBusca.classList.add("msg-aviso");
        mostrarTodos();
    }
});

// quando volta a digitar tira o erro
// se apagar tudo os jogos voltam
campoBusca.addEventListener("input", function () {
    campoBusca.classList.remove("is-invalid", "is-valid");
    if (campoBusca.value.trim() === "") {
        resultadoBusca.classList.add("d-none");
        mostrarTodos();
    }
});


// FILTRO POR CATEGORIA

// botoes de categoria filtram os jogos em destaque
document.querySelectorAll(".category-card").forEach(function (botao) {
    // quando clica na categoria mostra so os jogos dela
    botao.addEventListener("click", function () {
        const categoria = botao.textContent.trim();

        // limpa a busca pra nao misturar os dois filtros
        campoBusca.value = "";
        campoBusca.classList.remove("is-invalid", "is-valid");

        let encontrados = 0;
        pegarCards().forEach(function (card) {
            const achou = normalizar(card.parentElement.dataset.categoria) === normalizar(categoria);
            card.parentElement.classList.toggle("d-none", !achou);
            if (achou) encontrados++;
        });

        resultadoBusca.classList.remove("d-none", "msg-sucesso", "msg-aviso");
        if (encontrados > 0) {
            resultadoBusca.textContent = "Mostrando jogos da categoria " + categoria + ".";
            resultadoBusca.classList.add("msg-sucesso");
        } else {
            // categoria vazia, mostra tudo de novo
            resultadoBusca.textContent = "Nenhum jogo na categoria " + categoria + " ainda.";
            resultadoBusca.classList.add("msg-aviso");
            mostrarTodos();
        }
    });
});
