let cardContainer = document.querySelector('.card-container');
let searchInput = document.querySelector('header input'); // Adicionado para referenciar o campo de busca
let searchButton = document.querySelector('#botao-busca'); // Seleciona o botão pelo ID
let dados = [];

// Esta função agora só carrega os dados e configura os eventos uma vez
async function inicializar() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);

    // Adiciona o evento de clique ao botão de busca
    searchButton.addEventListener('click', () => { // Corrigido de 'Click' para 'click'
        buscar(searchInput.value);
    });
}

function buscar(termo) {
    const termoBusca = termo.toLowerCase();
    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = '';
    for (let dado of dados) {
        let article = document.createElement('article');
        article.classList.add('card');
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>Ano de criação: ${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>`
        cardContainer.appendChild(article);
    }
}

inicializar(); // Inicia o processo ao carregar o script
