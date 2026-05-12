let entradas = [];

const botao = document.getElementById("salvar");
const texto = document.getElementById("texto");
const humor = document.getElementById("humor");
const lista = document.getElementById("lista");

const dadosSalvos = localStorage.getItem("diario");

if (dadosSalvos) {

    entradas = JSON.parse(dadosSalvos);

    entradas.forEach(function (item) {

        const novaEntrada = document.createElement("div");

        novaEntrada.classList.add("entrada");

        novaEntrada.innerHTML = `
            <h3>${item.humor}</h3>
            <p>${item.texto}</p>
            <small>${item.data}</small>
        `;

        lista.appendChild(novaEntrada);

    });

}

botao.addEventListener("click", function () {

    const mensagem = texto.value;
    const sentimento = humor.value;

    const data = new Date();
    const dataFormatada = data.toLocaleDateString();

    const novaEntrada = document.createElement("div");

    novaEntrada.classList.add("entrada");

    novaEntrada.innerHTML = `
        <h3>${sentimento}</h3>
        <p>${mensagem}</p>
        <small>${dataFormatada}</small>
    `;

    lista.appendChild(novaEntrada);

    entradas.push({
        humor: sentimento,
        texto: mensagem,
        data: dataFormatada
    });

    localStorage.setItem("diario", JSON.stringify(entradas));

    texto.value = "";

});