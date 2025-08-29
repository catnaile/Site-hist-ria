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
