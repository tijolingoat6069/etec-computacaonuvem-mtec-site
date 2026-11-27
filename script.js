
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const resultado = document.getElementById("resultado");

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome === "" || email === "" || mensagem === "") {
        resultado.style.color = "red";
        resultado.textContent = "Preencha todos os campos!";
        return;
    }

    if (!formatoEmail.test(email)) {
        resultado.style.color = "red";
        resultado.textContent = "Digite um e-mail válido!";
        return;
    }

    resultado.style.color = "green";
    resultado.textContent = "Mensagem enviada com sucesso, " + nome + "!";

    formulario.reset();
});
