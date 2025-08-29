const textos = [
    { id: 1, titulo: "Antônio Conselheiro", img: "img/antonio.jpg", referencia: "AAAA", descricao: "Nascido em 13 de março de 1830, Antônio Vicente Mendes Maciel, também conhecido como “Antônio Conselheiro” ou “O Peregrino”, foi o líder do movimento religioso que ocorreu no arraial de Canudos e principal figura de resistência na Guerra de Canudos.<br>Antônio nasceu em Quixeramobim, no Ceará, e pretendia ainda jovem virar padre para ajudar sua família a ascender socialmente. Porém, a morte de sua mãe aos seus seis anos de idade acabou com os planos. Com 27 anos casou-se e com quatro irmãs para sustentar, começou a dar aulas para os filhos de comerciantes e fazendeiros da região e, mais tarde, como advogado prático.<br>Anos depois, após ser abandonado pela mulher, virou peregrino e percorreu diversas cidades do sertão nordestino fazendo suas pregações e ganhando fama. Durante o período da grande seca, Antônio se tornou a figura de um “profeta” para aqueles que sofriam com a fome e perseguição, ganhando assim um número ainda maior de seguidores. Finalmente em 1893, ele e seus seguidores instalaram-se em uma fazenda abandonada nas margens do Rio Vaza-Barris e fundaram a comunidade de Canudos.<br>Antônio morreu em 5 de outubro de 1897, por causas desconhecidas. Os militares que encontraram seu corpo cortaram sua cabeça para que pudessem estudar como era o “cérebro de um louco”."},
    { id: 2, titulo: "Desfecho e consequências", img: "img/pessoas.jpg", referencia: "AAAA", descricao: "- Todas as casas foram queimadas, aproximadamente 5.200 casebres, que abrigavam cerca de 25 mil pessoas;<br>- Milhares de pessoas foram mortas no conflito, entre elas: crianças, mulheres e idosos;<br>- Além de matar pessoas e atear fogo em Canudos, o exército brasileiro também prendeu ou degolou os sobreviventes e estuprou as mulheres da comunidade;<br>- O exército expôs em praça pública o cadáver de Antônio Conselheiro antes de enviar seu corpo para ser estudado;<br>- O fim da revolta também causou um aumento da pobreza no nordeste."},
];

function renderizarTextos() {
    const container = document.getElementById("cards");
    textos.forEach(texto => {
        const col = document. createElement("div");
        col.className = "col-md-6 d-flex";
        col.innerHTML = `
            <div class="card mb-6 h-300">
                <img src="${texto.img}" class="card-img-top  img-fluid fixed-img" alt="${texto.referencia}">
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