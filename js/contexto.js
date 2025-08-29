const textos = [
    { id: 1, titulo: "Situação do Brasil e da região na época", img: "img/situacao.jpg", referencia: "AAAAA", descricao: "Uma grave crise econômica e social atingia diversas regiões do Brasil, assim como um forte temor dos republicanos quanto à instabilidade desse novo regime. A população de Canudos estava passando por uma situação de pobreza extrema, já que existiam grandes propriedades agrícolas na região controladas por poucas pessoas, criando uma forte concentração de terras, sendo em sua maioria improdutivas, além disso aquela região foi atingida por uma seca muito grande e sofreu com diversos problemas, como desemprego e pobreza."},
    { id: 2, titulo: "Motivações da revolta", img: "img/motivos.jpg", referencia: "AAAAA", descricao: "Logo após ser implementada a república quem habitava a região de Canudos não contestava os novos métodos de governo, mas fizeram algumas manifestações contra os impostos, o que incomodou a igreja, a imprensa e os latifundiários, pois elas estavam atraindo diversas pessoas. Um grande fator que influenciou o fortalecimento das manifestações foi o apoio de Antônio Conselheiro. Além disso, uma grande causa da união do povo foi o fato de que a região nordeste era excluída pelo restante do povo brasileiro assim, criando um grande movimento com um forte caráter religioso. Para o restante do Brasil, eles eram vistos como “perigosos monarquistas” que ameaçavam a unidade nacional e favoreciam as potências estrangeiras."},
    { id: 3, titulo: "Principais acontecimentos", img: "img/acontecimentos.jpg", referencia: "AAAAA", descricao: "- Forte campanha de mobilização da opinião pública contra Canudos, justificando assim medidas governamentais de intervenção;<br>- O governo pediu apoio aos militares para banir a comunidade e seus moradores;<br>- As primeiras 3 tentativas foram vencidas pelo povo, assustando os governantes;<br>- Como consequência as tropas do exército se preparam para um grande massacre;"},
];

function renderizarTextos() {
    const container = document.getElementById("cards");
    textos.forEach(texto => {
        const col = document. createElement("div");
        col.className = "col-md-4 d-flex";
        col.innerHTML = `
            <div class="card mb-4 h-100">
                <img src="${texto.img}" class="card-img-top img-fluid fixed-img" alt="${texto.referencia}">
                <div class="card-body">
                <h5 class="card-title">${texto.titulo}</h5>
                <p class="card-text">${texto.descricao}</p>
                </div>
            </div>
        `;
    container. appendChild(col);
    });
}    
renderizarTextos();


const botaoTema = document.getElementById("botao-tema");
const body = document.body;

if (botaoTema) {
    const temaSalvo = localStorage.getItem("tema");
    if (temaSalvo) {
        body.className = temaSalvo;
    }

    botaoTema.addEventListener("click", function () {
        if (body.classList.contains("tema-claro")) {
            body.className = "tema-escuro";
            localStorage.setItem("tema", "tema-escuro");
        } else {
            body.className = "tema-claro";
            localStorage.setItem("tema", "tema-claro");
        }
    });
}